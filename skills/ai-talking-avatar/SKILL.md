---
name: ai-talking-avatar
description: Script lip-sync presenter videos, gesture cues, framing, and natural teleprompter pacing. Xây dựng kịch bản và thông số video nhân vật ảo thuyết trình khớp khẩu hình tự nhiên.
metadata:
  title: "AI Talking Avatar"
  group: "Global Bilingual"
  target_users: "Creators, Educators, Marketers / Nhà sáng tạo, Giảng viên, Marketer"
  menu_categories:
    - "Trending"
    - "Video & Audio"
    - "Marketing"
  version: "1.0.0"
---

# AI Talking Avatar

Build production-ready scripts and visual direction for AI talking avatar videos (HeyGen, Synthesia, LivePortrait, D-ID) with natural teleprompter pacing, gesture cues, camera framing, and bilingual lip-sync clarity.
Xây dựng kịch bản và chỉ dẫn hình ảnh chuẩn sản xuất cho video nhân vật ảo thuyết trình (HeyGen, Synthesia, LivePortrait, D-ID) với nhịp đọc máy nhắc chữ tự nhiên, cử chỉ, khung hình và phát âm khớp khẩu hình song ngữ.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- Creating presenter-led explainer, onboarding, training, or social short-form videos using AI avatars.
- Converting slide decks, blog posts, or product briefs into spoken teleprompter scripts with visual cues.
- Tuning pacing, breath pauses, and pronunciation so synthetic lip-sync looks natural rather than robotic.
- Planning multi-scene avatar layouts combining talking-head segments with screen recordings or B-roll.
- Khi cần viết kịch bản đào tạo, giới thiệu sản phẩm hoặc video ngắn có nhân vật ảo dẫn chuyện.
- Khi chuyển tài liệu, slide thành lời thoại chuẩn nhịp đọc và có chỉ dẫn khung hình, biểu cảm.
- Khi cần khắc phục lỗi khẩu hình đơ, đọc quá nhanh hoặc phát âm sai từ chuyên ngành trên HeyGen, Synthesia.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Collect or infer the following parameters before drafting:
- **Topic & Goal / Chủ đề & Mục tiêu**: Core message, target audience, and desired call to action.
- **Target Platform & Aspect Ratio / Nền tảng & Tỷ lệ khung hình**:
  - `16:9` (YouTube, LMS, Webinar): Standard widescreen; leaves space for side-by-side slides or lower-third titles.
  - `9:16` (TikTok, Reels, Shorts): Vertical framing; requires centered chest-up or medium close-up crop.
  - `1:1` (LinkedIn / Feed): Square framing; keep presenter centered with generous top headroom.
  - Default: `16:9` for tutorials/training, `9:16` for social clips.
- **Duration & WPM Pacing / Thời lượng & Tốc độ đọc**:
  - English teleprompter target: `130-150 WPM` (explainers) or `150-165 WPM` (high-energy hooks).
  - Vietnamese teleprompter target: `150-175 âm tiết/phút` (rõ ràng) or `180-195 âm tiết/phút` (video ngắn).
  - Default: `60-90 seconds` (~140 WPM).
- **Avatar Platform & Style / Nền tảng Avatar & Phong cách**:
  - `HeyGen` / `Synthesia`: Supports script-driven pauses, multi-scene slide layouts, and gesture triggers.
  - `LivePortrait` / `D-ID`: Best with single-camera medium close-up and minimal lateral body movement.
  - Tone: Formal studio presenter vs casual creator tone.
- **Language & Pronunciation Needs / Ngôn ngữ & Lưu ý phát âm**: English, Vietnamese, or mixed terms (brand names, technical acronyms) requiring phonetic hints.

If the user provides only a rough topic, apply smart defaults (`16:9`, `140 WPM`, friendly-professional tone, HeyGen/Synthesia compatible cues) and state assumptions clearly.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Hook & Audience Calibration (Định vị mở đầu)**:
   - Open with a 3-5 second hook (question, bold stat, or clear outcome) before introducing the speaker or brand.
   - Match vocabulary and sentence length to spoken delivery: keep sentences under 18 words for crisp lip-sync and natural head movement.
   - Avoid stacked parentheticals or dense passive voice that sound stiff when spoken aloud.

