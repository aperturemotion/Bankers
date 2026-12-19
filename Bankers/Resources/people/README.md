# Bankers cast: reusable generic people (2026-12-19)

**Status: APPROVED (Timur, 2026-12-19: "those humans are okay. Just keep those models").** Use the six as they are.
**Every hand of every person on screen goes through the hand rules below (CLAUDE.md 2026-12-19 item 9).** No person is put in a film
until `rig/handcheck.js` PASSes on every frame they are on screen and the hand close-up sheet has been looked at by eye.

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
`previews/_hands_sheet.jpg` has every cast member's hands (2× crops, a thumb-side view and a back-of-hand view per hand), labelled with
the pose names and the handcheck verdict. `previews/_handcheck.json` holds the six full reports.

| id | left hand | right hand | prop |
|---|---|---|---|
| banker | pinchSheet | pinchSheet | an A4 letter held by its side edges in a lumbrical grip: palms facing each other, knuckles bent ~78°, index + middle straight and flat on the back face 4 cm in, the thumb flat on the front face opposite them (the edge in the thumb web), ring + little loosely curled behind; wrists ~20° extended; the sheet tilted ~11° toward the face (parented to the L hand) |
| student | restDesk (on the paper) | pencilTripod | a pencil, tip on the paper, the hand's heel resting beside it |
| secretary | relaxed, at her side | holdEnvelope | a 0.6 mm paper envelope (flap line and side seams printed on its back) pinched at its end, held out |
| diner_regular | restDesk | cupGrip | a water glass on the desk, wrapped from the side |
| waitress | relaxed, at her side | plateCarry | a plate of pancakes on the palm and fingers, thumb over the rim |
| elder | restDesk | restDesk | — |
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
"not overly complex". There is no cloth simulation. Hands are posed joint by joint from the pose library (below) and solved onto their props.

## Files
`models/<id>/`: the Rocketbox `*_facial.fbx` files (skinned to the 3ds Max Biped skeleton, 81 bones, with **175 facial
blendshapes**: ARKit-style `AK_*` such as `AK_44_MouthSmileLeft` and `AK_09_EyeBlinkLeft`, visemes `AA_VI_*` and FACS `AU_*`), our edited
textures, the unedited originals we recoloured (so new colourways can be made), `LICENSE.txt` (MIT) and `SOURCE.md` (exact source folders and commit).
`models/_beard_sources/`: the beard donor texture used by `texedit.py`.
`rig/`: `human.js` (loader, materials, posing helpers), `hands.js` (the hand-pose library, arm solver and grip solvers),
`handcheck.js` (the hand sweep), `cast.js` (the six configs), `render.html` (the preview room, every grip as a worked example, the
hand close-ups), `run.js` (Playwright runner), `texedit.py` (every texture edit, reproducible).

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
import { loadHuman, aimBone, rotateWorld, ik2, wpos, texturesReady } from './human.js';
import { makeCast } from './cast.js';
const CAST = makeCast('/people/models/');           // where models/ is served from (Remotion: staticFile('people/models/'))
const man = await loadHuman(CAST.banker);           // THREE.Group, metres, facing +z, feet at y≈0
await texturesReady();                              // before the first frame you render
scene.add(man);                                     // R3F: <primitive object={man} />
const b = man.userData.bones;                       // b.Head, b.Neck, b.Spine1, b.L_UpperArm, b.R_Forearm, b.L_Hand, b.L_Thigh …
rotateWorld(b.Head, new THREE.Vector3(1,0,0), 12);  // look down 12°
// arms and hands: use hands.js (below), not ik2 — ik2 does not respect the wrist/forearm limits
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

## ★ Hands: `rig/hands.js` (the pose library) and `rig/handcheck.js` (the sweep)
The first previews had hands that read as wrong: palms up at nothing, flat splayed fingers, a plate on the fingertips, an envelope not
gripped. The old approved previews, measured afterwards, FAILED every model (banker 56 violations, student 37, secretary 47,
diner_regular 49, waitress 52, elder 48: mostly fingers bent backwards by up to 44°, a 65° wrist twist on the student). The rig now
poses hands only through this library, and refuses a frame on any violation.

**Conventions (measured on the Rocketbox Biped bind pose, the same for the whole cast).** Each finger and thumb bone has local +X along
the bone. Every digit joint on both hands flexes about local +Z, the pad side is +Y, and spread is about local Y. Angles are anatomical
and measured from the geometry: MCP against the hand's ray (wrist → middle knuckle), PIP/DIP against their parent bone, spread
positive = away from the middle finger. The bind pose is already slightly curled (index MCP ≈ 13°, pinky ≈ 32°).

**Poses** (`POSES`, each a table of `[MCP, PIP, DIP, spread]` per finger plus thumb `abd/ang/roll/mcp/ip`): `relaxed`, `restDesk`,
`restThigh`, `pinchSheet`, `holdEnvelope`, `plateCarry`, `pencilTripod`, `cupGrip`, `point`, `phoneHold`. A pose may carry `grip`
(the digits that must touch), `seg` ('tip' or 'any') and `progressive` (relaxed curl order is checked).

