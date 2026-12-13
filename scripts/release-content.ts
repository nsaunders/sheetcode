import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { format, resolveConfig } from "prettier";
import semver from "semver";

const repo = "https://github.com/nsaunders/sheetcode";
const tagLine = "Sheetcode — Typed rules in. Plain CSS out.";

export function releaseReadme(source: string, ref: string, npm = false) {
  const branch = ref === "next" || ref === "latest";
  if (!branch && (!ref.startsWith("v") || !semver.valid(ref))) {
    throw new Error(`Invalid release ref: ${ref}`);
  }

  const stable = branch ? ref === "latest" : !semver.prerelease(ref);
  const channel = stable ? "latest" : "next";
  const color = stable ? "663399" : "ffd700";
  const badgeRef = ref.replace(/-/g, "--");
  const by = branch ? "branch" : "tag";
  const npmVersion = branch ? ref : ref.slice(1);
  const logo = (theme: "light" | "dark") => {
    const asset = `.github/wordmark-${theme}.svg`;
    const src = npm
      ? `https://raw.githubusercontent.com/nsaunders/sheetcode/${ref}/${asset}`
      : asset;
    const href = npm ? repo : `${repo}#gh-${theme}-mode-only`;
    return `  <a href="${href}"><img src="${src}" width="400" alt="${tagLine}"></a>`;
  };

  const badges = [
    `  <a href="${repo}/tree/${ref}"><img src="https://img.shields.io/badge/${by}-${badgeRef}-${color}" alt="${by} ${ref}"></a>`,
    `  <a href="https://www.npmjs.com/package/sheetcode/v/${npmVersion}"><img src="${branch ? `https://img.shields.io/npm/v/sheetcode/${ref}?label=npm&amp;color=${color}` : `https://img.shields.io/badge/npm-${badgeRef.slice(1)}-${color}`}" alt="npm version"></a>`,
    `  <a href="${repo}/blob/${ref}/LICENSE"><img src="https://img.shields.io/badge/license-MIT-${color}" alt="MIT license"></a>`,
  ];

  const warning = `\n<!-- prettier-ignore -->\n> [!WARNING]\n> This is the **\`next\`** branch. For the stable release, switch to [\`latest\`](${repo}/tree/latest).\n`;
  const install = `\n\`\`\`sh\nnpm install sheetcode${channel === "next" ? "@next" : ""}\n\`\`\`\n`;
  let readme = source;
  for (const [name, value] of [
    ["logo", npm ? logo("light") : [logo("light"), logo("dark")].join("\n")],
    ["badges", badges.join("\n")],
    ["next-branch-warning", stable || npm ? "" : warning],
    ["install", install],
  ] as const) {
    const region = new RegExp(
      `(<!-- ${name}:start -->)\\n[\\s\\S]*?(<!-- ${name}:end -->)`,
    );
    if (!region.test(readme)) throw new Error(`Missing README region: ${name}`);
    readme = readme.replace(
      region,
      (_, start: string, end: string) =>
        `${start}\n${value ? `${value}\n` : ""}${name === "logo" || name === "badges" ? "  " : ""}${end}`,
    );
  }

  return npm
    ? readme.replace(
        /\]\((CONTRIBUTING\.md|LICENSE)\)/g,
        `](${repo}/blob/${ref}/$1)`,
      )
    : readme;
}

if (import.meta.main) {
  const [ref, mode] = process.argv.slice(2);
  if (!ref || (mode && mode !== "--npm")) {
    throw new Error("Usage: npm run release-content -- <ref> [--npm]");
  }
  const file = fileURLToPath(new URL("../README.md", import.meta.url));
  const readme = await readFile(file, "utf8");
  await writeFile(
    file,
    await format(releaseReadme(readme, ref, mode === "--npm"), {
      ...(await resolveConfig(file)),
      filepath: file,
    }),
  );
}
