# nodemediajs

A TypeScript/Node.js library for working with video files through **FFmpeg** and **FFprobe**, with a simple, fully typed API. It covers metadata extraction, video format conversion, audio extraction, trimming, splitting, and progress callbacks, with standalone functions, custom errors, and support for both ESM and CommonJS.

📖 **Documentation:** https://nodemediajs.netlify.app/

## Requirements

- **_FFmpeg_** (this package is a wrapper around it; without FFmpeg it can't do anything for you)
- **_FFprobe_** (ships together with FFmpeg)
- Node.js `>=18`

FFmpeg and FFprobe must be installed and available in your system's `PATH`.

You can verify the installation with:

```bash
ffmpeg -version
ffprobe -version
```

## Installation

```bash
npm install nodemediajs
```

## License

MIT. See [LICENSE](./LICENSE).

## Author

**Abduselam Awel**: https://github.com/abdu-selam

Repository: https://github.com/abdu-selam/multi-media

If you find it useful, consider giving the repo a star ⭐