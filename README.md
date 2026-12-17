# Driftglass

Serve the contents of game from a static origin. The normal entry opens the first playable clock mill. The import map resolves Three.js locally under game/vendor. A projected Canvas2D renderer uses the same carvings if that module or WebGL is unavailable.

Click a changed carving in either globe. Drag or hold Q and E to turn both models. Each wrong guess subtracts five seconds, breaks the streak and starts an avalanche. Turn to shift the bank or shake for eight clear seconds. After ten pins, watch the front chimney and lantern for signals about remaining rear carvings.

| Control | Action |
| --- | --- |
| S | Shake for eight clear seconds |
| H | Narrow a hint through three stages |
| B | Briefly swap the views |
| Z | Toggle both magnifiers |
| WASD with magnifiers | Pan the lenses |
| Shift + S with magnifiers | Shake |
| Space or Enter | Pin the lens center |
| A outside magnification or C | Toggle the combined shelf and codex |
| R | Replay the current globe |

Choose a world and then a numbered globe. Each of 16 worlds has five editions with 12 slips, three with 14, three with 16 and one with 18. The startup check counts all 2,688 targets across 192 globes and tests their projected centers against the dome radius. It does not test pixel occlusion.

The four shots.json entries stage the mill, reverse garden, archive and completed inspection. A pointer press or key resumes the staged game. Each pin earns 225 plus 60 times the current streak capped at eight. The perfect 16-pin run earns 9,600 points. The build entry copies game and any supplied screenshots, then requests the kit dossier.
