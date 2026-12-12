import { errorCodes, MultimediaError } from "./error.js";

export class NotVideo extends MultimediaError {
  constructor(details: { input_path: string }) {
    super({
      message: `The provided file is not a valid video file: ${details.input_path}`,
      suggestion: "Provide a valid video file supported by FFmpeg.",
      code: errorCodes.NotVideo,
      details: {
        input_path: details.input_path,
      },
    });

    this.name = "NotVideo";
  }
}

export class FFprobeNotFound extends MultimediaError {
  constructor() {
    super({
      message: "FFprobe executable could not be found.",
      suggestion: "Install FFprobe and ensure its executable is accessible through your system PATH.",
      code: errorCodes.FFprobeNotFound,
      details: {}
    });
    this.name = "FFprobeNotFound";
  }
}

export class FFmpegNotFound extends MultimediaError {
  constructor() {
    super({
      message: "FFmpeg executable could not be found.",
      suggestion: "Install FFmpeg and ensure its executable is accessible through your system PATH.",
      code: errorCodes.FFmpegNotFound,
      details: {}
    });
    this.name = "FFmpegNotFound";
  }
}

export class InvalidPath extends MultimediaError {
  constructor(details: { given: unknown }) {
    super({
      message: `Expected a string path, received ${typeof details.given}.`,
      code: errorCodes.InvalidPath,
      details: {
        given_data: details.given,
        given_type: typeof details.given,
      },
      suggestion: "Use path of the file in string type only",
    });
    this.name = "InvalidPath";
  }
}

export class PathExist extends MultimediaError {
  constructor(details: { path: string; }) {

    super({
      message: `Path already exists: "${details.path}". This operation needs a path that doesn't exist yet.`,
      code: errorCodes.PathExist,
      details: {
        path: details.path,
      },
      suggestion:
        "Choose a different path, rename or delete the existing one, or use an overwrite option if this operation supports it.",
    });
    this.name = "PathExist";
  }
}

export class DirectoryNotFound extends MultimediaError {
  constructor(details: { input: string }) {
    super({
      message: `The provided path is not a valid directory: ${details.input}`,
      code: errorCodes.DirectoryNotFound,
      details: {
        input_path: details.input,
      },
      suggestion: "Pass directory path as string and make sure it exists.",
    });
    this.name = "DirectoryNotFound";
  }
}

export class NotFile extends MultimediaError {
  constructor(details: { input_path: string }) {
    super({
      message: `The provided path does not reference a file: ${details.input_path}`,
      code: errorCodes.NotFile,
      details: {
        input_path: details.input_path,
      },
      suggestion: "Provide a valid file path.",
    });

    this.name = "NotFile"
  }
}

export class InvalidSecond extends MultimediaError {
  constructor(message: string, details: {
    start: unknown,
    end: unknown,
    duration: number | undefined,
  }) {
    super({
      message,
      code: errorCodes.InvalidSecond,
      details,
    });

    this.name = "InvalidSecond";
  }
}

export class FFmpegError extends MultimediaError {
  constructor(
    message: string,
    details: {
      output: string;
      exit_code?: number | null;
      path?: string;
      signal?: NodeJS.Signals | null
      cleanup_error?: unknown
    },
    cause?: unknown,
  ) {
    super({
      message,
      code: errorCodes.FFmpegError,
      details,
      suggestion:
        "Check the FFmpeg output for additional information.",
      cause,
    });

    this.name = "FFmpegError"
  }
}

export class SplitFFmpegError extends MultimediaError {
  constructor(
    message: string,
    errors: unknown[],
  ) {
    super({
      message,
      code: errorCodes.SplitFFmpegError,
      details: {
        errors,
        total_errors: errors.length,
      },
      suggestion:
        "Inspect individual processing errors to identify which segments failed.",
    });

    this.name = "SplitFFmpegError"
  }
}

export class InvalidMime extends MultimediaError {
  constructor(
    message: string,
    details: { valids: string[]; given: string; type: "video" | "audio" },
  ) {
    super({
      message,
      code:
        details.type === "audio"
          ? errorCodes.InvalidAudioMime
          : errorCodes.InvalidVideoMime,
      details: {
        valid_mimes: details.valids,
        given_mime: details.given,
      },
      suggestion: `Supported MIME types: ${details.valids.join(", ")}.`,
    });
    this.name = "InvalidMime";
  }
}
