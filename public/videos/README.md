# NEURALQORE Product Ecosystem Video Asset Slots

Google Gemini / Veo video generation is not active in the current build environment (no `GEMINI_API_KEY` configured).
To avoid blocking Phase 4 implementation or embedding unverified external URLs, the product pages automatically check for local `.mp4` files at build/request time and seamlessly fall back to bespoke local artwork + GPU-lightweight motion graphics (`CinematicMediaBackdrop.tsx`) when `.mp4` files are not yet present.

## Expected Local Video Slots (16:9, muted seamless loop, no text/watermarks)

1. `public/videos/neuralqore-ecosystem.mp4`
   - **Used on:** `/products` (Hero backdrop)
   - **Concept:** Deep navy (`#061322`) abstract neural-network lattice with luminous teal/cyan (`#22C7D6`) particles and slow cinematic camera drift.
   - **Fallback poster:** `/products/neuralqore-ecosystem-backdrop.jpg`

2. `public/videos/lily-ai-voice.mp4`
   - **Used on:** `/products/lily-ai` (Hero backdrop)
   - **Concept:** Fluid 3D voice waveform and sound-responsive cyan/teal light particles in deep midnight navy.
   - **Fallback poster:** `/products/lily-ai-voice-backdrop.jpg`

3. `public/videos/medbridge-clinical.mp4`
   - **Used on:** `/products/medbridge` (Hero backdrop)
   - **Concept:** Calm clinical teal data pathways and modern connected healthcare glass geometry in deep navy.
   - **Fallback poster:** `/products/medbridge-clinical-backdrop.jpg`
