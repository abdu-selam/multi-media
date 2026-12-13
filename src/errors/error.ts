export class MultimediaError extends Error {
  public readonly code: ErrorCode;
  public readonly details: Record<string, unknown>;
  public readonly suggestion?: string | undefined;

  constructor({
    message,
    code,
    details,
    suggestion,
    cause,
  }: {
    message: string;
    code: ErrorCode;
    details: Record<string, unknown>;
    suggestion?: string;
    cause?: unknown;
  }) {
    super(message, { cause });

    this.name = "MultimediaError";
    this.code = code;
    this.details = details ?? {};
    this.suggestion = suggestion;

    Object.setPrototypeOf(this, new.target.prototype);
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      code: this.code,
      details: this.details,
      suggestion: this.suggestion
    };
  }
}

export const errorCodes = {
  NotVideo: "NOT_VIDEO",
  FFprobeNotFound: "FFPROBE_NOT_FOUND",
  FFmpegNotFound: "FFMPEG_NOT_FOUND",
  NotFile: "NOT_FILE",
  InvalidPath: "INVALID_PATH",
  DirectoryNotFound: "DIRECTORY_NOT_FOUND",
  InvalidSecond: "INVALID_SECOND",
  InvalidVideoMime: "INVALID_VIDEO_MIME",
  InvalidAudioMime: "INVALID_AUDIO_MIME",
  FFmpegError: "FFMPEG_ERROR",
  SplitFFmpegError: "SPLIT_FFMPEG_ERROR",
  PathExist: "PATH_EXIST",
  PathNotDirectory: "PATH_NOT_DIRECTORY",
  PathPermissionDenied: "PATH_PERMISSION_DENIED",
  DiskFull: "DISK_FULL",
  AbortError: "ABORT_ERROR",
  FFmpegTimeoutError: "FFMPEG_TIMEOUT"
} as const;

export type ErrorCode = (typeof errorCodes)[keyof typeof errorCodes]
