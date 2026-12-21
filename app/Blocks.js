// Draws the pieces of one topic.
const inline = (t) => t.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((s, i) =>
  s.startsWith("`") ? <code key={i}>{s.slice(1, -1)}</code> : s.startsWith("**") ? <strong key={i}>{s.slice(2, -2)}</strong> : s);

const WORDS = "and|as|async|await|break|class|const|continue|def|default|elif|else|except|export|False|finally|for|from|function|if|import|in|is|let|new|None|not|or|pass|raise|return|self|True|try|while|with|yield|null|true|false";

function paint(code, lang) {
  if (lang === "text") return code;
  const comment = /^(js|jsx|javascript|ts)$/.test(lang) ? "(?<![:\\\\])\\/\\/.*" : "(?<!\\S)#.*";
  const re = new RegExp(`(${comment})|("(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*')|\\b(${WORDS})\\b|\\b(\\d+)\\b`, "g");
  const out = [];
  let end = 0;
  for (const m of code.matchAll(re)) {
    const kind = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : "n";
    out.push(code.slice(end, m.index), <span key={m.index} className={kind}>{m[0]}</span>);
    end = m.index + m[0].length;
  }
  out.push(code.slice(end));
  return out;
}

const cells = (row) => row.replace(/\\\|/g, "¦").split("|").slice(1, -1).map((c) => inline(c.trim().replace(/¦/g, "|")));

export default function Blocks({ blocks, copied, onCopy }) {
  return blocks.map((b, i) => {
    if (b.type === "h3") return <h3 key={i}>{inline(b.text)}</h3>;
    if (b.type === "note") return <p key={i} className="note">{inline(b.items.join(" "))}</p>;
    if (b.type === "list") return <ul key={i}>{b.items.map((t, j) => <li key={j}>{inline(t)}</li>)}</ul>;
    if (b.type === "table") {
      const [head, ...rows] = b.items.filter((r) => !/^[|\s:-]+$/.test(r)).map(cells);
      return (
        <div key={i} className="scroll"><table>
          <thead><tr>{head.map((c, j) => <th key={j}>{c}</th>)}</tr></thead>
          <tbody>{rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>)}</tbody>
        </table></div>
      );
    }
    if (b.type === "code") return (
      <figure key={i}>
        <figcaption><span>{b.lang}</span><button onClick={() => onCopy(b.text)}>{copied === b.text ? "Copied" : "Copy"}</button></figcaption>
        <pre><code>{paint(b.text, b.lang)}</code></pre>
      </figure>
    );
    return <p key={i}>{inline(b.text)}</p>;
  });
}
