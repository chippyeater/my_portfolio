import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const PAGES = [
  "src/pages/Home.tsx",
  "src/pages/PopBoxProject.tsx",
  "src/pages/LogicWeaverProject.tsx",
  "src/pages/LifelogProject.tsx",
  "src/pages/MeseeProject.tsx",
  "src/pages/ResonanceProject.tsx",
  "src/pages/ThesisProject.tsx",
];

function getDims(buf, ext) {
  if (ext === ".png" && buf.length > 24 && buf.toString("ascii", 12, 16) === "IHDR") {
    return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
  }
  if ((ext === ".jpg" || ext === ".jpeg") && buf.length > 4) {
    let i = 2;
    while (i < buf.length - 9) {
      if (buf[i] === 0xff) {
        const m = buf[i + 1];
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
          return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
        }
        i += 2 + buf.readUInt16BE(i + 2);
      } else {
        i++;
      }
    }
  }
  if (ext === ".webp" && buf.length > 30) {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8X") {
      return [
        1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16)),
        1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16)),
      ];
    }
    if (chunk === "VP8 ") {
      return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
    }
    if (chunk === "VP8L") {
      const b = buf.readUInt32LE(21);
      return [(b & 0x3fff) + 1, ((b >> 14) & 0x3fff) + 1];
    }
  }
  return null;
}

const publicRefs = new Set();
for (const file of PAGES) {
  const txt = fs.readFileSync(path.join(ROOT, file), "utf8");
  for (const m of txt.matchAll(/assets\/[A-Za-z0-9_.\-/]+/g)) {
    const rel = m[0];
    if (!/\.(png|jpe?g|webp)$/i.test(rel)) continue;
    const pubPath = path.join(ROOT, "public", rel);
    if (fs.existsSync(pubPath)) {
      publicRefs.add(rel);
    }
  }
}

const optDir = path.join(ROOT, "public/assets/opt");
fs.mkdirSync(optDir, { recursive: true });

const manifest = {};
let totalOrigBytes = 0;
let totalOptBytes = 0;

function pickWidths(origW) {
  const maxW = Math.min(origW, 2200);
  const candidates = [480, 960, 1600, maxW].filter((w) => w <= maxW);
  const deduped = [];
  for (const w of candidates.sort((a, b) => a - b)) {
    if (deduped.length === 0) {
      deduped.push(w);
    } else {
      const prev = deduped[deduped.length - 1];
      if (w === maxW && w - prev < 180) {
        deduped[deduped.length - 1] = w;
      } else if (w - prev >= 180) {
        deduped.push(w);
      }
    }
  }
  return deduped;
}

for (const rel of [...publicRefs].sort()) {
  const srcPath = path.join(ROOT, "public", rel);
  const buf = fs.readFileSync(srcPath);
  const ext = path.extname(srcPath).toLowerCase();
  const dims = getDims(buf, ext);
  if (!dims) continue;
  const [origW, origH] = dims;
  totalOrigBytes += buf.length;

  const hash = crypto.createHash("md5").update(rel).digest("hex").slice(0, 8);
  const baseSafe = path
    .basename(rel, ext)
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 32) || "img";

  const widths = pickWidths(origW);
  const variants = [];

  for (const w of widths) {
    const outName = `${baseSafe}_${hash}-${w}w.webp`;
    const outRel = `assets/opt/${outName}`;
    const outAbs = path.join(ROOT, "public", outRel);
    const quality = ext === ".png" ? "88" : "85";

    if (!fs.existsSync(outAbs)) {
      const args = [srcPath];
      if (w < origW) {
        args.push("-resize", `${w}x`);
      }
      args.push("-strip", "-quality", quality, "-define", "webp:method=5", outAbs);
      execFileSync("convert", args);
    }

    const outStat = fs.statSync(outAbs);
    if (w === widths[widths.length - 1]) {
      totalOptBytes += outStat.size;
    }
    variants.push({ width: w, path: outRel });
  }

  manifest[rel] = {
    width: origW,
    height: origH,
    variants,
  };
}

