# NEURALQORE — Image Replacement Briefs (R1–R8)

Approved in the quality audit. Each replacement drops into an **existing** image slot; no layout,
container, or aspect-ratio changes. Deliver every file as **1376 × 768 JPG** (the size of the current
`nq-*` set) so crops match what is on the site today.

## House style (match the existing `nq-*` images)

- Cinematic, photorealistic, editorial. Low-key lighting, deep navy shadows, warm accent light,
  subtle teal highlights. Calm, architectural, premium.
- **No** readable text, logos, watermarks, brand names, or fake UI with legible data.
- **No** robots, glowing brains, "matrix" code, or generic stock-office poses.
- People only as small, natural figures (no close-up faces) — never presented as NEURALQORE staff.
- Keep the main subject inside the **centre 60%** of the frame: several slots crop hard
  (see "Crop" per brief).

## Briefs

| # | File name (save to `public/images/`) | Slot(s) | Subject | Crop |
|---|---|---|---|---|
| R1 | `nq-capability-security.jpg` | Home › Core Technical Capabilities › Secure Engineering | A dark, minimal server-room or secure workstation detail: a hardware security key resting beside a closed laptop, soft teal rim light, deep navy surroundings. Conveys protection, restraint, trust. | Card, wide (≈ 2:1) |
| R2 | `nq-project-fantasy-sports.jpg` | Home › Featured Work **and** Work › Portfolio › Fantasy Sports Platform | A night-time stadium seen from high in the stands, floodlights glowing, pitch blurred in shallow depth of field; one smartphone in the foreground held low, screen glow only (no readable UI). Real-time sports + mobile. | 16:9 |
| R3 | `nq-why-end-to-end.jpg` | Home › Why NEURALQORE › End-to-End Under One Roof | A single long studio table at dusk holding, left to right, design sketches, a laptop, a phone and a small server box — the full journey from idea to launch, in one place. | Card, wide (≈ 2.2:1) |
| R4 | `nq-why-custom.jpg` | Home › Why NEURALQORE › Custom-Built & Affordable | A craftsman's precision workbench reinterpreted for software: calipers, a notebook with abstract wireframe sketches (no text), a laptop closed beside it, warm desk lamp. "Made to measure." | Card, wide (≈ 2.2:1) |
| R5 | `nq-capability-data.jpg` | Home › Core Technical Capabilities › Data-Driven Solutions | Close-up of a large dark display showing abstract, unlabelled flowing chart lines and soft bar forms in teal and amber, reflected on a glossy dark desk. Data clarity without legible numbers. | Card, wide (≈ 2:1) |
| R6 | `nq-industry-shops.jpg` | Industries › Explorer › Shops, Retailers & Wholesalers | A tidy, well-lit modern Indian retail counter at evening: neatly stocked shelves, a card/UPI payment terminal and a tablet on the counter (screens unreadable), warm interior light. | Very wide (≈ 3.5:1), subject centred |
| R7 | `nq-process-architecture.jpg` | Process › Timeline › Architecture & Design | An architect's desk at night: a large monitor showing an abstract system diagram of connected blocks (no text), printed wireframe sheets and a stylus. Software architecture + interface design. | Tall (≈ 1.4:1 portrait crop of the centre) |
| R8 | `nq-process-support.jpg` | Process › Timeline › Training & Ongoing Support | A small, calm training session seen from behind: two or three people at a table facing a large screen with an abstract dashboard, one person pointing; soft evening light. Hand-over and ongoing care. | Tall (≈ 1.4:1 portrait crop of the centre) |

## Wiring (done by Claude once files exist)

| # | Data/source change |
|---|---|
| R1 | `src/data/company.ts` → `CORE_CAPABILITIES` "Secure Engineering" `image` |
| R2 | `src/data/projects.ts` → `CASE_STUDIES` + `WORK_PORTFOLIO_ITEMS` "Fantasy Sports Platform" `image` (+ `imageAlt`) |
| R3, R4 | `src/data/company.ts` → `WHY_CHOOSE_NEURALQORE` items 2 and 3 `image` |
| R5 | `src/data/company.ts` → `CORE_CAPABILITIES` "Data-Driven Solutions" `image` |
| R6 | `src/data/industries.ts` → "Shops, Retailers & Wholesalers" `image` |
| R7, R8 | `src/data/process.ts` → `DETAILED_PROCESS_STAGES` stages 3 and 7 `image` |

Each wired image gets a specific, descriptive `alt`, keeps `next/image` optimisation, and is checked
in the browser at desktop and mobile widths.
