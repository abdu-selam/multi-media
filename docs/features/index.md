# Features

`nodemediajs` provides a collection of video and audio processing features powered by FFmpeg and FFprobe. You can use these features to inspect media files, convert video formats, extract audio, trim videos, and split videos into smaller parts.

This section explains how to use each feature with practical examples.

## Available Features

### 1. Metadata

Retrieve detailed information about your media files, including video, audio, format, and file properties.

[Explore Metadata →](./metadata)

### 2. Video Conversion

Convert videos between supported formats such as MP4, MKV, WebM, AVI, MOV, and more.

[Explore Video Conversion →](./video-conversion)

### 3. Audio Extraction

Extract audio from video files and save it in formats such as MP3, WAV, FLAC, OGG, and M4A.

[Explore Audio Extraction →](./audio-extraction)

### 4. Video Trimming

Trim videos by specifying start and end timestamps. You can also trim from the beginning or to a specific ending point.

[Explore Video Trimming →](./trimming)

### 5. Video Splitting

Split a video into two separate parts at a specified timestamp. Both parts are processed simultaneously.

[Explore Video Splitting →](./splitting)

### 6. Progress Tracking

Track media processing progress through callbacks and receive useful information such as processing time, percentage, speed, and status.

[Explore Progress Tracking →](./progress-tracking)

### 7. Processing Options

Customize processing behavior with options such as output filenames, progress callbacks, and stream copying.

[Explore Processing Options →](./processing-options)

### 8. Static Methods

Use standalone functions to perform common media operations without creating a `Video` instance.

[Explore Static Methods →](./static-methods)

## Getting Started

If you're new to `nodemediajs`, start with the [Quick Start](/guide/quick-start) guide to learn how to initialize the package and perform your first media operation.

For detailed method signatures, parameters, and return types, see the [API Reference](/api/).