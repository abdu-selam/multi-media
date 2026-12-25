# Quick Start

Get started with `NodemediaJS` in just a few minutes. In this guide, you'll create a simple Node.js project, load a video, and extract its audio using `NodemediaJS`.

**_1. Create Project_**

First, create a new directory for your project:

```bash
mkdir my-media-project
cd my-media-project
```

Initialize a Node.js project:

```bash
npm init -y
```

**_2. Install NodemediaJS_**

Install NodemediaJS using npm:

```bash
npm install nodemediajs
```

Make sure you have also installed the required dependencies described in the [Requirements](/guide/requirements) guide.

**_3. Prepare Your Video_**

Place a video file inside your project directory.

For this example, we'll use a file named `input.mp4`.

Your project should look like this:

```text
my-media-project/
├── node_modules/
├── output/
├── input.mp4
├── package.json
└── package-lock.json
```

**_4. Create Your Application_**

Create a file named `main.js` and add the following code:

```js
import { Video } from "nodemediajs";

const changeToAudio = async () => {
  const video = new Video("./input.mp4");

  const output = await video.toAudio("mp3", "./output");

  console.log("Audio extracted successfully!");
  console.log("Output:", output);
};

changeToAudio();
```

This example loads a video file and extracts its audio in MP3 format.

**_5. Run Your Application_**

Execute your application using Node.js:

```bash
node main.js
```

If everything works correctly, NodemediaJS will process your video and generate the audio output.

**_6. Your Project Structure_**

After processing, your project should look something like this:

```text
my-media-project/
├── node_modules/
├── output/
├── input.mp4
├── main.js
├── package.json
└── package-lock.json
```

The generated audio file will be available in the output directory.

### Congratulations!

You've successfully created your first application with NodemediaJS.

Continue exploring the documentation to learn more:

- [Basic Concepts](/guide/basic-concepts) — Understand how NodemediaJS works.
- [API Reference](/api/) — Explore available classes, methods, and options.
- [Examples](/examples/) — Explore more media-processing use cases.
