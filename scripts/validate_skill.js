#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