2. **Teleprompter Pacing & Breath Markers (Nhịp đọc & Ngắt nghỉ)**:
   - Insert explicit pause markers: `[pause 0.3s]` for comma beats, `[pause 0.5s]` between sentences, `[pause 1.0s]` between sections, and `[breath]` before key emphasis lines.
   - Calculate total word or syllable count against target duration (`Target Words = Minutes x 140 WPM`) so the avatar never rushes or clips the ending.
   - Trim 10-15% of written prose when adapting from blog posts or slides.

3. **Gesture, Expression & Framing Cues (Cử chỉ, Biểu cảm & Khung hình)**:
   - Add bracketed director cues synced to narrative beats: `[Framing: Medium Close-Up]`, `[Framing: Waist-Up]`, `[Framing: Split-Screen Left]`, `[Gesture: Open hand]`, `[Expression: Warm smile]`, `[Overlay: Product UI]`.
   - Hold each framing shot for 5-12 seconds; avoid rapid cuts on single clauses that cause uncanny avatar pose resets.
   - Keep hands and shoulders inside safe margins when planning vertical `9:16` crops.

4. **Bilingual Pronunciation & Lip-Sync Pass (Hiệu đính phát âm & Khẩu hình)**:
   - Spell out acronyms, symbols, and numbers as spoken (`API` -> `A-P-I` or `ây-pi-ai` for Vietnamese TTS; `$2.5M` -> `two point five million dollars`).
   - Replace tongue-twisting consonant clusters and overly long subordinate clauses with natural spoken phrasing.
   - Flag any English loanwords inside Vietnamese scripts that need phonetic respelling to avoid jarring accent shifts.

5. **Platform Spec Export (Xuất thông số nền tảng)**:
   - Include recommended voice speed (`0.95x-1.05x`), background type (solid studio, blurred office, green screen), and safe-zone notes for captions and UI overlays.
   - Note where B-roll or slide overlays should cover avatar transitions to keep viewer retention high.
   - For HeyGen / Synthesia, avoid all-caps acronyms without hyphens if the engine spells them unpredictably; test 10-second clips before full render.
   - For LivePortrait or image-driven avatars, keep head-turn cues subtle (`[Slight nod]`, `[Gentle hand gesture]`) to prevent facial warping.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver the final response using this structure:
1. **Production Brief (Thông số sản xuất)**:
   - Platform (HeyGen, Synthesia, LivePortrait, or D-ID) and aspect ratio (`16:9` or `9:16`).
   - Target duration, word/syllable count, and WPM pace (`130-150 WPM` EN / `150-175 âm tiết/phút` VI).
   - Avatar framing default, background style, and voice tone.
2. **Timecoded Avatar Script (Kịch bản phân cảnh theo thời gian)**:
   - Structured table or blocks: `Timecode` | `Framing & Visual Cue` | `Spoken Script (with [pause] & [breath] tags)` | `Pronunciation / Lip-Sync Note`.
   - Each row covers 5-12 seconds of natural spoken delivery.
3. **Platform Setup & Safe-Zone Tips (Hướng dẫn thiết lập & Vùng an toàn)**:
   - Quick checklist for HeyGen/Synthesia/LivePortrait export, lighting/backdrop contrast, and burnt-in caption placement.
4. **Reference Examples**: Link and align with [references/templates.md](./references/templates.md).

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] Word/syllable count matches target duration at 130-150 WPM (EN) or 150-175 syllables/min (VI).
- [ ] Every sentence is concise (ideally <= 18 words) with `[pause]` and `[breath]` markers placed naturally.
- [ ] Framing (`Close-Up`, `Medium`, `Split-Screen`) and gesture cues are included without jarring rapid cuts.
- [ ] Brand names, acronyms, and numbers include phonetic/spoken-form notes for accurate lip-sync.
- [ ] Safe-zone margins are specified for 16:9 lower-thirds or 9:16 social UI overlays.
- [ ] Both English and Vietnamese nuances are respected if the script is bilingual.
- [ ] Output follows the bilingual templates in [references/templates.md](./references/templates.md) and uses only standard ASCII hyphens (`-`).
