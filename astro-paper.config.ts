import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://dirge-discord-checkpoint-history.netlify.app/",
    title: "Discord Checkpoint History",
    description: "My personal Discord Checkpoint History.",
    author: "Dirge",
    profile: "https://fuad-husnan-portfolio.vercel.app/",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "Asia/Jakarta",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: false,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/Dirga36/discord-checkpoint-history/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github",   url: "https://github.com/Dirga36/astro-paper" },
    { name: "x",        url: "https://x.com/@FuadH369" },
    { name: "linkedin", url: "https://www.linkedin.com/in/fuad-husnan-10481a30b" },
    { name: "mail",     url: "mailto:fuaddabbad@gmail.com@gmail.com" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x",        url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});