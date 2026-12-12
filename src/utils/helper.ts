import path from "node:path";
import type { FFmpegProgressData } from "../types/video.types.js";
import { randomInt } from "node:crypto";

export const formattedSize = (byte: number): string => {
  if (byte < 1024) {
    return `${byte.toFixed(2)} byte${byte > 1 ? "s" : ""}`;
  }

  const kiloByte = byte / 1024;
  if (kiloByte < 1024) {
    return `${kiloByte.toFixed(2)} KB`;
  }

  const megaByte = kiloByte / 1024;
  if (megaByte < 1024) {
    return `${megaByte.toFixed(2)} MB`;
  }

  return `${(megaByte / 1024).toFixed(2)} GB`;
};

export const formattedTime = (time: number): string => {
  if (time < 60) {
    return `${time.toFixed(2)} sec`;
  }

  const minutes = time / 60;
  if (minutes < 60) {
    return `${minutes.toFixed(2)} min`;
  }

  return `${(minutes / 60).toFixed(2)} hour`;
};

export const generateName = (
  ext: string,
  prefix: "video" | "audio" = "video",
): string => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  const random = Array.from(
    { length: 8 },
    () => chars[randomInt(chars.length)],
  ).join("");

  const extension = ext.startsWith(".") ? ext : `.${ext}`;

  return `${prefix}-${Date.now()}-${random}${extension}`;
};

export class FFmpegProgressParser {
  private buffer = "";

  constructor(
    private readonly onProgress: (data: FFmpegProgressData) => void,
  ) { }

  push(chunk: string): void {
    this.buffer += chunk;

    const lines = this.buffer.split(/\r?\n/);

    this.buffer = lines.pop() ?? "";

    for (const line of lines) {
      this.parseLine(line);
    }
  }

  flush(): void {
    if (!this.buffer) return

    const remained = this.buffer
    this.buffer = ""

    this.parseLine(remained)
  }

  private current: Record<string, string> = {};

  private parseLine(line: string): void {
    const separator = line.indexOf("=");

    if (separator === -1) return;

    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim();

    this.current[key] = value;

    if (key !== "progress") return;

    const time = this.getTime();

    const data: FFmpegProgressData = {
      frame: this.getNumber("frame"),
      fps: this.getNumber("fps"),
      bitrate: this.current.bitrate,
      size: this.getNumber("total_size"),
      time,
      speed: this.current.speed,
      status: value === "end" ? "end" : "continue",
    };

    this.onProgress(data);

    this.current = {};
  }

  private getNumber(key: string): number | undefined {
    const value = Number(this.current[key]);

    return this.current[key] !== undefined && Number.isFinite(value)
      ? value
      : undefined;
  }

  private getTime(): number {
    const microseconds = Number(this.current.out_time_us);

    if (
      this.current.out_time_us !== undefined &&
      Number.isFinite(microseconds)
    ) {
      return microseconds / 1_000_000;
    }

    const timestamp = this.current.out_time;

    if (!timestamp) return 0;

    const match = timestamp.match(/^(\d+):(\d{2}):(\d{2})(?:\.(\d+))?$/);

    if (!match) return 0;

    const [, hours, minutes, seconds, fraction = "0"] = match;

    return (
      Number(hours) * 3600 +
      Number(minutes) * 60 +
      Number(seconds) +
      Number(`0.${fraction}`)
    );
  }
}

export const toOptionalNumber = (
  value: unknown
): number | undefined => {
  if (value === undefined || value === null) {
    return undefined;
  }

  const number = Number(value);

  return Number.isFinite(number)
    ? number
    : undefined;
};

export const parseFileName = (ext: string, name: string | undefined = undefined, prefix: "video" | "audio" = "video"): string => {
  if (!name || !name.trim()) {
    return generateName(ext, prefix)
  }
  const baseName = path.basename(name.trim())
  const extension = path.extname(baseName)

  if (ext !== extension.slice(1)) {
    const index = extension.length * -1 || baseName.length;

    const newName = `${baseName.slice(0, index)}.${ext}`
    return newName
  }

  return baseName
}
