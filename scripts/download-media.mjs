import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const rawDir = path.join(root, "data", "raw");
const photoDir = path.join(root, "public", "photos");
const videoDir = path.join(root, "public", "videos");

const headers = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
  Referer: "https://www.instagram.com/",
};

function extensionFromUrl(url, fallback) {
  try {
    const parsed = new URL(url);
    const ext = path.extname(parsed.pathname).split("?")[0].toLowerCase();
    if (ext && ext.length <= 6) return ext;
  } catch {}
  return fallback;
}

function pushMedia(items, postId, list) {
  for (const item of items) {
    if (!item || typeof item !== "object") continue;

    const imageCandidates = [
      item.displayUrl,
      item.display_url,
      item.imageUrl,
      item.thumbnailUrl,
      item.url,
    ].filter((value) => typeof value === "string" && value.startsWith("http"));

    for (const url of imageCandidates) {
      list.push({ type: "photo", url, postId });
    }

    if (Array.isArray(item.images)) {
      for (const image of item.images) {
        if (typeof image === "string" && image.startsWith("http")) {
          list.push({ type: "photo", url: image, postId });
        } else if (image?.url?.startsWith("http")) {
          list.push({ type: "photo", url: image.url, postId });
        }
      }
    }

    const videoCandidates = [item.videoUrl, item.video_url].filter(
      (value) => typeof value === "string" && value.startsWith("http"),
    );

    for (const url of videoCandidates) {
      list.push({ type: "video", url, postId });
    }

    if (Array.isArray(item.childPosts)) {
      pushMedia(item.childPosts, postId, list);
    }
  }
}

async function downloadOne(media, index) {
  const dir = media.type === "video" ? videoDir : photoDir;
  const ext = extensionFromUrl(media.url, media.type === "video" ? ".mp4" : ".jpg");
  const fileName = `${String(index + 1).padStart(2, "0")}-${media.postId || "instagram"}${ext}`;
  const filePath = path.join(dir, fileName);
  const publicPath = `/${media.type === "video" ? "videos" : "photos"}/${fileName}`;

  try {
    const response = await fetch(media.url, { headers });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.length < 1024) throw new Error("Downloaded file is too small");
    await writeFile(filePath, buffer);
    console.log(`OK ${publicPath}`);
    return { ...media, fileName, publicPath, ok: true, bytes: buffer.length };
  } catch (error) {
    console.log(`FAIL ${media.type} ${media.postId || "instagram"} ${error.message}`);
    return { ...media, ok: false, error: error.message };
  }
}

await mkdir(photoDir, { recursive: true });
await mkdir(videoDir, { recursive: true });

const posts = JSON.parse(await readFile(path.join(rawDir, "posts.json"), "utf8"));
const list = [];

for (const post of posts) {
  const id = post.shortCode || post.shortcode || post.id || post.url?.split("/").filter(Boolean).at(-1);
  pushMedia([post], id, list);
}

const seen = new Set();
const unique = list.filter((media) => {
  if (seen.has(media.url)) return false;
  seen.add(media.url);
  return true;
});

const results = [];
for (const [index, media] of unique.entries()) {
  results.push(await downloadOne(media, index));
}

await writeFile(
  path.join(rawDir, "media-manifest.json"),
  JSON.stringify(results, null, 2),
);

const okCount = results.filter((result) => result.ok).length;
console.log(`Downloaded ${okCount} of ${results.length} media file(s).`);

if (okCount === 0) {
  throw new Error("No Instagram media could be downloaded.");
}
