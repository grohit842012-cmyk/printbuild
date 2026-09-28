# Project Architecture Rules

- Keep `src/lib/model-generator.ts` as the single source of truth for staircase footprints so 2D, 3D, and walkthrough geometry stay aligned.
- Keep exterior realism procedural and deterministic per variation seed so every generated model remains distinct without runtime asset failures.