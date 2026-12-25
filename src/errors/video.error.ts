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

    this.name = "NotFile";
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

export class PathExist extends MultimediaError {
  constructor(details: { path: string }) {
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

export class PathNotDirectory extends MultimediaError {
  constructor(details: { path: string }) {
    super({
      message: `Path is invalid: "${details.path}". A part of this path is a file, not a directory.`,
      code: errorCodes.PathNotDirectory,
      details: {
        path: details.path,
      },
      suggestion:
        "Check each parent segment of the path, then rename or remove the file that is blocking it, or choose a different path.",
    });
    this.name = "PathNotDirectory";
  }
}

export class PathPermissionDenied extends MultimediaError {
  constructor(details: { path: string }) {
    super({
      message: `Permission denied: "${details.path}". The process isn't allowed to write to this location.`,
      code: errorCodes.PathPermissionDenied,
      details: {
        path: details.path,
      },
      suggestion:
        "Check the permissions of the path and its parent folder, run with the right user, or choose a location you can write to.",
    });
    this.name = "PathPermissionDenied";
  }
}

export class DiskFull extends MultimediaError {
  constructor(details: { path: string }) {
    super({
      message: `Not enough disk space to write to: "${details.path}".`,
      code: errorCodes.DiskFull,
      details: {
        path: details.path,
      },
      suggestion:
        "Free up disk space, remove temporary or unused files, or choose a path on a different disk.",
    });
    this.name = "DiskFull";
  }
}

export class FFmpegError extends MultimediaError {
  constructor(
    message: string,
    details: {
      output: string;
      exit_code?: number | null;
      path?: string;
      signal?: NodeJS.Signals | null;
      cleanup_error?: unknown;
    },
    cause?: unknown,
  ) {
    super({
      message,
      code: errorCodes.FFmpegError,
      details,
      suggestion: "Check the FFmpeg output for additional information.",
      cause,
    });

    this.name = "FFmpegError";
  }
}

export class FFmpegNotFound extends MultimediaError {
  constructor() {
    super({
      message: "FFmpeg executable could not be found.",
      suggestion:
        "Install FFmpeg and ensure its executable is accessible through your system PATH.",
      code: errorCodes.FFmpegNotFound,
      details: {},
    });
    this.name = "FFmpegNotFound";
  }
}

export class FFprobeNotFound extends MultimediaError {
  constructor() {
    super({
      message: "FFprobe executable could not be found.",
      suggestion:
        "Install FFprobe and ensure its executable is accessible through your system PATH.",
      code: errorCodes.FFprobeNotFound,
      details: {},
    });
    this.name = "FFprobeNotFound";
  }
}

export class SplitFFmpegError extends MultimediaError {
  constructor(message: string, errors: unknown[]) {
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

    this.name = "SplitFFmpegError";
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

export class InvalidSecond extends MultimediaError {
  constructor(
    message: string,
    details: {
      start: unknown;
      end: unknown;
      duration: number | undefined;
    },
  ) {
    super({
      message,
      code: errorCodes.InvalidSecond,
      details,
    });

    this.name = "InvalidSecond";
  }
}

export class AbortError extends MultimediaError {
  constructor(
    details: { output_path?: string; reason?: string | undefined } = {},
  ) {
    super({
      message: details.reason
        ? `The operation was aborted: ${details.reason}`
        : "The operation was aborted",
      code: errorCodes.AbortError,
      details: {
        output_path: details.output_path,
        reason: details.reason,
      },
      suggestion:
        "Do not abort the signal if you want the operation to complete.",
    });

    this.name = "AbortError";
  }
}

export class FFmpegTimeoutError extends MultimediaError {
  constructor(details: { output_path?: string; } = {}) {
    super({
      message: "The operation was timeout",
      code: errorCodes.FFmpegTimeoutError,
      details: {
        output_path: details.output_path,
      },
    });

    this.name = "FFmpegTimeoutError";
  }
}

