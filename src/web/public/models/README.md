# Digital twin 3D assets

Overview digital twin (`HouseGardenScene`) assembles a **modular house** from Kenney Building Kit GLBs — separate walls, doorway, hinged door, windows, roof, stairs, and columns — so sensors can drive individual parts.

## Modules → sensors

| Scene group | Asset | Driven by |
| --- | --- | --- |
| `Door` | `door-rotate-square-b.glb` (open/close clips) | door / gate / relay → open; presence also opens |
| `Wall_Back` / `Wall_Left` / `Wall_Right` glass | `wall-window-square.glb` (`(%ignore)` panes) | light / lux → emissive + point lights |
| `Wall_*` / `Roof_Main` / columns | wall, roof, column GLBs | temperature → warm emissive tint |
| `Heat_Aura` | procedural Sparkles / point light | high heat / fire |
| mist Sparkles | procedural | humidity ≥ ~70% |
| `Presence` | procedural capsule | motion / near distance |
| `Light_Interior` | point light | lights on |

## Source & license

| Asset | Source | License |
| --- | --- | --- |
| Kenney Building Kit (curated GLBs in `building/`) | [kenney.nl/assets/building-kit](https://kenney.nl/assets/building-kit) (mirror: OpenGameArt) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) — see `building/License.txt` |
| Studio lighting | Local three.js lights in `HouseGardenScene` (no remote HDRI) | — |

### Files kept in-repo

```
public/models/building/
  floor.glb
  wall-window-square.glb
  wall-doorway-square.glb
  door-rotate-square-b.glb
  roof-flat-square.glb
  stairs-closed-short.glb
  column.glb
  wall-corner-column.glb   # unused (full L-wall); kept for kit completeness
  Textures/colormap.png
  License.txt
```

Attribution to Kenney is appreciated but not required under CC0.
