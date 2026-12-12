import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs/promises"

import { FFmpegProgressParser } from "../utils/helper.js";
import type { onProgress, TerminalOption } from "../types/video.types.js";
import { FFmpegError } from "../errors/video.error.js";

import {
    type ExecFileOptionsWithStringEncoding,
} from "node:child_process";
import { createTempName, deleteFile } from "../utils/fileHelper.js";

const execFileAsync = promisify(execFile);

const DEFAULT_EXEC_OPTIONS: ExecFileOptionsWithStringEncoding = {
    encoding: "utf8",
    maxBuffer: 2 * 1024 * 1024,
    timeout: 15_000,
    killSignal: "SIGTERM",
    windowsHide: true,
};

export const runTerminal = (
    command: string,
    args: string[],
    options: ExecFileOptionsWithStringEncoding = {},
) => {
    return execFileAsync(command, args, {
        ...DEFAULT_EXEC_OPTIONS,
        ...options,
    });
};


const baseArgs = ["-nostdin", "-hide_banner", "-loglevel", "error",];

export const runConverter = (
    args: Array<string>,
    duration: number,
    onProgress?: onProgress,
    option?: TerminalOption
): Promise<string> => {
    const outputPath = String(args.pop())
    const tempName = createTempName(outputPath)

    const terminalArgs = [...baseArgs, ...args, tempName]
    const timeout = option?.timeout

    return new Promise((resolve, reject) => {
        const ffmpeg = spawn("ffmpeg", terminalArgs);
        let timer: NodeJS.Timeout

        if (timeout) {
            timer = setTimeout(() => {
                ffmpeg.kill("SIGTERM")
            }, timeout * 1000);
        }

        let err = "";
        let settled = false;
        let callbackError: Error | undefined;

        const cleanup = () => {
            ffmpeg.stdout.off("data", onStdout);
            ffmpeg.stderr.off("data", onStderr);
            ffmpeg.off("error", onError);
            ffmpeg.off("close", onClose);
        };

        const settle = async (error?: Error) => {
            if (settled) return;

            settled = true;
            cleanup()
            if (error) {
                try {
                    await deleteFile(tempName);
                } catch (cleanupError) {
                    if (error instanceof FFmpegError) {
                        error.details.cleanup_error =
                            cleanupError instanceof Error
                                ? cleanupError.message
                                : String(cleanupError);
                    }
                }
                reject(error)
            } else {
                try {
                    await fs.rename(tempName, outputPath)
                    resolve(outputPath)
                } catch (error) {
                    resolve(tempName)
                }
            }
        }

        const parser = new FFmpegProgressParser((data) => {
            const progress =
                duration > 0 ? Math.min(1, Math.max(0, data.time / duration)) : 0;

            const progressData = {
                ...data,
                size: data.size ?? 0,
                duration,
                progress,
            };

            try {
                onProgress?.(progressData);
            } catch (error) {
                callbackError = error instanceof Error
                    ? error
                    : new Error(String(error));

                ffmpeg.kill("SIGTERM");
            }
        });

        const onStdout = (data: Buffer) => {
            parser.push(data.toString("utf8"));
        }

        const onStderr = (chunk: Buffer) => {
            err += chunk.toString();

            if (err.length > 50_000) {
                err = err.slice(-50_000);
            }
        }

        const onClose = (code: number | null, signal: NodeJS.Signals | null) => {
            clearTimeout(timer)
            parser.flush()
            if (callbackError) {
                settle(callbackError);
                return;
            }

            if (code === 0) {
                settle()
                return
            }
            settle(
                new FFmpegError(
                    `FFmpeg process terminated unexpectedly.
                    Exit code: ${code}
                    Signal: ${signal ?? "None"}
                    ${err}`,
                    {
                        output: err,
                        path: String(args.at(-1)),
                        exit_code: code,
                        signal
                    }
                )
            )
        }

        const onError = (error: Error) => {
            settle(
                new FFmpegError(
                    "Failed to execute FFmpeg.",
                    { output: err, path: outputPath },
                    error
                )
            )
        }

        ffmpeg.stdout.on("data", onStdout);
        ffmpeg.stderr.on("data", onStderr);
        ffmpeg.on("close", onClose);
        ffmpeg.on("error", onError);
    });
};