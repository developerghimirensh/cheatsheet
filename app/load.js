import fs from "node:fs";
export function load(name) {
  return fs.readFileSync("content/" + name + ".txt", "utf8").split(/^## /m).filter(Boolean).map((block) => {
    const [title, ...lines] = block.trim().split("\n");
    return {
      title,
      note: lines.filter((l) => l.startsWith("> ")).map((l) => l.slice(2)).join(" "),
      code: lines.filter((l) => !l.startsWith("> ")).join("\n").trim(),
    };
  });
}
