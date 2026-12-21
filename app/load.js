import fs from "node:fs";

// Turns a content file into: [{ part, title, id, blocks }]
export function load(name) {
  const lines = fs.readFileSync(`content/${name}.txt`, "utf8").replace(/\r/g, "").split("\n");
  const topics = [];
  let part = "", topic = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("# ")) {
      part = line.slice(2).replace(/^PART \d+\s*[—-]\s*/, "").toLowerCase().replace(/^./, (c) => c.toUpperCase())
        .replace(/django/g, "Django").replace(/\bdrf\b/g, "DRF").replace(/next\.js/g, "Next.js").replace(/react/g, "React").replace(/api\b/g, "API").replace(/\brest\b/g, "REST");
      topic = null;
    } else if (line.startsWith("## ")) {
      const title = line.slice(3).replace(/^\d+\.\s*/, "");
      topic = { part, title, id: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"), blocks: [] };
      topics.push(topic);
    } else if (!topic || !line.trim() || line === "---") {
      continue;
    } else if (line.startsWith("```")) {
      const code = [];
      while (++i < lines.length && !lines[i].startsWith("```")) code.push(lines[i]);
      topic.blocks.push({ type: "code", lang: line.slice(3).trim() || "text", text: code.join("\n") });
    } else {
      const type = line.startsWith("### ") ? "h3" : line.startsWith("|") ? "table"
        : line.startsWith("> ") ? "note" : /^([-*]|\d+\.) /.test(line) ? "list" : "p";
      const last = topic.blocks.at(-1);
      const text = line.replace(/^(### |> |[-*] |\d+\. )/, "");
      const joins = (type === "table" || type === "list" || type === "note") && last?.type === type && lines[i - 1].trim();
      if (joins) last.items.push(text);
      else topic.blocks.push({ type, text, items: [text] });
    }
  }
  return topics;
}
