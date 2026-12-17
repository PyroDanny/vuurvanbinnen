// SessionEnd-hook: kopieert het transcript van deze sessie naar sessies/transcripts/
// zodat het proceslogboek in Claude (claude.ai) het kan lezen. Faalt altijd stil.
import { copyFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (d) => (input += d));
process.stdin.on("end", () => {
  try {
    const { transcript_path, session_id } = JSON.parse(input || "{}");
    const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
    if (!transcript_path || !existsSync(transcript_path)) return;

    const doel = join(projectDir, "sessies", "transcripts");
    mkdirSync(doel, { recursive: true });

    const nu = new Date();
    const p = (n) => String(n).padStart(2, "0");
    const stempel = `${nu.getFullYear()}-${p(nu.getMonth() + 1)}-${p(nu.getDate())}_${p(nu.getHours())}${p(nu.getMinutes())}`;
    const id = String(session_id || "sessie").slice(0, 8);

    copyFileSync(transcript_path, join(doel, `${stempel}_${id}.jsonl`));
  } catch {
    // nooit de sessie blokkeren
  }
});
