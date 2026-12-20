// ★ V45 v5 builder D — REAL HAIR FOR THE MAN FROM BEHIND (REBUILD48: "The person hair, it looks weird. Make it more textured, more
//   realistic … a real hair material (strand-textured cards or a textured cap with normal map and anisotropic sheen), not a smooth shell").
//   The Rocketbox banker's short hair is painted on the scalp. Over every scalp triangle whose texel is hair (dark brown, the hair band of
//   the head map — never the face or the beard) we lay SHELLS: 18 copies of the scalp pushed out along the normal (0.6 → 11 mm), each a
//   SkinnedMesh on the head's own skeleton (so they follow every pose), alpha-tested against a strand map (thin streaks running down the
//   head, random lengths), coloured from the head map, darker at the roots, with a soft sheen and a fine strand normal map — the classic
//   fur/short-hair shell technique: at the framing used (the back of the head, 0.5–1.2 m) it reads as real strands with depth.
//   Plain JS (three) — called from d46_manpose.js loadMan46 once the textures are in.
import * as THREE from 'three';

const N = 18, H0 = 0.06, H1 = 1.1;            // shells; offsets in the head mesh's own units (cm — the FBX is scaled 0.01)
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// the strand map: R = strand height (0 none … 1 longest), streaks along v with a slight random lean; G = a strand normal tilt
function strandCanvas() {
  const S = 1024, c = document.createElement('canvas'); c.width = S; c.height = S;
  const x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 26000; i++) {
    const px = rnd(i * 1.7) * S, py = rnd(i * 2.3 + 5) * S, len = 10 + rnd(i * 3.9) * 34, lean = (rnd(i * 5.1) - 0.5) * 0.5;
    const hgt = 0.35 + 0.65 * Math.pow(rnd(i * 7.7), 0.7), w = 1 + rnd(i * 9.3) * 1.6;
    const v = Math.round(255 * hgt);
    x.strokeStyle = `rgb(${v},${v},${v})`; x.lineWidth = w; x.lineCap = 'round';
    for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) {
      if (px + dx < -60 || px + dx > S + 60 || py + dy < -60 || py + dy > S + 60) continue;
      x.beginPath(); x.moveTo(px + dx, py + dy); x.quadraticCurveTo(px + dx + lean * len * 0.5, py + dy + len * 0.5, px + dx + lean * len, py + dy + len); x.stroke();
    }
  }
  return c;
}
function strandNormalCanvas(src) {
  // a normal map from the strand heights (strands as little cylinders across u)
  const S = src.width, c = document.createElement('canvas'); c.width = S; c.height = S;
  const a = src.getContext('2d').getImageData(0, 0, S, S).data, o = c.getContext('2d').createImageData(S, S);
  const h = (X, Y) => a[(((Y + S) % S) * S + ((X + S) % S)) * 4] / 255;
  for (let y = 0; y < S; y++) for (let X = 0; X < S; X++) {
    const dx = (h(X + 1, y) - h(X - 1, y)) * 2.2, dy = (h(X, y + 1) - h(X, y - 1)) * 0.6;
    const n = new THREE.Vector3(-dx, -dy, 1).normalize(), k = (y * S + X) * 4;
    o.data[k] = (n.x * 0.5 + 0.5) * 255; o.data[k + 1] = (n.y * 0.5 + 0.5) * 255; o.data[k + 2] = (n.z * 0.5 + 0.5) * 255; o.data[k + 3] = 255;
  }
  c.getContext('2d').putImageData(o, 0, 0);
  return c;
}
let _strand = null;
const strandTex = () => {
  if (_strand) return _strand;
  const c = strandCanvas(), n = strandNormalCanvas(c);
  const a = new THREE.CanvasTexture(c); a.wrapS = a.wrapT = THREE.RepeatWrapping; a.repeat.set(7, 7); a.anisotropy = 8; a.colorSpace = THREE.NoColorSpace;
  const nm = new THREE.CanvasTexture(n); nm.wrapS = nm.wrapT = THREE.RepeatWrapping; nm.repeat.set(7, 7); nm.anisotropy = 8; nm.colorSpace = THREE.NoColorSpace;
  return (_strand = { a, nm });
};

