import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const rawDir = path.join(root, "data", "raw");
const envPath = path.join(root, ".env.local");

async function readEnv(filePath) {
  const text = await import("node:fs/promises").then(({ readFile }) =>
    readFile(filePath, "utf8"),
  );
  return Object.fromEntries(
    text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"))
      .map((line) => {
        const index = line.indexOf("=");
        return [line.slice(0, index), line.slice(index + 1)];
      }),
  );
}

function getUsername(instagramUrl) {
  const parsed = new URL(instagramUrl);
  return parsed.pathname.split("/").filter(Boolean)[0];
}

async function callApify(actor, body, token) {
  const url = `https://api.apify.com/v2/acts/${actor}/run-sync-get-dataset-items?timeout=180`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`${actor} failed with ${response.status}: ${message}`);
  }

  return response.json();
}

function summarizeKeys(label, items) {
  const first = Array.isArray(items) ? items[0] : items;
  const keys = first && typeof first === "object" ? Object.keys(first).sort() : [];
  console.log(`${label}: ${Array.isArray(items) ? items.length : 0} item(s)`);
  console.log(`${label} keys: ${keys.slice(0, 60).join(", ")}`);
}

const env = await readEnv(envPath);
const token = env.APIFY_TOKEN;
const instagramUrl = env.NEXT_PUBLIC_INSTAGRAM_URL;

if (!token || !instagramUrl) {
  throw new Error("Missing Apify token or Instagram URL in .env.local.");
}

const username = getUsername(instagramUrl);
await mkdir(rawDir, { recursive: true });

console.log(`Reading Instagram page for ${username}.`);

const profile = await callApify(
  "apify~instagram-profile-scraper",
  { usernames: [username] },
  token,
);

const posts = await callApify(
  "apify~instagram-scraper",
  {
    directUrls: [instagramUrl],
    resultsType: "posts",
    resultsLimit: 30,
  },
  token,
);

await writeFile(path.join(rawDir, "profile.json"), JSON.stringify(profile, null, 2));
await writeFile(path.join(rawDir, "posts.json"), JSON.stringify(posts, null, 2));

summarizeKeys("Profile", profile);
summarizeKeys("Posts", posts);

if (!Array.isArray(profile) || profile.length === 0 || !Array.isArray(posts) || posts.length === 0) {
  throw new Error("The Instagram scrape returned no usable profile or post data.");
}

console.log("Saved Instagram data in data/raw.");
