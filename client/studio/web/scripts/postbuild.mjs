// After `vite build`:
//  1. Move the page shell (index.html) to studio/shell.html. The FastAPI app serves it at
//     /teacher/studio only to signed-in teachers; the CDN serves just the hashed assets.
//  2. Copy Excalidraw's fonts next to the assets so whiteboards never load from an outside
//     CDN (school networks often block them, and the site's security policy forbids it).
//     The Chinese/Japanese font comes in ~200 small pieces; browsers fetch only the pieces
//     a board actually needs.
import { cpSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "../../../public/teacher/studio");
const shell = join(here, "../../shell.html");

renameSync(join(out, "index.html"), shell);
console.log("shell  -> studio/shell.html");

const fontsSrc = join(here, "../node_modules/@excalidraw/excalidraw/dist/prod/fonts");
const fontsOut = join(out, "fonts");
if (existsSync(fontsOut)) rmSync(fontsOut, { recursive: true });
mkdirSync(fontsOut, { recursive: true });
for (const name of readdirSync(fontsSrc)) {
  cpSync(join(fontsSrc, name), join(fontsOut, name), { recursive: true });
}
console.log("fonts  -> public/teacher/studio/fonts");
