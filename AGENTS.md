# Project Architecture Rules

- Keep `src/lib/model-generator.ts` as the single source of truth for staircase footprints so 2D, 3D, and walkthrough geometry stay aligned.
- Keep exterior realism procedural and deterministic per variation seed so every generated model remains distinct without runtime asset failures.
- Use shared room-edge matching in `src/lib/room-geometry.ts` for furniture reservations and opening clearance so plans and furnished views agree.
- Keep stored floor numbers one-based and derive scene heights from floor minus one so saved designs and floor selectors stay aligned.
- Keep binary STL serialization in `src/lib/stl-export.ts` so every download uses the same validated 1:100 geometry export.