// @ts-nocheck
// ★ V47 rev 2 builder H — copy of heq_pbr.ts (+ ambientCG-style file names, + `grid`: stone/paving joints drawn in the shader).
// (was: copy of n46_tex.ts (CC0 PBR loader; public/tex/SOURCES_Heq.md).
//   texFile(name, kind) loads one map ONCE per tab (module cache) and holds the frame (delayRender) until it is in.
//   pbr(name, o) → a MeshStandardMaterial with colour + normal + roughness maps.
//     o.tile  metres covered by one texture tile — for geometry whose uv is in METRES (Kit.build with uvScale 1, or world mapping)
//     o.world true: the maps are projected in WORLD space in the shader (top faces xz, sides zy / xy), so any mesh (a plane, a box, a kerb)
//             gets the real scale without caring about its own uv
//     o.tint  multiplies the colour map; o.rough multiplies the roughness map; o.nScale the normal strength; o.wet 0..1 darkens and
//             glosses the surface (rain: water fills the pores, the low points go mirror-like — driven by the roughness map itself)
import * as THREE from "three";
import { staticFile, delayRender, continueRender } from "remotion";
import { useThree } from "@react-three/fiber";

// ★ the world draws ON DEMAND (ThreeCanvas invalidates once per frame): a map that arrives after that draw must ask for one more draw,
//   and the frame is released only two animation frames after it — else the still shows the surface without its maps (integrator,
//   from builder W's w46_pbr.ts). Every N set calls useH2Invalidate() once.
let INV = null;
export const useH2Invalidate = () => { const { invalidate } = useThree(); INV = invalidate; };
const done = (h) => { try { INV && INV(); } catch (e) {} requestAnimationFrame(() => requestAnimationFrame(() => { try { INV && INV(); } catch (e) {} requestAnimationFrame(() => continueRender(h)); })); };
const files = new Map();
// folders whose maps are named diff/nor/rough.jpg (ambientCG-style copies in public/tex)
const A1 = { diff: "diff.jpg", nor_gl: "nor.jpg", rough: "rough.jpg" }, A2 = { diff: "color.jpg", nor_gl: "normal.jpg", rough: "rough.jpg" };
const ALT = { marble014: A1, marble016: A1, marble020: A1, marble023: A1, concrete_slab_wall: A2 };
export const texFile = (name, kind) => {
  const key = name + "_" + kind;
  if (files.has(key)) return files.get(key);
  const h = delayRender("tex " + key, { timeoutInMilliseconds: 120000 });
  const alt = ALT[name];
  const file = alt ? alt[kind] : `${name}_${kind}_1k.jpg`;
  const t = new THREE.TextureLoader().load(staticFile(`tex/${name}/${file}`), () => done(h), undefined, (e) => { console.error("tex fail " + key); done(h); });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  t.colorSpace = kind === "diff" ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  files.set(key, t);
  return t;
};

const mats = new Map();
export const pbr = (name, o: any = {}) => {
  const { tile = 1, world = false, tint = "#FFFFFF", rough = 1, nScale = 1, wet = 0, metal = 0, env = 1, rot = 0, extra = {}, key = "", grid = null } = o;
  const k = [name, tile, world, tint, rough, nScale, wet, metal, env, rot, key, grid ? grid.join(',') : ''].join("|");
  if (mats.has(k)) return mats.get(k);
  const m = new THREE.MeshStandardMaterial({
    map: texFile(name, "diff"), normalMap: texFile(name, "nor_gl"), roughnessMap: texFile(name, "rough"),
    color: tint, roughness: rough, metalness: metal, normalScale: new THREE.Vector2(nScale, nScale), envMapIntensity: env, ...extra,
  });
  const T = (1 / tile).toFixed(5), C = Math.cos(rot).toFixed(5), S = Math.sin(rot).toFixed(5);
  m.onBeforeCompile = (s) => {
    if (world) {
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP; varying vec3 vWN;")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP; varying vec3 vWN;");
    }
    // the uv every map reads: the mesh's own uv scaled to metres, or the world projection
    const uvExpr = world
      ? `vec3 an_ = abs(vWN); vec2 q_ = (an_.y > 0.6 ? vWP.xz : (an_.x > an_.z ? vWP.zy : vWP.xy)) * ${T}; vec2 nuv = vec2(${C} * q_.x - ${S} * q_.y, ${S} * q_.x + ${C} * q_.y);`
      : `vec2 q_ = vMapUv * ${T}; vec2 nuv = vec2(${C} * q_.x - ${S} * q_.y, ${S} * q_.x + ${C} * q_.y);`;
    s.fragmentShader = s.fragmentShader
      .replace("#include <map_fragment>", uvExpr + "\n" + THREE.ShaderChunk.map_fragment.replace(/vMapUv/g, "nuv") + (grid && world ? `
      { vec2 gq = (an_.y > 0.6 ? vWP.xz : (an_.x > an_.z ? vWP.zy : vWP.xy)) + vec2(${(grid[4] ?? 0).toFixed(3)}, ${(grid[5] ?? 0).toFixed(3)});
        vec2 gs = vec2(${grid[0].toFixed(3)}, ${grid[1].toFixed(3)});
        float row = floor(gq.y / gs.y); gq.x += mod(row, 2.0) * gs.x * ${(grid[6] ?? 0).toFixed(3)};
        vec2 gd = abs(fract(gq / gs + 0.5) - 0.5) * gs;   // metres to the nearest joint
        float jw = ${grid[2].toFixed(4)};
        float j = 1.0 - smoothstep(jw * 0.5, jw * 0.5 + fwidth(gq.x) * 1.2 + 0.0005, min(gd.x, gd.y));
        float lip = 1.0 - smoothstep(jw * 0.5, jw * 1.6, min(gd.x, gd.y));
        diffuseColor.rgb *= mix(1.0, ${(1 - grid[3]).toFixed(3)}, j) * mix(1.0, 0.94, lip * (1.0 - j)); }` : ""))
      .replace("#include <roughnessmap_fragment>", THREE.ShaderChunk.roughnessmap_fragment.replace(/vRoughnessMapUv/g, "nuv") +
        (wet > 0 ? `\n{ roughnessFactor = mix(roughnessFactor, mix(0.05, 0.32, smoothstep(0.3, 0.9, texelRoughness.g)), ${wet.toFixed(3)}); diffuseColor.rgb *= mix(1.0, 0.6, ${wet.toFixed(3)}); }` : ""))
      .replace("#include <normal_fragment_maps>", THREE.ShaderChunk.normal_fragment_maps.replace(/vNormalMapUv/g, "nuv"));
  };
  m.customProgramCacheKey = () => "h2pbr" + (world ? "w" : "u") + k;
  mats.set(k, m);
  return m;
};
