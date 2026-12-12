import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs/promises"

import { FFmpegProgressParser } from "../utils/helper.js";
import type { onProgress, TerminalOption } from "../types/video.types.js";
import { AbortError, FFmpegError } from "../errors/video.error.js";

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
    ffmpegPath: string = "ffmpeg",
    onProgress?: onProgress,
    option?: TerminalOption
): Promise<string> => {
    const outputPath = String(args.pop())
    const tempName = createTempName(outputPath)

    const terminalArgs = [...baseArgs, ...args, tempName]
    const timeout = option?.timeout
    const signal = option?.signal
    const killTimeout = 5000
    const overide = typeof option?.overwrite === "boolean" && !option.overwrite ? false : true

    return new Promise((resolve, reject) => {
        const onAbort = () => {
            abortError = new AbortError({
                output_path: outputPath,
                reason: signal && signal.reason instanceof Error ? signal.reason.message : undefined
            });
            terminate();
        };
        signal?.addEventListener("abort", onAbort, { once: true });

        if (signal?.aborted) {
            reject(
                new AbortError({
                    output_path: outputPath,
                    reason: signal.reason instanceof Error ? signal.reason.message : undefined
                })
            );
            return;
        }

        const ffmpeg = spawn(ffmpegPath, terminalArgs);
        let timer: NodeJS.Timeout | undefined
        let killTimer: NodeJS.Timeout | undefined

        const terminate = () => {
            ffmpeg.kill("SIGTERM");
            killTimer ??= setTimeout(() => ffmpeg.kill("SIGKILL"), killTimeout);
            killTimer.unref();
        };

        if (timeout) {
            timer = setTimeout(terminate, timeout * 1000);
        }

        let err = "";
        let settled = false;
        let callbackError: Error | undefined;
        let abortError: AbortError | undefined;

        const cleanup = () => {
            clearTimeout(timer);
            clearTimeout(killTimer);
            signal?.removeEventListener("abort", onAbort);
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
                    if (overide) {
                        await fs.rename(tempName, outputPath)
                    } else {
                        await fs.link(tempName, outputPath)
                        await fs.unlink(tempName)
                    }
                    resolve(outputPath)
                } catch (error) {
                    resolve(tempName)
                }
            }
        }

        const parser = new FFmpegProgressParser((data) => {
            const progress =
                duration > 0 ? Math.min(1, Math.max(0, data.time / duration)) : 0;

            const progressData = { ...data, size: data.size ?? 0, duration, progress };

            try {
                onProgress?.(progressData);
            } catch (error) {
                callbackError = error instanceof Error ? error : new Error(String(error));
                terminate();
            }
        });

        const onStdout = (data: Buffer) => {
            parser.push(data.toString("utf8"));
        }

        const onStderr = (chunk: Buffer) => {
            err += chunk.toString();
            if (err.length > 50_000) err = err.slice(-50_000);
        }

        const onClose = (code: number | null, signal: NodeJS.Signals | null) => {
            parser.flush()

            if (abortError) {
                settle(abortError);
                return;
            }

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
                    { output: err, path: outputPath, exit_code: code, signal }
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