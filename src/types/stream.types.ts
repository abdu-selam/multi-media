interface BaseStream {
  index: number;
  codec_name?: string;
  codec_long_name?: string;
  profile?: string;
  time_base: string;
  start_time?: string;
  duration?: string;
  bit_rate?: string;
  nb_frames?: string;
  disposition?: { default: 0 | 1 };
  tags?: {
    language?: string;
    [key: string]: string | undefined;
  };
}

export interface VideoStream extends BaseStream {
  codec_type: "video";
  width: number;
  height: number;
  pix_fmt?: string;
  level?: number;
  r_frame_rate: string;
  avg_frame_rate: string;
  display_aspect_ratio?: string;
  sample_aspect_ratio?: string;
  field_order?: "progressive" | "tt" | "bb" | "tb" | "bt" | "unknown";
  color_range?: "tv" | "pc";
  color_space?: string;
  color_transfer?: string;
  color_primaries?: string;
  bits_per_raw_sample?: string;
}

export interface AudioStream extends BaseStream {
  codec_type: "audio";
  sample_fmt?: string;
  sample_rate: string;
  channels: number;
  channel_layout?: string;
}

export interface OtherStream extends BaseStream {
  codec_type: "subtitle" | "data" | "attachment";
}

export type Stream = VideoStream | AudioStream | OtherStream;

export interface FormatInfo {
  filename: string;
  nb_streams: number;
  format_name: string;
  format_long_name?: string;
  start_time?: string;
  duration?: string;
  size?: string;
  bit_rate?: string;
  tags?: Record<string, string>;
}

export interface FFprobePrintResult {
  streams: Stream[];
  format: FormatInfo;
}

export type ProbeStream = {
  codec_type?: string;
  codec_name?: string;
  disposition?: { attached_pic?: number };
};

export interface VideoCheckResult {
  format?: {
    format_name?: string;
  };

  streams?: ProbeStream[];
}