/** is the head-map texel at uv hair? (dark brown, inside the hair band, outside the face and the beard) */
function hairMask(img) {
  const S = 512, c = document.createElement('canvas'); c.width = S; c.height = S;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0, S, S);
  const d = x.getImageData(0, 0, S, S).data;
  return (u, v, flipY) => {
    const px = Math.min(S - 1, Math.max(0, Math.floor(u * S))), py = Math.min(S - 1, Math.max(0, Math.floor((flipY ? 1 - v : v) * S)));
    const fx = px / S, fy = py / S;
    if (fy > 0.47) return false;                                   // below the hair band (neck, beard, eyes atlas)
    if (fx > 0.24 && fx < 0.76 && fy > 0.26) return false;         // the beard / mouth
    const k = (py * S + px) * 4, r = d[k] / 255, g = d[k + 1] / 255, b = d[k + 2] / 255;
    const l = 0.3 * r + 0.59 * g + 0.11 * b;
    return l < 0.36 && r >= b;                                     // dark brown
  };
}

export function addHair46(man) {
  const head = man.userData.headMesh;
  if (!head || !head.isSkinnedMesh) return null;
  const mats = Array.isArray(head.material) ? head.material : [head.material];
  const headMat = mats.find((m) => m && m.map && m.map.image) || mats[0];
  const img = headMat.map && headMat.map.image;
  if (!img) return null;
  const isHair = hairMask(img);
  const g0 = head.geometry, uv = g0.attributes.uv, P = g0.attributes.position, Nn = g0.attributes.normal;
  const idx = g0.index ? g0.index.array : Array.from({ length: P.count }, (_, i) => i);
  // only the triangles drawn with the head material (the head mesh may carry body groups that were filtered out)
  const headIdx = mats.indexOf(headMat);
  const ranges = g0.groups.length ? g0.groups.filter((gr) => gr.materialIndex === headIdx) : [{ start: 0, count: idx.length }];
  const flipY = headMat.map.flipY;
  const tris = [];
  for (const gr of ranges) for (let t = gr.start; t < gr.start + gr.count; t += 3) {
    const a = idx[t], b = idx[t + 1], c = idx[t + 2];
    let n = 0; for (const v of [a, b, c]) if (isHair(uv.getX(v), uv.getY(v), flipY)) n++;
    if (n >= 2) tris.push(a, b, c);
  }
  if (!tris.length) return null;
  // one compact geometry of the scalp (positions, normals, uvs, skin weights), re-indexed
  const used = new Map(), keep = [];
  const remap = tris.map((v) => { if (!used.has(v)) { used.set(v, keep.length); keep.push(v); } return used.get(v); });
  const pick = (attr, k) => { const out = new Float32Array(keep.length * k); keep.forEach((v, i) => { for (let j = 0; j < k; j++) out[i * k + j] = attr.array[v * attr.itemSize + j]; }); return out; };
  const pos0 = pick(P, 3), nor0 = pick(Nn, 3), uv0 = pick(uv, 2);
  const si = g0.attributes.skinIndex, sw = g0.attributes.skinWeight;
  const siA = new (si.array.constructor)(keep.length * 4), swA = new Float32Array(keep.length * 4);
  keep.forEach((v, i) => { for (let j = 0; j < 4; j++) { siA[i * 4 + j] = si.array[v * 4 + j]; swA[i * 4 + j] = sw.array[v * 4 + j]; } });
  // ★ v6 (Timur: "a glowish plastic thing at the bottom of his hair"): the shells ended in a hard 11 mm step along the hairline, whose
  //   lit lip read as a shiny band. Each vertex now knows its distance (along the scalp, cm) from the hair region's edge; near the edge
  //   the shells sink back onto the scalp and thin out (vertex alpha against the per-shell alpha test), so the hair feathers into the
  //   skin over ~3.5 cm instead of stopping in a wall.
  const wkey = (i) => `${Math.round(pos0[i * 3] * 20)},${Math.round(pos0[i * 3 + 1] * 20)},${Math.round(pos0[i * 3 + 2] * 20)}`;
  const weld = new Map(), wid = new Int32Array(keep.length);
  for (let i = 0; i < keep.length; i++) { const k = wkey(i); if (!weld.has(k)) weld.set(k, weld.size); wid[i] = weld.get(k); }
  const ecount = new Map(), adj = Array.from({ length: weld.size }, () => []);
  const wpos = new Float32Array(weld.size * 3); for (let i = 0; i < keep.length; i++) for (let j = 0; j < 3; j++) wpos[wid[i] * 3 + j] = pos0[i * 3 + j];
  for (let t = 0; t < remap.length; t += 3) for (let e = 0; e < 3; e++) {
    const a = wid[remap[t + e]], b = wid[remap[t + (e + 1) % 3]]; if (a === b) continue;
    const k = a < b ? a + '_' + b : b + '_' + a; ecount.set(k, (ecount.get(k) || 0) + 1);
    const L = Math.hypot(wpos[a * 3] - wpos[b * 3], wpos[a * 3 + 1] - wpos[b * 3 + 1], wpos[a * 3 + 2] - wpos[b * 3 + 2]);
    adj[a].push([b, L]); adj[b].push([a, L]);
  }
  const dist = new Float32Array(weld.size).fill(1e9), queue = [];
  for (const [k, n] of ecount) if (n === 1) { const [a, b] = k.split('_').map(Number); dist[a] = 0; dist[b] = 0; }
  for (let i = 0; i < weld.size; i++) if (dist[i] === 0) queue.push(i);
  // a simple label-correcting pass (a few hundred vertices: plenty fast)
  for (let qi = 0; qi < queue.length; qi++) { const a = queue[qi]; for (const [b, L] of adj[a]) if (dist[a] + L < dist[b] - 1e-4) { dist[b] = dist[a] + L; queue.push(b); } }
  const FEATHER = 3.5;
  const edgeW = new Float32Array(keep.length);
  for (let i = 0; i < keep.length; i++) { const x = Math.min(1, dist[wid[i]] / FEATHER); edgeW[i] = x * x * (3 - 2 * x); }
  const col0 = new Float32Array(keep.length * 4);
  for (let i = 0; i < keep.length; i++) { const w = edgeW[i]; col0[i * 4] = col0[i * 4 + 1] = col0[i * 4 + 2] = 0.82 + 0.18 * w; col0[i * 4 + 3] = 0.12 + 0.88 * w; }
  const { a: alpha, nm } = strandTex();
  const group = new THREE.Group(); group.name = 'd46 hair shells';
  const color = headMat.map;
  for (let k = 0; k < N; k++) {
    const t = (k + 1) / N, h = H0 + (H1 - H0) * Math.pow(t, 1.15);
    const pos = new Float32Array(pos0.length);
    for (let i = 0; i < keep.length; i++) for (let j = 0; j < 3; j++) pos[i * 3 + j] = pos0[i * 3 + j] + nor0[i * 3 + j] * h * (0.08 + 0.92 * edgeW[i]);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor0.slice(), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv0.slice(), 2));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(siA.slice(), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(swA.slice(), 4));
    g.setAttribute('color', new THREE.BufferAttribute(col0.slice(), 4));
    g.setIndex(remap);
    const shade = 0.42 + 0.7 * t;                                   // roots darker, tips catch the light
    const m = new THREE.MeshPhysicalMaterial({
      map: color, alphaMap: alpha, alphaTest: 0.08 + 0.86 * t, color: new THREE.Color(shade * 0.95, shade * 0.86, shade * 0.8),
      normalMap: nm, normalScale: new THREE.Vector2(0.9, 0.9), roughness: 0.62, metalness: 0,
      sheen: 0.22, sheenColor: new THREE.Color(0.55, 0.45, 0.36), sheenRoughness: 0.6, specularIntensity: 0.28, side: THREE.FrontSide, vertexColors: true,
    });
    const s = new THREE.SkinnedMesh(g, m);
    s.bind(head.skeleton, head.bindMatrix);
    s.frustumCulled = false; s.castShadow = k < 3; s.receiveShadow = true; s.renderOrder = 1 + k;
    group.add(s);
  }
  head.parent.add(group);
  // keep the shells where the head mesh is (they share its parent transform)
  group.position.copy(head.position); group.quaternion.copy(head.quaternion); group.scale.copy(head.scale);
  return { group, tris: tris.length / 3 };
}
