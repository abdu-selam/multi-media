
# Video Conversion

Video conversion allows you to change a media file from one format to another. With **nodemediajs**, you can convert videos into different formats supported by the package.

## Basic Example

The following example demonstrates how to convert a video file:

```ts
import Video from "nodemediajs"

const convertVideo = async () => {
  try {
    const video = new Video("./input.mp4")

    const output = await video.toMime("webm", "./output")

    console.log("Video converted successfully:", output)
  } catch (error) {
    console.error("Video conversion failed:", error)
  }
}

convertVideo()
```

## Choosing an Output Format

You can specify the desired output format when converting a video.

For example:

```ts
const output = await video.toMime("webm", "./output")
```

The output format determines the type of media file generated.

Make sure the selected format is supported by your FFmpeg installation.

## Handling Conversion Errors

Video conversion may fail because of invalid input files, unsupported formats, or FFmpeg processing errors.

Use `try...catch` to handle these errors:

```ts
try {
  const output = await video.toMime("webm", "./output")
  console.log(output)
} catch (error) {
  console.error("Conversion error:", error)
}
```

## Related Documentation

- [Installation](../guide/installation.md)
- [Quick Start](../guide/quick-start.md)
- [Video Conversion](../features/video-conversion.md)
- [Error Handling](./error-handling.md)
