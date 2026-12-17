# AI Talking Avatar

> **EN:** Script lip-sync presenter videos, gesture cues, framing, and natural teleprompter pacing | **VI:** Xây dựng kịch bản và thông số video nhân vật ảo thuyết trình khớp khẩu hình tự nhiên
> **Target Users / Đối tượng:** Creators, Educators, Marketers / Nhà sáng tạo, Giảng viên, Marketer | **Group:** Global Bilingual | **Categories:** `Trending, Video & Audio, Marketing`

Script lip-sync presenter videos, gesture cues, framing, and natural teleprompter pacing. Xây dựng kịch bản và thông số video nhân vật ảo thuyết trình khớp khẩu hình tự nhiên.

---

## When to Use / Khi nào sử dụng

- Creating presenter-led explainer, onboarding, training, or social short-form videos using AI avatars.
- Converting slide decks, blog posts, or product briefs into spoken teleprompter scripts with visual cues.
- Tuning pacing, breath pauses, and pronunciation so synthetic lip-sync looks natural rather than robotic.
- Planning multi-scene avatar layouts combining talking-head segments with screen recordings or B-roll.
- Khi cần viết kịch bản đào tạo, giới thiệu sản phẩm hoặc video ngắn có nhân vật ảo dẫn chuyện.

## Workflow / Quy trình thực hiện

1. **Hook & Audience Calibration (Định vị mở đầu)**:
2. **Teleprompter Pacing & Breath Markers (Nhịp đọc & Ngắt nghỉ)**:
3. **Gesture, Expression & Framing Cues (Cử chỉ, Biểu cảm & Khung hình)**:
4. **Bilingual Pronunciation & Lip-Sync Pass (Hiệu đính phát âm & Khẩu hình)**:
5. **Platform Spec Export (Xuất thông số nền tảng)**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-talking-avatar/SKILL.md](./skills/ai-talking-avatar/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-talking-avatar/references/templates.md](./skills/ai-talking-avatar/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-talking-avatar.git
```

### Antigravity (Plugin)
Copy `ai-talking-avatar/` into your plugins directory / Chép thư mục `ai-talking-avatar/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-talking-avatar\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-talking-avatar/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-talking-avatar/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-talking-avatar/SKILL.md` and bilingual templates in `skills/ai-talking-avatar/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Creating presenter-led explainer, onboarding, training, or social short-form videos using AI avatars"*
- *"Converting slide decks, blog posts, or product briefs into spoken teleprompter scripts with visual cues"*
- *"Tuning pacing, breath pauses, and pronunciation so synthetic lip-sync looks natural rather than robotic"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
