# Video Splitting

Video splitting allows you to divide a video into multiple smaller segments.

With **nodemediajs**, you can split a video into separate parts for easier storage, processing, or distribution.

## Basic Example

The following example demonstrates how to split a video:

```ts
import { Video } from "nodemediajs";

const splitVideo = async () => {
  try {
    const video = new Video("./input.mp4");

    const output = await video.split(10, "./output");

    console.log("Video split successfully:", output);
  } catch (error) {
    console.error("Video splitting failed:", error);
  }
};

splitVideo();
```

## Understanding the Split Duration

The split duration determines the length of each generated video segment.

For example:

```ts
const output = await video.split(10, "./output");
```

This example uses a 10-second segment duration.

## Practical Use Cases

Video splitting is useful when you need to:

- Divide long videos into smaller clips.
- Prepare videos for uploading.
- Process large media files in smaller segments.
- Create multiple clips from a single video.

## Handling Errors

Use `try...catch` to handle errors that may occur during splitting:

```ts
try {
  const output = await video.split(10, "./output");
  console.log(output);
} catch (error) {
  console.error("Video splitting failed:", error);
}
```

## Related Documentation

- [Video Conversion](./video-conversion.md)
- [Video Splitting](../features/splitting.md)
- [Error Handling](./error-handling.md)
