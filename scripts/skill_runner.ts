import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-talking-avatar",
  "title": "AI Talking Avatar - Script lip-sync presenter videos, gesture cues, framing, and natural teleprompter pacing | Xây dựng kịch bản và thông số video nhân vật ảo thuyết trình khớp khẩu hình tự nhiên",
  "description": "Script lip-sync presenter videos, gesture cues, framing, and natural teleprompter pacing. Xây dựng kịch bản và thông số video nhân vật ảo thuyết trình khớp khẩu hình tự nhiên. Target: Creators, Educators, Marketers / Nhà sáng tạo, Giảng viên, Marketer.",
  "prompts": [
    "Creating presenter-led explainer, onboarding, training, or social short-form videos using AI avatars",
    "Converting slide decks, blog posts, or product briefs into spoken teleprompter scripts with visual cues",
    "Tuning pacing, breath pauses, and pronunciation so synthetic lip-sync looks natural rather than robotic"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
