import type { AudioFormatConfig, AudioMimeTypes, VideoFormatConfig, VideoMimeTypes } from "../types/video.types.js";

// x264 + yuv420p needs even width/height, so this avoids "not divisible by 2" errors
const EVEN_DIMENSIONS = ["-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2"];
const H264_ARGS = ["-crf", "23", "-preset", "medium", "-pix_fmt", "yuv420p", ...EVEN_DIMENSIONS];
const AAC_ARGS = ["-b:a", "192k"];
const FASTSTART = ["-movflags", "+faststart"];

export const videoFormats: Record<VideoMimeTypes, VideoFormatConfig> = {
    mp4: {
        extension: "mp4",
        mimeType: "video/mp4",
        ffmpegFormat: "mp4",
        videoCodec: "libx264",
        videoArgs: H264_ARGS,
        audioCodec: "aac",
        audioArgs: AAC_ARGS,
        outputArgs: FASTSTART,
    },

    mkv: {
        extension: "mkv",
        mimeType: "video/x-matroska",
        ffmpegFormat: "matroska",
        videoCodec: "libx264",
        videoArgs: H264_ARGS,
        audioCodec: "aac",
        audioArgs: AAC_ARGS,
    },

    webm: {
        extension: "webm",
        mimeType: "video/webm",
        ffmpegFormat: "webm",
        videoCodec: "libvpx-vp9",
        videoArgs: ["-crf", "32", "-b:v", "0", "-row-mt", "1", "-pix_fmt", "yuv420p"],
        audioCodec: "libopus",
        audioArgs: ["-b:a", "128k"],
    },

    avi: {
        extension: "avi",
        mimeType: "video/x-msvideo",
        ffmpegFormat: "avi",
        videoCodec: "mpeg4",
        videoArgs: ["-q:v", "4", "-vtag", "xvid", "-pix_fmt", "yuv420p"],
        audioCodec: "libmp3lame",
        audioArgs: ["-b:a", "192k"],
    },

    mov: {
        extension: "mov",
        mimeType: "video/quicktime",
        ffmpegFormat: "mov",
        videoCodec: "libx264",
        videoArgs: H264_ARGS,
        audioCodec: "aac",
        audioArgs: AAC_ARGS,
        outputArgs: FASTSTART,
    },

    mpeg: {
        extension: "mpeg",
        mimeType: "video/mpeg",
        ffmpegFormat: "mpeg",
        videoCodec: "mpeg2video",
        videoArgs: ["-b:v", "5M", "-maxrate", "8M", "-bufsize", "2M", "-pix_fmt", "yuv420p"],
        audioCodec: "mp2",
        audioArgs: ["-b:a", "192k", "-ar", "48000"],
    },

    ogv: {
        extension: "ogv",
        mimeType: "video/ogg",
        ffmpegFormat: "ogg",
        videoCodec: "libtheora",
        videoArgs: ["-q:v", "7", "-pix_fmt", "yuv420p"],
        audioCodec: "libvorbis",
        audioArgs: ["-q:a", "5"],
    },

    flv: {
        extension: "flv",
        mimeType: "video/x-flv",
        ffmpegFormat: "flv",
        videoCodec: "libx264",
        videoArgs: H264_ARGS,
        audioCodec: "aac",
        audioArgs: [...AAC_ARGS, "-ar", "44100"],
    },

    m4v: {
        extension: "m4v",
        mimeType: "video/x-m4v",
        ffmpegFormat: "mp4",
        videoCodec: "libx264",
        videoArgs: H264_ARGS,
        audioCodec: "aac",
        audioArgs: AAC_ARGS,
        outputArgs: FASTSTART,
    },

    "3gp": {
        extension: "3gp",
        mimeType: "video/3gpp",
        ffmpegFormat: "3gp",
        videoCodec: "libx264",
        videoArgs: ["-crf", "26", "-profile:v", "baseline", "-level", "3.0", "-pix_fmt", "yuv420p", ...EVEN_DIMENSIONS],
        audioCodec: "aac",
        audioArgs: ["-b:a", "96k", "-ar", "44100", "-ac", "2"],
        outputArgs: FASTSTART,
    },
};

export const audioFormats: Record<AudioMimeTypes, AudioFormatConfig> = {
    mp3: {
        extension: "mp3",
        codec: "libmp3lame",
        bitrate: "192k",
        sampleRate: 44100,
        channels: 2,
    },

    m4a: {
        extension: "m4a",
        codec: "aac",
        bitrate: "192k",
        sampleRate: 44100,
        channels: 2,
    },

    wav: {
        extension: "wav",
        codec: "pcm_s16le",
        sampleRate: 44100,
        channels: 2,
    },

    flac: {
        extension: "flac",
        codec: "flac",
        sampleRate: 44100,
        channels: 2,
    },

    ogg: {
        extension: "ogg",
        codec: "libvorbis",
        bitrate: "192k",
        sampleRate: 44100,
        channels: 2,
    },

    aiff: {
        extension: "aiff",
        codec: "pcm_s16be",
        sampleRate: 44100,
        channels: 2,
    },
};

export const AUDIO_COMMAND_FLAGS = {
    codec: "-c:a",
    bitrate: "-b:a",
    sampleRate: "-ar",
    channels: "-ac",
} as const;