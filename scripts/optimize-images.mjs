import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const SCAN_DIRS = ["src/pages", "src/components", "src/layout"];

function walkSourceFiles(dirRel) {
  const abs = path.join(ROOT, dirRel);
  if (!fs.existsSync(abs)) return [];
  const results = [];
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    const rel = path.join(dirRel, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkSourceFiles(rel));
    } else if (/\.(tsx?|jsx?)$/.test(entry.name)) {
      results.push(rel);
    }
  }
  return results;
}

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

function generateLqipDataUri(srcPath, origW) {
  if (origW <= 64) return undefined;
  try {
    const outBuf = execFileSync("convert", [
      srcPath,
      "-resize",
      "24x24>",
      "-strip",
      "-quality",
      "32",
      "-define",
      "webp:alpha-quality=50",
      "-define",
      "webp:method=4",
      "webp:-",
    ]);
    if (outBuf.length === 0 || outBuf.length > 1400) return undefined;
    return `data:image/webp;base64,${outBuf.toString("base64")}`;
  } catch {
    return undefined;
  }
}

function ensureLowResPreview(srcPath, outAbs, origW, maxSizeRefBytes) {
  if (origW <= 260) return false;
  if (!fs.existsSync(outAbs)) {
    execFileSync("convert", [
      srcPath,
      "-resize",
      "320x640>",
      "-strip",
      "-quality",
      "45",
      "-define",
      "webp:alpha-quality=58",
      "-define",
      "webp:method=4",
      outAbs,
    ]);
  }
  const stat = fs.statSync(outAbs);
  // Only keep the preview if it is meaningfully smaller than the smallest regular variant
  if (maxSizeRefBytes && stat.size >= maxSizeRefBytes * 0.8) {
    return false;
  }
  return true;
}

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

const sourceFiles = SCAN_DIRS.flatMap(walkSourceFiles);
const publicRefs = new Set();
for (const file of sourceFiles) {
  const txt = fs.readFileSync(path.join(ROOT, file), "utf8");
  for (const m of txt.matchAll(/assets\/[A-Za-z0-9_.\-/]+/g)) {
    const rel = m[0];
    if (rel.startsWith("assets/opt/")) continue;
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
let totalPreviewBytes = 0;
let totalLqipBytes = 0;

for (const rel of [...publicRefs].sort()) {
  const srcPath = path.join(ROOT, "public", rel);
  const buf = fs.readFileSync(srcPath);
  const ext = path.extname(srcPath).toLowerCase();
  const dims = getDims(buf, ext);
  if (!dims) continue;
  const [origW, origH] = dims;
  totalOrigBytes += buf.length;

  const hash = crypto.createHash("md5").update(rel).digest("hex").slice(0, 8);
  const baseSafe =
    path
      .basename(rel, ext)
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 32) || "img";

  const widths = pickWidths(origW);
  const variants = [];
  let smallestVariantBytes = Infinity;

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
    if (outStat.size < smallestVariantBytes) {
      smallestVariantBytes = outStat.size;
    }
    if (w === widths[widths.length - 1]) {
      totalOptBytes += outStat.size;
    }
    variants.push({ width: w, path: outRel });
  }

  const previewRel = `assets/opt/${baseSafe}_${hash}-lq.webp`;
  const previewAbs = path.join(ROOT, "public", previewRel);
  const hasPreview = ensureLowResPreview(srcPath, previewAbs, origW, smallestVariantBytes);
  if (hasPreview) {
    totalPreviewBytes += fs.statSync(previewAbs).size;
  }

  const lqip = generateLqipDataUri(srcPath, origW);
  if (lqip) {
    totalLqipBytes += lqip.length;
  }

  manifest[rel] = {
    width: origW,
    height: origH,
    ...(lqip ? { lqip } : {}),
    ...(hasPreview ? { preview: previewRel } : {}),
    variants,
  };
}

// Also optimize src/assets/images large JPGs & Lifelog WebPs/PNGs into src/assets/images/opt/
// and generate lightweight progressive previews + inline LQIPs matched by file stem.
const srcOptDir = path.join(ROOT, "src/assets/images/opt");
fs.mkdirSync(srcOptDir, { recursive: true });

const srcImageTargets = [
  { file: "src/assets/images/thesis_research_concept_1795349826933.jpg", widths: [720, 1200], q: "84" },
  { file: "src/assets/images/learning_overlay_browser_1791702809534.jpg", widths: [768, 1376], q: "84" },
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

const srcManifest = {};

for (const item of srcImageTargets) {
  const abs = path.join(ROOT, item.file);
  if (!fs.existsSync(abs)) continue;
  const buf = fs.readFileSync(abs);
  const ext = path.extname(abs).toLowerCase();
  const base = path.basename(abs, ext);
  const dims = getDims(buf, ext);

  let smallestBytes = buf.length;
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
    const sz = fs.statSync(outAbs).size;
    if (sz < smallestBytes) smallestBytes = sz;
  }

  if (dims) {
    const [origW, origH] = dims;
    const previewRel = `assets/opt/src_${base}-lq.webp`;
    const previewAbs = path.join(ROOT, "public", previewRel);
    const hasPreview = ensureLowResPreview(abs, previewAbs, origW, smallestBytes);
    if (hasPreview) {
      totalPreviewBytes += fs.statSync(previewAbs).size;
    }
    const lqip = generateLqipDataUri(abs, origW);
    if (lqip) {
      totalLqipBytes += lqip.length;
    }
    srcManifest[base] = {
      width: origW,
      height: origH,
      ...(lqip ? { lqip } : {}),
      ...(hasPreview ? { preview: previewRel } : {}),
    };
  }
}

const manifestTs = `export interface ImageVariant {
  width: number;
  path: string;
}

export interface PublicImageMeta {
  width: number;
  height: number;
  lqip?: string;
  preview?: string;
  variants: ImageVariant[];
}

export interface SrcImageProgressiveMeta {
  width: number;
  height: number;
  lqip?: string;
  preview?: string;
}

export const PUBLIC_IMAGE_MANIFEST: Record<string, PublicImageMeta> = ${JSON.stringify(
  manifest,
  null,
  2
)};

export const SRC_IMAGE_MANIFEST: Record<string, SrcImageProgressiveMeta> = ${JSON.stringify(
  srcManifest,
  null,
  2
)};
`;

fs.writeFileSync(path.join(ROOT, "src/lib/imageManifest.ts"), manifestTs);

console.log(
  `Optimized ${Object.keys(manifest).length} public images + ${Object.keys(srcManifest).length} src images: ` +
    `${(totalOrigBytes / 1048576).toFixed(2)} MB -> max-variant ${(totalOptBytes / 1048576).toFixed(2)} MB | ` +
    `low-res previews: ${(totalPreviewBytes / 1024).toFixed(1)} KB total | ` +
    `inline LQIPs: ${(totalLqipBytes / 1024).toFixed(1)} KB total`
);
