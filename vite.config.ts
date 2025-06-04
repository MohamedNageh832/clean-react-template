import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "prompt",
      manifest: {
        name: "Mind quiz",
        short_name: "MQA",
        theme_color: "#ffffff",
        background_color: "#ffffff",
        description: "Mind quiz is an app for enhacing cognitive abilities",
        display: "standalone",
        scope: "/",
        start_url: "/",
        icons: [
          {
            src: "assets/icons/icon-72x72.png",
            sizes: "72x72",
            type: "image/png",
          },
          {
            src: "assets/icons/icon-96x96.png",
            sizes: "96x96",
            type: "image/png",
          },
          {
            src: "assets/icons/icon-128x128.png",
            sizes: "128x128",
            type: "image/png",
          },
          {
            src: "assets/icons/icon-144x144.png",
            sizes: "144x144",
            type: "image/png",
          },
          {
            src: "assets/icons/icon-152x152.png",
            sizes: "152x152",
            type: "image/png",
          },
          {
            src: "assets/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "assets/icons/icon-384x384.png",
            sizes: "384x384",
            type: "image/png",
          },
          {
            src: "assets/icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
        screenshots: [
          {
            src: "/assets/screenshots/screenshot-desktop-1.webp",
            sizes: "1280x720",
            type: "image/webp",
            form_factor: "wide",
            label: "Home screen showing main navigation and featured content",
          },
          {
            src: "/assets/screenshots/screenshot-desktop-2.webp",
            sizes: "1280x720",
            type: "image/webp",
            form_factor: "wide",
            label: "Training words screen",
          },
          {
            src: "/assets/screenshots/screenshot-desktop-3.webp",
            sizes: "1280x720",
            type: "image/webp",
            form_factor: "wide",
            label: "Training games screen",
          },
          {
            src: "/assets/screenshots/screenshot-mobile-1.webp",
            sizes: "375x667",
            type: "image/webp",
            form_factor: "narrow",
            label: "Home screen showing main navigation and featured content",
          },
          {
            src: "/assets/screenshots/screenshot-mobile-2.webp",
            sizes: "375x667",
            type: "image/webp",
            form_factor: "narrow",
            label: "Training words screen",
          },
          {
            src: "/assets/screenshots/screenshot-mobile-3.webp",
            sizes: "375x667",
            type: "image/webp",
            form_factor: "narrow",
            label: "Training games screen",
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
