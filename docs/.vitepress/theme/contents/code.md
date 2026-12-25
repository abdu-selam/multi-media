```ts
import { Video } from "nodemediajs";
import { NotVideo } from "nodemediajs/errors";

const converter = async () => {
  try {
    const video = new Video("./input.mp4");

    const output = await video.toAudio(
      "mp3", 
      "./output"
    );
    console.log(`Output path is ${output}`);
  } catch (err) {
    if (err instanceof NotVideo) {
      console.log("input is not video.");
    }
  }
};
```
