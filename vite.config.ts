/* vite.config.ts
 * LICENCED DASL-1.0 (c) Clove Twilight
 */

import adapter from "@sveltejs/adapter-bun";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import Icons from "unplugin-icons/vite";

export default defineConfig({
  plugins: [
    sveltekit({
      compilerOptions: {
        // Runes everywhere except libraries
        runes: ({ filename }) => (filename.split(/[/\\]/).includes("node_modules") ? undefined : true),
      },
      adapter: adapter({
        serverOptions: {
          hostname: "127.0.0.1",
          port: 3102,
        },
      }),
      csp: {
        mode: "auto",
        directives: {
          "default-src": ["self"],
          "script-src": ["self"],
          // One exact style attribute only: SvelteKit's visually-hidden route announcer
          "style-src": [
            "self",
            "unsafe-hashes",
            "sha256-S8qMpvofolR8Mpjy4kQvEm7m1q8clzU4dfDH0AmvZjo=",
          ],
          "img-src": ["self", "data:", "https:"],
          "font-src": ["self", "https://raw.doughmination.gay"],
          "connect-src": ["self"],
          // hooks.server.ts adds the SSO origin, which is only known at runtime
          "form-action": ["self"],
          "frame-ancestors": ["none"],
          "base-uri": ["none"],
          "object-src": ["none"],
        },
      },
    }),
    // Turns each `~icons/<set>/<name>` import into an inline-SVG Svelte component at build time
    Icons({
      compiler: "svelte",
      scale: 1,
    }),
  ],
});
