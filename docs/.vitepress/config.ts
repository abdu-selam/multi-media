import { defineConfig } from "vitepress";

export default defineConfig({
  title: "Nodemediajs | Multimedia Processor",
  description:
    "Powerful video processing package that allow you to handle videos easily with ffmpeg.",

  head: [
    [
      "link",
      { rel: "icon", type: "image/svg+xml", href: "/icons/logo-fill.svg" },
    ],
    ["meta", { name: "author", content: "Abduselam Awel" }],
    [
      "meta",
      {
        name: "keywords",
        content:
          "NodeMediaJS, Node.js video processing, FFmpeg, video conversion, audio extraction",
      },
    ],
    ["meta", { name: "robots", content: "index, follow" }],

    ["meta", { property: "og:title", content: "NodeMediaJS Documentation" }],
    [
      "meta",
      {
        property: "og:description",
        content: "Documentation for NodeMediaJS video processing library.",
      },
    ],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:site_name", content: "NodeMediaJS" }],
    [
      "meta",
      {
        property: "og:image",
        content: "https://nodemediajs.netlify.app/og-image.png",
      },
    ],
    [
      "meta",
      {
        property: "og:url",
        content: "https://nodemediajs.netlify.app/",
      },
    ],
    ["meta", { property: "og:image:width", content: "1200" }],
    ["meta", { property: "og:image:height", content: "630" }],

    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    [
      "meta",
      {
        name: "twitter:image",
        content: "https://nodemediajs.netlify.app/og-image.png",
      },
    ],
    [
      "meta",
      {
        name: "twitter:title",
        content: "NodeMediaJS Documentation",
      },
    ],
    [
      "meta",
      {
        name: "twitter:description",
        content: "Powerful media processing for Node.js using FFmpeg.",
      },
    ],
  ],

  sitemap: {
    hostname: "https://nodemediajs.netlify.app",
  },

  markdown: {
    theme: {
      light: "github-light",
      dark: "github-dark",
    },
    codeCopyButtonTitle: "Copy Code",
  },

  themeConfig: {
    siteTitle: "Nodemediajs",
    socialLinks: [
      { icon: "github", link: "https://github.com/abdu-selam/multi-media" },
      { icon: "npm", link: "https://npmjs.com/package/nodemediajs" },
    ],

    search: {
      provider: "local",
    },

    outline: {
      level: [2, 3],
    },

    nav: [
      {
        text: "Home",
        link: "/",
      },
      {
        text: "Guide",
        link: "/guide",
      },
      {
        text: "Features",
        link: "/features",
      },
      {
        text: "API",
        link: "/api",
      },
      {
        text: "Examples",
        link: "/examples",
      },
    ],
    sidebar: [
      {
        text: "Guides",
        collapsed: false,
        items: [
          {
            text: "Introduction",
            link: "/guide/",
          },
          {
            text: "Requirements",
            link: "/guide/requirements",
          },
          {
            text: "Quick Start",
            link: "/guide/quick-start",
          },
          {
            text: "Basic Concepts",
            link: "/guide/basic-concepts",
          },
        ],
      },
      {
        text: "Features",
        collapsed: false,
        items: [
          { text: "Overview", link: "/features/" },
          {
            text: "Metadata Extraction",
            link: "/features/metadata",
          },
          {
            text: "Video Conversion",
            link: "/features/video-conversion",
          },
          {
            text: "Audio Extraction",
            link: "/features/audio-extraction",
          },
          {
            text: "Video Trimming",
            link: "/features/trimming",
          },
          {
            text: "Video Splitting",
            link: "/features/splitting",
          },
          {
            text: "Progress Tracking",
            link: "/features/progress-tracking",
          },
          {
            text: "Static Methods",
            link: "/features/static-methods",
          },
          {
            text: "Processing Options",
            link: "/features/processing-options",
          },
        ],
      },
      {
        text: "API Reference",
        collapsed: false,
        items: [
          { text: "Overview", link: "/api/" },
          { text: "Video Class", link: "/api/video" },
          { text: "Standalone Functions", link: "/api/standalone-functions" },
          { text: "Metadata", link: "/api/metadata" },
          { text: "Processing Options", link: "/api/options" },
          { text: "TypeScript Types", link: "/api/types" },
          { text: "Errors", link: "/api/errors" },
        ],
      },
      {
        text: "Examples",
        collapsed: false,
        items: [
          { text: "Overview", link: "/examples/" },
          { text: "Video Conversion", link: "/examples/video-conversion" },
          { text: "audio-extraction", link: "/examples/audio-extraction" },
          { text: "Video Trimming", link: "/examples/video-trimming" },
          { text: "Video Splitting", link: "/examples/video-splitting" },
          {
            text: "Metadata Extraction",
            link: "/examples/metadata-extraction",
          },
          { text: "Error Handling", link: "/examples/error-handling" },
        ],
      },
    ],
  },
});
