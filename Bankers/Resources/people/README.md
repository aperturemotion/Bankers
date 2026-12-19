# Bankers cast: reusable generic people (2026-12-19)

**Status: PREVIEWS ONLY. Timur hasn't approved these yet.** No model goes into a film until he has seen
`previews/` (CLAUDE.md, 2026-12-19 rule 8(d)).

These are six generic people that match the client's reference screenshots: game-engine-quality, "not too high quality".
All of them are built from the **Microsoft Rocketbox Avatar Library** (MIT licence, commercial use allowed, no attribution
required beyond keeping the licence text). We recoloured them, swapped heads and transplanted beards. None of them is a
real person's likeness, and no AI tool or service was used anywhere. All edits are hand-written image code in `rig/texedit.py`.

| id | Role / matches reference | Built from (Rocketbox) | Our changes |
|---|---|---|---|
| `banker` | Ref 1 + 4: bearded man, 30s, short brown hair, **navy button shirt**, at a desk | body `Adults/Male_Adult_08` + head `Adults/Male_Adult_20` | Light-blue shirt recoloured navy, jeans darkened. Dark beard from `Professions/Delivery_Male_01` transplanted into the head colour and normal maps. |
| `student` | Ref 2: young man, dark hair, **grey knit sweater**, drawing | `Adults/Male_Adult_02` | Beige knit and brown trim recoloured grey. Hair cards tinted lighter. |
| `secretary` | Ref 3: woman, 30s, **auburn hair tied back, blue-grey dress**, holding out an envelope | body `Adults/Female_Adult_11` + head/hair `Adults/Female_Adult_09` | Brown knit dress recoloured blue-grey. Painted hair and hair cards warmed to auburn. |
| `diner_regular` | Ref 5: man ~60, **balding, grey beard, blue/white check shirt, jeans** | body `Adults/Male_Adult_08` + head `Adults/Male_Adult_13` | Shirt repainted as a blue/white gingham check. Grey beard from `Adults/Male_Adult_05` transplanted. Side hair greyed. |
| `waitress` | Ref 6 + close-up: young woman, **auburn bob, white uniform, white cap** | `Professions/Chef_Female_01` | Black bob recoloured auburn. The uniform is the chef's white jacket and apron (no red trim, no frills). |
| `elder` | Extra generic adult: older man, full grey-brown hair, grey stubble beard, work vest | `Adults/Male_Adult_05` | None (original colours). |

## Previews (1080×1920, ACES, warm window light, crisp shadow map)
`previews/<id>_threequarter.png` (seated at the desk or standing beside it, three-quarter view) and `previews/<id>_face.png`
(face close-up, soft key from the window side, background out of focus with BokehPass). `previews/_contact_sheet.jpg` has all 12.
The room (window with mullions, panelled door, desk, leather chair, papers) is simple procedural set dressing. It isn't part of the cast.

## How close each one gets (honest verdict)
- **banker: closest.** The face, the brown combed hair, the full brown beard and the navy shirt read as the reference man. Limits: the
  hair is a textured shell (no strands), so the silhouette is a smooth "helmet" in a close-up. The face is about 3k triangles, so
  the jaw and ear outline are slightly faceted at full-frame close-up. The skin is softer and paler than the reference's
  Unreal/MetaHuman skin (no subsurface scattering in three.js; we fake it with a red-shifted wrap diffuse).
- **secretary: good.** The face and tied-back auburn hair work, and the dress colour is right. Limits: her dress is a modern long-sleeved knit
  maxi dress with a wide belt, not a 1960s short-sleeved dress. A thin seam shows where the swapped head's neck meets the body at the neckline.
- **waitress: fair.** The auburn bob and white cap read like the close-up reference, and the face is soft and game-like (the right quality bar).
  Limits: the outfit is a chef's double-breasted jacket with a long apron, not a 1950s diner dress with red trim and frills.
- **diner_regular: fair.** He is balding with a grey beard, check shirt and jeans. Limits: the beard is short stubble, not long, and there is no
  long hair at the back. The grey side hair is patchy at full-frame close-up.
- **student: fair.** The grey knit sweater and dark hair are right. Limits: his hair cards are the weakest asset. Light card
  edges show at the crown in a top-down close-up, and he has no forehead fringe. It is fine at medium distance.
- **elder: fair** as a generic extra. The original model is unchanged.

Common limits: about 7–9k triangles per person. That is 2010-era game quality, below the references' Unreal look but in line with
"not overly complex". There is no cloth simulation. Hands are posed by bone rotation and simple finger curls, so fingers can look stiff.

## Files
`models/<id>/`: the Rocketbox `*_facial.fbx` files (skinned to the 3ds Max Biped skeleton, 81 bones, with **175 facial
blendshapes**: ARKit-style `AK_*` such as `AK_44_MouthSmileLeft` and `AK_09_EyeBlinkLeft`, visemes `AA_VI_*` and FACS `AU_*`), our edited
textures, the unedited originals we recoloured (so new colourways can be made), `LICENSE.txt` (MIT) and `SOURCE.md` (exact source folders and commit).
`models/_beard_sources/`: the beard donor texture used by `texedit.py`.
`rig/`: `human.js` (loader, materials, posing helpers), `cast.js` (the six configs), `render.html` (the preview room), `run.js`
(Playwright runner), `texedit.py` (every texture edit, reproducible).

