# API Reference

The **nodemediajs API Reference** provides detailed documentation for the classes, functions, types, processing options, metadata structures, and errors exposed by the package.

nodemediajs provides a simple interface for performing video processing operations in Node.js. You can use the `Video` class for instance-based operations or standalone functions for direct processing.

## API Overview

The package API is organized into the following sections:

| Section                                           | Description                                                             |
| ------------------------------------------------- | ----------------------------------------------------------------------- |
| [Video Class](/api/video)                         | Instance-based video processing and metadata methods.                   |
| [Standalone Functions](/api/standalone-functions) | Functions for performing video operations without creating an instance. |
| [Metadata](/api/metadata)                         | Metadata structures returned by the package.                            |
| [Processing Options](/api/options)                | Configuration options for video processing and progress tracking.       |
| [TypeScript Types](/api/types)                    | Type definitions and supported formats.                                 |
| [Errors](/api/errors)                             | Custom errors, error codes, and error handling.                         |

## Package Imports

nodemediajs supports named imports, default imports, and a dedicated error import path.

### Main Package

Use named imports for individual functions.

```ts
import {
  Video,
  isVideo,
  videoToMime,
  videoToAudio,
  trimVideo,
  splitVideo,
  videoMeta,
} from "nodemediajs";
```

### Error Imports

Custom errors are available through the `/errors` subpath.

```ts
import {
  NotVideo,
  FFmpegError,
  FFmpegNotFound,
  FFprobeNotFound,
  InvalidMime,
  InvalidPath,
  InvalidSecond,
  DirectoryNotFound,
  NotFile,
  SplitFFmpegError,
  PathExist,
  PathNotDirectory,
  PathPermissionDenied,
  AbortError,
  DiskFull,
  FFmpegTimeoutError,
  MultimediaError,
  errorCodes,
} from "nodemediajs/errors";
```

## API Categories

### Video Processing

Convert video formats, extract audio, trim video segments, and split videos into separate parts.

### Metadata Extraction

Retrieve video, audio, file, and format information using the `Video` class.

### Standalone Operations

Perform common processing operations directly through exported functions without manually creating a `Video` instance.

### Processing Configuration

Customize processing behavior through options, including output names, stream-copy settings, and progress callbacks.

### TypeScript Support

Use the exported TypeScript interfaces and types to work with supported media formats and metadata structures.

### Error Handling

Identify processing failures through custom error classes, error codes, detailed information, and suggestions.
