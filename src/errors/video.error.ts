import { errorCodes, MultimediaError } from "./error.js";

export class NotVideo extends MultimediaError {
  constructor(details: { input_path: string }) {
    const code = errorCodes.NotVideo;
    const message = `${details.input_path} is not video file expected video file`;
    super({
      message,
      code,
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
      message: "ffprobe does not exist on this system or on the systems path",
      code: errorCodes.FFprobeNotFound,
      suggestion: "Install ffprobe on your system and add it to path variable",
    });
    this.name = "FFprobeNotFound";
  }
}

export class FFmpegNotFound extends MultimediaError {
  constructor() {
    super({
      message: "ffmpeg does not exist on this system or on the systems path",
      code: errorCodes.FFmpegNotFound,
      suggestion: "Install ffmpeg on your system and add it to path variable",
    });
    this.name = "FFmpegNotFound";
  }
}

export class InvalidPath extends MultimediaError {
  constructor(details: { given: unknown }) {
    super({
      message: `Path passed as ${typeof details.given} Expected string.`,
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

export class DirectoryNotFound extends MultimediaError {
  constructor(details: { input: string }) {
    super({
      message: `${details.input} is not directory`,
      code: errorCodes.DirectoryNotFound,
      details: {
        input_path: details.input,
      },
      suggestion: "Pass directory path as string.",
    });
    this.name = "DirectoryNotFound";
  }
}

export class NotFile extends MultimediaError {
  constructor(details: { input_path: string }) {
    super({
      message: `${details.input_path} is not file`,
      code: errorCodes.NotFile,
    });
    this.name = "NotFile";
  }
}

export class InvalidSecond extends MultimediaError {
  constructor(details: {
    given: unknown;
    reason: string;
    type: "second" | "diff" | "limit";
  }) {
    const message =
      details.type === "second"
        ? `Given ${details.given} but expected positive finite number`
        : details.type === "limit"
          ? `End second can't be greater than video duration`
          : `Start second is greater than End second`;

    const suggestion =
      details.type === "second"
        ? `Pass only positive finite numbers. negative numbers and infinite number are not acceptable`
        : details.type === "limit"
          ? `Make End second less than or equal to video duration`
          : `End second must be greater than the start second`;

    super({
      message,
      code: errorCodes.InvalidSecond,
      details: {
        given_data: details.given,
        given_type: typeof details.given,
        reason: details.reason,
      },
      suggestion,
    });
    this.name = "InvalidSecond";
  }
}

export class FFmpegError extends MultimediaError {
  constructor(message: string, details: { output: string }) {
    super({ message, code: errorCodes.FFmpegError, details });
    this.name = "FFmpegError";
  }
}

export class SplitFFmpegError extends MultimediaError {
  constructor(message: string, errors: unknown[]) {
    super({ message, code: errorCodes.SplitFFmpegError, details: { errors } });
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
      suggestion: `Use only types of ${details.valids.join(",")}`,
    });
    this.name = "InvalidMime";
  }
}
