// Rocketbox human helper for three.js r169 (works in plain three and in @react-three/fiber).
// - loadHuman(cfg): FBX -> scaled (m) skinned character with skin / cloth / hair-card materials
// - pose helpers: aimBone, rotateWorld, ik2, poseSeated, poseStanding
import * as THREE from 'three';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';

const BLANK = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

const texLoader = new THREE.TextureLoader();
const pending = [];
export const texturesReady = () => Promise.all(pending);
function tex(url, srgb, aniso = 8) {
  let res; pending.push(new Promise(r => (res = r)));
  const t = texLoader.load(url, res, undefined, (e) => { console.log('TEX FAIL ' + url); res(); });
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.flipY = true;
  t.anisotropy = aniso;
  return t;
}

// Skin: wrapped, red-shifted diffuse (cheap subsurface look) + roughness driven by the Rocketbox specular map.
export function makeSkinMaterial({ map, normalMap, specMap, wrap = [0.42, 0.2, 0.12], roughHi = 0.62, roughLo = 0.38, normalScale = 0.9, specular = 0.55, sheen = 0 }) {
  const m = new THREE.MeshPhysicalMaterial({
    map, normalMap, roughness: 0.5, metalness: 0,
    specularIntensity: specular, specularColor: new THREE.Color(1, 1, 1),
    sheen, sheenColor: new THREE.Color(0.9, 0.6, 0.5), sheenRoughness: 0.6,
  });
  m.normalScale.set(normalScale, normalScale);
  m.userData.skinWrap = new THREE.Vector3(...wrap);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uSpecMap = { value: specMap || null };
    sh.uniforms.uWrap = { value: m.userData.skinWrap };
    sh.uniforms.uRough = { value: new THREE.Vector2(roughHi, roughLo) };
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D uSpecMap;\nuniform vec3 uWrap;\nuniform vec2 uRough;')
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        ${specMap ? 'float specS = texture2D(uSpecMap, vMapUv).g; roughnessFactor = mix(uRough.x, uRough.y, specS);' : ''}`)
      .replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace(
        'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );',
        `{ float nlw = dot( geometryNormal, directLight.direction );
           vec3 wrapNL = clamp( ( vec3( nlw ) + uWrap ) / ( 1.0 + uWrap ), 0.0, 1.0 );
           wrapNL *= mix( vec3(1.0), vec3(1.0, 0.86, 0.80), clamp(1.0 - nlw*2.0, 0.0, 1.0) );
           reflectedLight.directDiffuse += wrapNL * directLight.color * BRDF_Lambert( material.diffuseColor ); }`));
  };
  m.customProgramCacheKey = () => 'skin' + (specMap ? 1 : 0);
  return m;
}

export function makeClothMaterial({ map, normalMap, specMap, roughness = 0.85, sheen = 0.6, sheenColor = 0xffffff, normalScale = 1.0, wrap = [0.42, 0.2, 0.12] }) {
  // Rocketbox packs hands/neck skin into the body texture, so the cloth material also gets the skin wrap where
  // the texel is skin-coloured (simple hue test) — cloth stays plain Lambert + sheen.
  const m = new THREE.MeshPhysicalMaterial({ map, normalMap, roughness, metalness: 0, sheen, sheenColor: new THREE.Color(sheenColor), sheenRoughness: 0.8, specularIntensity: 0.35 });
  m.normalScale.set(normalScale, normalScale);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uSpecMap = { value: specMap || null };
    sh.uniforms.uWrap = { value: new THREE.Vector3(...wrap) };
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D uSpecMap;\nuniform vec3 uWrap;\nfloat gSkin = 0.0;')
      .replace('#include <map_fragment>', `#include <map_fragment>
        { vec3 c = diffuseColor.rgb; float mx = max(c.r, max(c.g, c.b)); float mn = min(c.r, min(c.g, c.b));
          float sat = (mx - mn) / (mx + 1e-4);
          gSkin = smoothstep(0.08, 0.2, c.r - c.b) * smoothstep(0.25, 0.35, sat) * step(c.g, c.r) * smoothstep(0.05, 0.12, mx); }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        ${specMap ? 'float specS = texture2D(uSpecMap, vMapUv).g; roughnessFactor = mix(roughnessFactor, mix(0.62, 0.4, specS), gSkin);' : 'roughnessFactor = mix(roughnessFactor, 0.55, gSkin);'}`)
      .replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace(
        'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );',
        `{ float nlw = dot( geometryNormal, directLight.direction );
           vec3 wr = uWrap * gSkin;
           vec3 wrapNL = clamp( ( vec3( nlw ) + wr ) / ( 1.0 + wr ), 0.0, 1.0 );
           reflectedLight.directDiffuse += wrapNL * directLight.color * BRDF_Lambert( material.diffuseColor ); }`));
  };
  m.customProgramCacheKey = () => 'cloth' + (specMap ? 1 : 0);
  return m;
}

export function makeHairMaterials({ map, tint = [1, 1, 1], roughness = 0.7 }) {
  // Two passes over the same hair cards: an alpha-tested opaque core (writes depth, casts shadow)
  // and a blended pass for the soft wispy edges.
  const core = new THREE.MeshPhysicalMaterial({ map, alphaTest: 0.55, side: THREE.DoubleSide, roughness: 0.7, metalness: 0, color: new THREE.Color(...tint), sheen: 0.25, sheenColor: new THREE.Color(...tint).multiplyScalar(0.5), sheenRoughness: 0.5, specularIntensity: 0.25 });
  const edge = new THREE.MeshPhysicalMaterial({ map, transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness, metalness: 0, color: new THREE.Color(...tint), specularIntensity: 0.25, alphaTest: 0.18 });
  edge.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <alphatest_fragment>', 'if ( diffuseColor.a >= 0.55 ) discard;\n#include <alphatest_fragment>');
  };
  edge.customProgramCacheKey = () => 'hairEdge';
  return [core, edge];
}

// cfg: { base, fbx, head:{map,normal,spec}, body:{map,normal,spec}, hair:'..png'|null, hairTint, skin:{}, cloth:{},
//        headFrom?: { base, fbx, head:{...}, hair?, hairTint? } }  -> headFrom swaps in another Rocketbox head
//        (all Rocketbox adults share one Biped skeleton, so the head mesh is re-bound to the body's bones).
function dress(o, headMat, bodyMat, hairMats, keep) {
  o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false;
  const old = Array.isArray(o.material) ? o.material : [o.material];
  const kind = old.map(m => /head/i.test(m.name) ? 'head' : /opacity|hair/i.test(m.name) ? 'hair' : 'body');
  const mats = kind.map(k => k === 'head' ? headMat : k === 'hair' ? (hairMats ? hairMats[0] : headMat) : bodyMat);
  const g = o.geometry;
  const wanted = (k) => keep === 'all' || (keep === 'body' ? k === 'body' : k !== 'body');
  g.groups = g.groups.filter(gr => wanted(kind[gr.materialIndex]));
  if (hairMats && kind.includes('hair') && wanted('hair')) {
    mats.push(hairMats[1]);
    const hi = kind.indexOf('hair');
    g.groups.filter(gr => gr.materialIndex === hi).forEach(gr => g.addGroup(gr.start, gr.count, mats.length - 1));
  }
  o.material = mats;
}
async function loadFbx(base, file) {
  const mgr = new THREE.LoadingManager();
  mgr.setURLModifier(u => (/\.(tga|png|jpg)$/i.test(u) && !u.startsWith(base) && !u.startsWith('blob:') && !u.startsWith('data:')) ? BLANK : u);
  return new FBXLoader(mgr).loadAsync(base + file);
}
export async function loadHuman(cfg) {
  const fbx = await loadFbx(cfg.base, cfg.fbx);
  fbx.scale.setScalar(0.01); // Rocketbox is in centimetres
  const B = cfg.base;
  const H = cfg.headFrom || cfg;
  const HB = H.base || B;
  const headMat = makeSkinMaterial({ map: tex(HB + H.head.map, true), normalMap: tex(HB + H.head.normal, false), specMap: H.head.spec ? tex(HB + H.head.spec, false) : null, ...(cfg.skin || {}) });
  const bodyMat = makeClothMaterial({ map: tex(B + cfg.body.map, true), normalMap: tex(B + cfg.body.normal, false), specMap: cfg.body.spec ? tex(B + cfg.body.spec, false) : null, ...(cfg.cloth || {}) });
  const hairMats = H.hair ? makeHairMaterials({ map: tex(HB + H.hair, true), tint: H.hairTint || [1, 1, 1] }) : null;
  let mesh = null;
  fbx.traverse(o => { if (o.isMesh) { mesh = o; dress(o, headMat, bodyMat, hairMats, cfg.headFrom ? 'body' : 'all'); } });
  if (cfg.headFrom) bodyMat.side = THREE.DoubleSide; // the swapped neck can leave a small gap: show the collar's inside, not a hole
  const bones = {}, byName = {};
  fbx.traverse(o => { if (o.isBone) { bones[o.name.replace(/^.*Bip01_?/, '') || 'Root'] = o; byName[o.name] = o; } });
  let headMesh = mesh;
  if (cfg.headFrom) {
    const hf = await loadFbx(HB, H.fbx);
    hf.traverse(o => { if (o.isMesh) headMesh = o; });
    dress(headMesh, headMat, bodyMat, hairMats, 'head');
    hf.updateMatrixWorld(true);
    const sk = headMesh.skeleton;
    const mapped = sk.bones.map(bn => byName[bn.name] || bn);
    const skel = new THREE.Skeleton(mapped, sk.boneInverses.map(m => m.clone()));
    headMesh.parent.remove(headMesh);
    fbx.add(headMesh);
    headMesh.bind(skel, headMesh.bindMatrix.clone());
  }
  fbx.userData.mesh = mesh;       // body mesh
  fbx.userData.headMesh = headMesh; // carries the facial morph targets
  fbx.userData.bones = bones;
  return fbx;
}

// ---------- posing ----------
const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
export const wpos = (o) => o.getWorldPosition(new THREE.Vector3());

export function setWorldQuat(bone, wq) {
  bone.parent.getWorldQuaternion(_q2);
  bone.quaternion.copy(_q2.invert().multiply(wq));
  bone.updateWorldMatrix(false, true);
}
// rotate bone so that the direction bone->child points along dir (world space)
export function aimBone(bone, child, dir) {
  bone.updateWorldMatrix(true, true);
  const cur = wpos(child).sub(wpos(bone)).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(cur, dir.clone().normalize());
  const wq = bone.getWorldQuaternion(new THREE.Quaternion());
  setWorldQuat(bone, q.multiply(wq));
}
export function rotateWorld(bone, axis, deg) {
  bone.updateWorldMatrix(true, true);
  const q = new THREE.Quaternion().setFromAxisAngle(axis.clone().normalize(), THREE.MathUtils.degToRad(deg));
  const wq = bone.getWorldQuaternion(new THREE.Quaternion());
  setWorldQuat(bone, q.multiply(wq));
}
// two-bone IK: upper->lower->end reaches target, elbow/knee bends toward pole (world points)
export function ik2(upper, lower, end, target, pole) {
  upper.updateWorldMatrix(true, true);
  const A = wpos(upper), Bp = wpos(lower), C = wpos(end);
  const l1 = A.distanceTo(Bp), l2 = Bp.distanceTo(C);
  let d = Math.min(A.distanceTo(target), (l1 + l2) * 0.999);
  const dir = target.clone().sub(A).normalize();
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const pd = pole.clone().sub(A); pd.sub(dir.clone().multiplyScalar(pd.dot(dir))).normalize();
  const E = A.clone().add(dir.clone().multiplyScalar(a)).add(pd.multiplyScalar(h));
  aimBone(upper, lower, E.clone().sub(A));
  const T = A.clone().add(dir.clone().multiplyScalar(d));
  aimBone(lower, end, T.sub(wpos(lower)));
}
// curl fingers: rotate each finger segment about the hand's side axis
export function curlFingers(bones, side, amounts = [0.25, 0.35, 0.4, 0.45, 0.5], thumb = 0.15) {
  const hand = bones[`${side}_Hand`];
  hand.updateWorldMatrix(true, true);
  const f1 = wpos(bones[`${side}_Finger1`]), f4 = wpos(bones[`${side}_Finger4`]);
  const across = f4.clone().sub(f1).normalize(); // index -> pinky
  const fwd = wpos(bones[`${side}_Finger2`]).sub(wpos(hand)).normalize();
  const palmN = new THREE.Vector3().crossVectors(fwd, across).normalize();
  const axis = new THREE.Vector3().crossVectors(palmN, fwd).normalize();
  const sgn = side === 'L' ? 1 : -1;
  for (let f = 1; f <= 4; f++) {
    for (const seg of ['', '1', '2']) {
      const b = bones[`${side}_Finger${f}${seg}`];
      if (b) rotateWorld(b, axis, -sgn * THREE.MathUtils.radToDeg(amounts[f]) * (seg === '' ? 0.6 : 1));
    }
  }
  return { palmN, fwd, axis };
}

export function placeOnFloor(fbx) {
  fbx.updateMatrixWorld(true);
  const b = fbx.userData.bones;
  const y = Math.min(wpos(b.L_Toe0).y, wpos(b.R_Toe0).y, wpos(b.L_Foot).y - 0.07, wpos(b.R_Foot).y - 0.07);
  fbx.position.y -= y - 0.01;
  fbx.updateMatrixWorld(true);
}