| id | triangles drawn | textures |
|---|---|---|
| banker | ≈ 7,100 (body 4.0k + head 3.1k) | 2048² JPG colour and normal for body and head, 1024² JPG specular |
| student | ≈ 7,300 (incl. ≈ 700 hair cards) | same + 2048² PNG RGBA hair-card atlas |
| secretary | ≈ 9,000 | same + hair-card PNG |
| diner_regular | ≈ 7,000 | as banker |
| waitress | ≈ 7,500 | as banker (hair is part of the head texture) |
| elder | ≈ 7,800 | as student |

Each folder is 5–15 MB. Everything is in centimetres in the FBX. `loadHuman` scales it to metres (0.01).

## Render cost (this container: headless Chromium, SwiftShader software GL, 4 cores)
Load and set up one person: **2.5–4 s** (FBX parse + texture decode). One 1080×1920 frame of the room with one person, a 4096² shadow
map, MSAA ×4, ACES, grade, plus the DOF pass on close-ups: **≈ 2–4 s**. Without DOF and with a 2048² shadow it is about half that. In a Remotion
film add the usual per-frame cost of the rest of the scene.

## Using a person in three.js / @react-three/fiber (r169)
```js
import { loadHuman, aimBone, rotateWorld, ik2, curlFingers, wpos, texturesReady } from './human.js';
import { makeCast } from './cast.js';
const CAST = makeCast('/people/models/');           // where models/ is served from (Remotion: staticFile('people/models/'))
const man = await loadHuman(CAST.banker);           // THREE.Group, metres, facing +z, feet at y≈0
await texturesReady();                              // before the first frame you render
scene.add(man);                                     // R3F: <primitive object={man} />
const b = man.userData.bones;                       // b.Head, b.Neck, b.Spine1, b.L_UpperArm, b.R_Forearm, b.L_Hand, b.L_Thigh …
rotateWorld(b.Head, new THREE.Vector3(1,0,0), 12);  // look down 12°
ik2(b.R_UpperArm, b.R_Forearm, b.R_Hand, target, pole); // put a hand on a point (world space)
const face = man.userData.headMesh;                 // facial morphs: face.morphTargetInfluences[face.morphTargetDictionary['blendShape1.AK_09_EyeBlinkLeft']] = 1
```
- Materials are built by `human.js`: skin (MeshPhysical + wrap diffuse + roughness from the Rocketbox specular map), cloth
  (sheen, skin-aware for the hands and neck that live in the body texture), and hair cards (an alpha-tested core plus a blended edge pass).
  Use `renderer.toneMapping = ACESFilmicToneMapping` and shadow-casting lights. The skin needs a real key light to look right.
- Poses: `render.html` has `seatedRead`, `seatedDraw`, `seatedRest`, `standingOffer` and `standingCarry` as worked examples. They are
  world-space aims and two-bone IK on the shared Biped skeleton, so they work on every member of the cast. ★ In R3F, re-pose inside
  the frame's render, not in a memo, so a sequential render sees the change (the V41 "frozen matrix" lesson).
- **New people:** every Rocketbox adult shares one skeleton and one head UV layout, so `headFrom` can put any head on any body of the
  same sex, and `texedit.py` can recolour clothes or move beards between heads. The other 100+ Rocketbox avatars are at
  https://github.com/microsoft/Microsoft-Rocketbox (clone with `GIT_LFS_SKIP_SMUDGE=1 --filter=blob:none --no-checkout`, then
  `git checkout HEAD -- Assets/Avatars/<group>/<name>`. Each avatar is about 95 MB of TGA, so convert to JPG and delete the TGAs).

## Re-rendering the previews
```bash
cd Bankers/Resources/people
ln -s "../../../Videos/Video 45 — First Trillionaire/node_modules/three" rig/three   # any project with three@0.169
node rig/run.js . "rig/render.html?m=banker&shot=wide&w=1080&h=1920" previews/banker_threequarter.png 1080 1920
node rig/run.js . "rig/render.html?m=banker&shot=face&w=1080&h=1920" previews/banker_face.png 1080 1920
rm rig/three
```
`texedit.py` was run against the full Rocketbox texture folders (`tex/<Avatar>/…`), and its outputs are already in `models/`. To redo an edit,
point it at a folder laid out like that.

## Licence
MIT, Copyright (c) 2020 Microsoft (`models/LICENSE-Rocketbox-MIT.txt`, copied into each model folder). The licence allows commercial
use, modification and distribution, and asks only that the notice is kept with copies of the files. Nothing has to go on screen. Our
edits are ours and carry the same licence. Source: https://github.com/microsoft/Microsoft-Rocketbox, commit 0943055db6ec.
