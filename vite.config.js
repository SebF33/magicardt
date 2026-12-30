import {
  defineConfig
} from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import {
  fileURLToPath,
  URL
} from 'node:url';

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          //isCustomElement: (tag) => tag.includes("value-here"),
        },
        transformAssetUrls: {
          tags: {
            video: ["src", "poster"],
            source: ["src"],
            img: ["src"],
            image: ["xlink:href", "href"],
            use: ["xlink:href", "href"],
          },
        },
      },
    }),
    tailwindcss(),
  ],
  base: "/magicardt/",
  define: {
    "process.env": {},
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src",
        import.meta.url)),
    },
  },
});