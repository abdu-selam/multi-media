import { FFprobeNotFound, NotFile } from "../errors/video.error.js";
import { isFile } from "../utils/fileHelper.js";
import { runTerminal } from "../utils/terminalHelper.js";
import { checkCommands } from "../utils/validators.js";

export const isCommandExist = async (
  tool: string,
  args: Array<string>,
): Promise<boolean> => {
  try {
    await runTerminal(tool, args);
    return true;
  } catch (error) {
    return false;
  }
};

type ProbeStream = {
  codec_type?: string;
  codec_name?: string;
  disposition?: { attached_pic?: number };
};

export const isVideoCommand = async (path: string): Promise<boolean> => {
  const checkFFprobe = await checkCommands(["ffprobe"]);

  if (checkFFprobe === "ffprobe") {
    throw new FFprobeNotFound();
  }

  try {
    const { stdout } = await runTerminal("ffprobe", [
      "-v",
      "error",
      "-show_entries",
      "format=format_name",
      "-show_entries",
      "stream=codec_type,codec_name:stream_disposition=attached_pic",
      "-of",
      "json",
      path,
    ]);

    const data = JSON.parse(stdout);

    const imageFormats = [
      "webp",
      "gif",
      "apng",
      "png_pipe",
      "jpeg_pipe",
      "webp_pipe",
      "image2",
    ];

    const formats = data.format?.format_name?.split(",") ?? [];

    if (formats.some((format: string) => imageFormats.includes(format))) {
      return false;
    }

    return (
      data.streams?.some(
        (stream: ProbeStream) =>
          stream.codec_type === "video" && stream.disposition?.attached_pic !== 1,
      ) ?? false
    );
  } catch (error) {
    return false;
  }
};

export const isVideo = async (path: string): Promise<boolean> => {
  const isFileResult = await isFile(path);
  if (!isFileResult) return false;

  const isVideoCheck = await isVideoCommand(path);

  return isVideoCheck;
};
