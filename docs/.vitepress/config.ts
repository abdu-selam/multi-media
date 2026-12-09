import { defineConfig } from "vitepress"

export default defineConfig({
  title: "Nodemediajs | Multimedia Processor",
  description: "Powerful video processing package that allow you to handle videos easily with ffmpeg.",

  head: [
    ["link", { rel: 'icon', type: 'image/svg+xml', href: '/icons/logo-fill.svg' }]
  ],

  markdown: {
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    },
    codeCopyButtonTitle: "Copy Code",
  },

  themeConfig: {
    siteTitle: 'Nodemediajs',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/abdu-selam/multi-media' }
    ],

    search: {
      provider: "local"
    },

    nav: [
      {
        text: "Home",
        link: "/"
      },
      {
        text: "Guide",
        link: "/guide"
      },
      {
        text: "API",
        link: "/api"
      },
      {
        text: "Features",
        link: "/features"
      },
      {
        text: "Examples",
        link: "/examples"
      },
    ],
    sidebar: [
      {
        text: "Guides",
        collapsed: false,
        items: [
          {
            text: "Introduction",
            link: "/guide/"
          },
          {
            text: "Requirements",
            link: "/guide/requirements"
          },
          {
            text: "Quick Start",
            link: "/guide/quick-start"
          },
          {
            text: "Basic Concepts",
            link: "/guide/basic-concepts"
          },
        ]
      }
    ]
  }
})