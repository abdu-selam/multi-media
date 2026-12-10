import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
import { FFmpegProgressParser } from "../utils/helper.js";
import type { onProgress } from "../types/video.types.js";
import { FFmpegError } from "../errors/video.error.js";

export const runTerminal = promisify(execFile);

const baseArgs = ["-nostdin", "-hide_banner", "-loglevel", "error",];

export const runConverter = (
    args: Array<string>,
    duration: number,
    onProgress?: onProgress,
): Promise<string> => {
    const terminalArgs = [...baseArgs, ...args]
    return new Promise((resolve, reject) => {
        const ffmpeg = spawn("ffmpeg", terminalArgs);

        let err = "";

        const parser = new FFmpegProgressParser((data) => {
            const progress =
                duration > 0 ? Math.min(1, Math.max(0, data.time / duration)) : 0;

            const progressData = {
                ...data,
                size: data.size ?? 0,
                duration,
                progress,
            };

            onProgress?.(progressData);
        });

        ffmpeg.stdout.on("data", (data: Buffer) => {
            parser.push(data.toString("utf8"));
        });

        ffmpeg.stderr.on("data", (chunk: Buffer) => {
            err += chunk.toString();

            if (err.length > 50_000) {
                err = err.slice(-50_000);
            }
        });

        ffmpeg.on("close", (code) => {
            if (code === 0) {
                resolve(`${args[args.length - 1]}`);
            } else {
                reject(new FFmpegError(`FFmpeg process failed with exit code ${code}.\n${err}`, {
                    output: err,
                    path: String(args.at(-1))
                }));
            }
        });

        ffmpeg.on("error", (error) => {
            const finalErr = new FFmpegError("Failed to execute FFmpeg.", { output: err, path: String(args.at(-1)) }, error)
            reject(finalErr);
        });
    });
};