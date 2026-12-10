import { checkCommands } from "./validators.js";

type Tool = "ffmpeg" | "ffprobe";

const toolChecks = new Map<Tool, Promise<void>>();

export const ensureTool = (
    tool: Tool,
    NotFoundError: new () => Error,
): Promise<void> => {
    let check = toolChecks.get(tool);

    if (!check) {
        check = (async () => {
            const missing = await checkCommands([tool]);
            if (missing === tool) throw new NotFoundError();
        })();

        toolChecks.set(tool, check);

        check.catch(() => toolChecks.delete(tool));
    }

    return check;
};