// Also optimize src/assets/images large JPGs & Lifelog WebPs/PNGs into src/assets/images/opt/
const srcOptDir = path.join(ROOT, "src/assets/images/opt");
fs.mkdirSync(srcOptDir, { recursive: true });

const srcImageTargets = [
  { file: "src/assets/images/studio_bokeh_dark_1791717182726.jpg", widths: [768, 1376], q: "84" },
  { file: "src/assets/images/spatial_desk_plane_1791717198835.jpg", widths: [768, 1376], q: "84" },
  { file: "src/assets/images/thesis_research_concept_1795349826933.jpg", widths: [720, 1200], q: "85" },
  { file: "src/assets/images/lifelog/lifelog_overview_diagram.webp", widths: [960, 1800], q: "88" },
  { file: "src/assets/images/lifelog/doctor_web_task_setup.png", widths: [800, 1440], q: "90" },
  { file: "src/assets/images/lifelog/doctor_web_processing_materials.png", widths: [800, 1434], q: "90" },
  { file: "src/assets/images/lifelog/doctor_web_processing_entity.png", widths: [800, 1440], q: "90" },
  { file: "src/assets/images/lifelog/doctor_web_recall_report.png", widths: [800, 1430], q: "90" },
  { file: "src/assets/images/lifelog/unity_stage1_theme_select.webp", widths: [560], q: "84" },
  { file: "src/assets/images/lifelog/unity_stage1_theme_hint.webp", widths: [560], q: "84" },
  { file: "src/assets/images/lifelog/unity_stage1_theme_correct.webp", widths: [560], q: "84" },
  { file: "src/assets/images/lifelog/unity_stage2_episode_action.webp", widths: [560], q: "84" },
  { file: "src/assets/images/lifelog/unity_stage2_episode_toggle.webp", widths: [560], q: "84" },
  { file: "src/assets/images/lifelog/unity_stage2_episode_hint.webp", widths: [560], q: "84" },
  { file: "src/assets/images/lifelog/unity_stage3_sequence_init.webp", widths: [560], q: "84" },
  { file: "src/assets/images/lifelog/unity_stage3_sequence_progress.webp", widths: [560], q: "84" },
  { file: "src/assets/images/lifelog/unity_stage4_item_select.webp", widths: [560], q: "84" },
  { file: "src/assets/images/lifelog/unity_stage4_item_confirm.webp", widths: [560], q: "84" },
];

for (const item of srcImageTargets) {
  const abs = path.join(ROOT, item.file);
  if (!fs.existsSync(abs)) continue;
  const ext = path.extname(abs).toLowerCase();
  const base = path.basename(abs, ext);
  for (const w of item.widths) {
    const outAbs = path.join(srcOptDir, `${base}-${w}w.webp`);
    if (!fs.existsSync(outAbs)) {
      execFileSync("convert", [
        abs,
        "-resize",
        `${w}x>`,
        "-strip",
        "-quality",
        item.q,
        "-define",
        "webp:method=5",
        outAbs,
      ]);
    }
  }
}

const manifestTs = `export interface ImageVariant {
  width: number;
  path: string;
}

export interface PublicImageMeta {
  width: number;
  height: number;
  variants: ImageVariant[];
}

export const PUBLIC_IMAGE_MANIFEST: Record<string, PublicImageMeta> = ${JSON.stringify(
  manifest,
  null,
  2
)};
`;

fs.writeFileSync(path.join(ROOT, "src/lib/imageManifest.ts"), manifestTs);

console.log(
  `Optimized ${Object.keys(manifest).length} public images: ${(totalOrigBytes / 1048576).toFixed(2)} MB -> max-variant total ${(totalOptBytes / 1048576).toFixed(2)} MB`
);
