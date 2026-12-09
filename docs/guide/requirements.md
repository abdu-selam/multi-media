# Requirements

Before using NodemediaJS, make sure your development environment meets the following requirements. This will help you avoid common setup and media-processing issues.

## Node.js

NodemediaJS runs in Node.js environments.

Make sure you have a supported version of Node.js installed on your machine.

You can check your installed version using:

```bash
node -v
```

If Node.js is not installed, download it from the [official Node.js website](https://nodejs.org/).

## Package Manager

You need a package manager to install NodemediaJS and manage your project dependencies.

NodemediaJS can be installed using any of the following:

- npm
- Yarn
- pnpm

Check your installed package manager version:

```bash
npm -v
```

## FFmpeg

NodemediaJS relies on FFmpeg for media processing.

FFmpeg must be installed and accessible from your system's `PATH` so that your application can execute it.

To verify your installation, run:

```bash
ffmpeg -version
```

If FFmpeg is not installed, follow the installation instructions for your operating system.

### Windows

Download FFmpeg from the [official FFmpeg website](https://ffmpeg.org/download.html) or use a trusted Windows build.

Make sure the FFmpeg `bin` directory is added to your system's `PATH`.

### macOS

If you have Homebrew installed, run:

```bash
brew install ffmpeg
```

### Linux (Ubuntu/Debian)

Run the following commands:

```bash
sudo apt update
sudo apt install ffmpeg
```

After installation, verify that FFmpeg is available:

```bash
ffmpeg -version
```

## Operating Systems

NodemediaJS is intended for use in Node.js environments on supported operating systems.

The operating systems you can use depend on Node.js and FFmpeg compatibility.

- Windows
- macOS
- Linux

## Development Environment

For a comfortable development experience, the following tools are recommended:

- A code editor such as [Visual Studio Code](https://code.visualstudio.com/).
- A terminal or command-line interface.
- Basic knowledge of JavaScript or TypeScript.
- Familiarity with Node.js applications.

## Verify Your Environment

Before proceeding, make sure the required tools are available.

Run these commands in your terminal:

```bash
node -v
npm -v
ffmpeg -version
```

If all commands execute successfully, your environment is ready for the next step.
