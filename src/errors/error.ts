export class MultimediaError extends Error {
  public readonly code: string;
  public readonly details?: Record<string, unknown>;
  public readonly suggestion?: string | undefined;

  constructor({
    message,
    code,
    details,
    suggestion,
    cause,
  }: {
    message: string;
    code: string;
    details?: Record<string, unknown>;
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
}

export const errorCodes = {
  NotVideo: "NOT_VIDEO",
  FFprobeNotFound: "404_FFPROBE",
  FFmpegNotFound: "404_FFMPEG",
  NotFile: "NOT_FILE",
  InvalidPath: "INVALID_PATH",
  DirectoryNotFound: "404_FOLDER",
  InvalidSecond: "INVALID_SECOND",
  InvalidVideoMime: "INVALID_VIDEO_MIME",
  InvalidAudioMime: "INVALID_AUDIO_MIME",
  FFmpegError: "FFMPEG_ERROR",
  SplitFFmpegError: "SPLIT_ERROR",
};
