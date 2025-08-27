// @ts-check
import { defineConfig } from "astro/config";
import preact from "@astrojs/preact";

export default defineConfig({
  site: "https://example.com",
  integrations: [preact()],
  vite: {
    server: {
      host: true, // accept external connections
      allowedHosts: [
        '.ngrok-free.app' // allow all ngrok tunnels
      ]
    }
  }
});
