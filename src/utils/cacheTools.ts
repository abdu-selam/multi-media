import { runTerminal } from "../commands/terminal.js";
import type { Tool } from "../types/video.types.js";

const toolChecks = new Map<string, Promise<void>>();

const isCommandExist = async (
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

const checkCommands = async (
    types: Array<Tool>
): Promise<"ffmpeg" | "ffprobe" | null> => {
    const ffmpeg = types.find(t => t.type === "ffmpeg")
    const ffprobe = types.find(t => t.type === "ffprobe")
    if (ffmpeg) {
        const isFfmpegExist = await isCommandExist(ffmpeg.tool, ["-version"]);
        if (!isFfmpegExist) {
            return "ffmpeg";
        }
    }

    if (ffprobe) {
        const isFbrobeExist = await isCommandExist(ffprobe.tool, ["-version"]);
        if (!isFbrobeExist) {
            return "ffprobe";
        }
    }

    return null;
};

export const ensureTool = (
    tool: Tool,
    NotFoundError: new () => Error,
): Promise<void> => {
    const neededTool = `${tool.type}:${tool.tool}`
    let check = toolChecks.get(neededTool);

    if (!check) {
        check = (async () => {
            const missing = await checkCommands([tool]);
            if (missing === tool.type) throw new NotFoundError();
        })();

        toolChecks.set(neededTool, check);

        check.catch(() => toolChecks.delete(neededTool));
    }

    return check;
};