```js
import { initHands, POSES, blend, applyHandPose, solveArm, handQuat, socket, closeOnto, fitThumb, shapeOf, unionShape,
         attachToHand, palmTop, digitDistance } from './people/rig/hands.js';
import { checkHands, checkSequence } from './people/rig/handcheck.js';
const H = initHands(man);                                    // once per person, in the bind pose
applyHandPose(H, 'R', 'cupGrip');                            // or blend('relaxed', 'cupGrip', t) for motion between poses
solveArm(H, 'R', wristTarget, handQuat(H, 'R', ray, palmar), pole); // 2-bone arm, elbow one way, twist in the forearm, wrist clamped
const GL = shapeOf(glassMesh, { name: 'glass' });            // analytic shape (box / frustum / sphere; unionShape for several)
closeOnto(H, 'R', GL, ['index', 'middle', 'ring', 'pinky'], { seg: 'any', gapMM: 1.0, wrap: true }); // curl until 0–4 mm, never into it
fitThumb(H, 'R', GL, { abd: [20, 75], ang: [0, 60], avoid: [DESK] }); // search the thumb's CMC for a clear, touching position
attachToHand(H, 'R', glassMesh);                             // a held object is parented to the hand bone, so it never slides
const rep = checkHands(man, { label: 'shot 12 f 340', held: [{ shape: GL, side: 'R' }],
                              support: [{ shape: DESK, side: 'L', tips: 2 }], colliders: [DESK, chairParts…] });
if (rep.verdict !== 'PASS') throw new Error(rep.violations.join('\n'));
```
- `socket(H, s, 'pinch'|'tripod'|'web'|'palm'|'tips')` gives the point of the hand that should sit on the prop; place the hand by that
  socket (see `placeHand` / `restOn` in `render.html`), never by the wrist.
- **A sheet held by its edge** (`seatedRead`): use the lumbrical frame. For fingers that must lie along direction d on the back
  face with their pads toward the sheet normal n after a knuckle bend φ: ray = d·cos φ − n·sin φ, palmar = d·sin φ + n·cos φ, the
  pose's index/middle MCP = φ (~78°). Place the hand by the index/middle pads, then solve the thumb onto the front face opposite the
  index's distal pad (`thumbOnFront` in `render.html`). A palm facing the sheet with the fingers curled onto it reads as claws.
- `render.html` has a worked example of every grip: `seatedRead` (pinch a sheet), `seatedDraw` (pencil tripod + a hand resting on paper),
  `seatedRest` (cup grip + rest), `seatedRestBoth`, `standingOffer` (envelope + relaxed arm), `standingCarry` (plate carry).

**What `checkHands` refuses** (CLAUDE.md item 9; limits in `LIMITS`): a hand with no named pose; finger MCP outside 0…90, PIP 0…105,
DIP 0…75 or off 0.55–0.85 × PIP, any joint bent back past −5°, spread past ±15° (index/pinky ±20°), a sideways bend at PIP/DIP, a
relaxed hand whose curl is not progressive (±10°); thumb CMC/MCP/IP out of range, its pad not facing the index side, or < 6 mm from the
palm; wrist flexion outside −70…+70, deviation −20…+30, twist in the wrist, forearm twist > 90°, an elbow over 150° or bending sideways;
fingers passing into each other; any bone of the hand with its flesh on both faces of a thin object (paper, an envelope: a box under 3 mm) inside its outline, i.e. the hand through the paper (a 5 mm band at the edge is exempt, where a held edge sits in the thumb web; a digit wrapping round the edge is fine); a gripping digit more than 4 mm from its object; a supporting hand more than 4 mm above its surface
(or fewer than `tips` fingertips on it); hand vertices more than 2 mm inside the held object, a support, any collider, the body (a
binned-capsule model of each body segment, cloth included) or the other hand. It returns `{verdict, violations[], angles, contacts,
penetration}`, every violation in words.
`checkSequence(frames, { jump: 8 })` takes `measureHand` results per frame and refuses any finger/thumb joint that changes more than
8° in one frame (a pop or jitter). `render.html` demonstrates it: relaxed → final over 12 frames passes; the same move in 2 frames is refused.

**In a film (the rule):** every frame a person is on screen goes through `checkHands` (with that frame's props as `held`/`support`/
`colliders`), the whole shot through `checkSequence`, and any violation refuses the build. Then render the hand close-ups at every
pose's settled frame and every 10 frames through hand motion (`shots=hands` below: each hand cropped from a 2× render, plus a
thumb-side and a back-of-hand view) and look at them next to a real photo of the grip. A hand that passes but reads wrong is fixed
or framed out. Builders return the handcheck JSON and the hand sheet with their stills.

## Re-rendering the previews
```bash
cd Bankers/Resources/people/rig
ln -s "../../../Videos/Video 45 — First Trillionaire/node_modules/three" three   # any project with three@0.169
# shots = any of wide,face,hands; out = absolute path prefix; the page saves <out>_threequarter.png, <out>_face.png,
# <out>_hand_<L|R>_{crop,radial,dorsal}.png and <out>_handcheck.json, and prints "HANDCHECK <id> PASS|FAIL"
node run.js .. "rig/render.html?m=banker&w=1080&h=1920&shots=wide,face,hands&out=$PWD/../previews/banker" - 1080 1920 300
rm three
```
One Chrome at a time (`run.js` serves on a free port). About 15–25 s a model at 1080×1920 with all three shots.
`texedit.py` was run against the full Rocketbox texture folders (`tex/<Avatar>/…`), and its outputs are already in `models/`. To redo an edit,
point it at a folder laid out like that.

## Licence
MIT, Copyright (c) 2020 Microsoft (`models/LICENSE-Rocketbox-MIT.txt`, copied into each model folder). The licence allows commercial
use, modification and distribution, and asks only that the notice is kept with copies of the files. Nothing has to go on screen. Our
edits are ours and carry the same licence. Source: https://github.com/microsoft/Microsoft-Rocketbox, commit 0943055db6ec.
