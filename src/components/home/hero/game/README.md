# Hero game — how it is organised

Plain Canvas 2D, no game library. The structure copies how three.js thinks, so it is easy to explain:

| three.js idea        | Here                                              |
|----------------------|---------------------------------------------------|
| Scene                | `createGame.js` (owns every object + shared numbers) |
| Object3D / Mesh      | `Chip`, `Bucket`, `Shard`, `Backdrop`, `Reticle`, effects |
| `animate()` loop     | `frame()` in `createGame.js` → `update(dt)` then `render()` |
| Raycaster            | `pickChip()` ("what is under the pointer?")       |
| Clock delta          | `dt` (seconds since the last frame, capped at 50 ms) |

Every object has the same two methods: `update(dt)` changes numbers, `draw(ctx)` paints them.

Files: `utils.js` helpers · `Backdrop.js` symbols/stars · `Bucket.js` · `Chip.js` · `Shard.js` (+`fracture`) ·
`effects.js` (Spark, Ring, Popup, Shockwave, BlockedTag) · `Reticle.js` (red hover brackets) · `Laser.js` (red beam fired on click; `Chip` flow: born at the title bottom → scan → (threat) auto-laser → locked → glitch → destroyed) · `createGame.js` (the scene + rules + input).
