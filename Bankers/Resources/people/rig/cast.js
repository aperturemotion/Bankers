// Bankers cast — Rocketbox-based generic people (MIT). See ../README.md.
// `base` paths are relative to the page that imports this file (rig/render.html -> ../models/...).
// Change ROOT if you load from somewhere else (e.g. Remotion staticFile('people/models/') ).
export const ROOT = '../models/';

export const makeCast = (root = ROOT) => ({
  banker: {
    label: 'Bearded man, 30s, short brown hair, navy button shirt',
    base: `${root}banker/`, fbx: 'Male_Adult_08_facial.fbx',
    body: { map: 'm014_body_color_navy.jpg', normal: 'm014_body_normal.jpg', spec: 'm014_body_specular.jpg' },
    headFrom: { base: `${root}banker/`, fbx: 'Male_Adult_20_facial.fbx', head: { map: 'm027_head_color_beard.jpg', normal: 'm027_head_normal_beard.jpg', spec: 'm027_head_specular.jpg' } },
    cloth: { roughness: 0.62, sheen: 0.55, sheenColor: 0x6f8fb8 },
    pose: 'seatedRead', morphs: { AK_03_BrowInnerUp: 0.15 },
  },
  student: {
    label: 'Young man, dark hair, grey knit sweater',
    base: `${root}student/`, fbx: 'Male_Adult_02_facial.fbx',
    head: { map: 'm003_head_color.jpg', normal: 'm003_head_normal.jpg', spec: 'm003_head_specular.jpg' },
    body: { map: 'm003_body_color_grey.jpg', normal: 'm003_body_normal.jpg', spec: 'm003_body_specular.jpg' },
    hair: 'm003_opacity_color.png', hairTint: [0.85, 0.78, 0.72],
    cloth: { roughness: 0.95, sheen: 0.9, sheenColor: 0xbbbbbb, normalScale: 1.4 },
    pose: 'seatedDraw',
  },
  secretary: {
    label: 'Woman, 30s, auburn hair tied back, blue-grey dress',
    base: `${root}secretary/`, fbx: 'Female_Adult_11_facial.fbx',
    body: { map: 'f011_body_color_bluegrey.jpg', normal: 'f011_body_normal.jpg', spec: 'f011_body_specular.jpg' },
    headFrom: { base: `${root}secretary/`, fbx: 'Female_Adult_09_facial.fbx', head: { map: 'f009_head_color_auburn.jpg', normal: 'f009_head_normal.jpg', spec: 'f009_head_specular.jpg' }, hair: 'f009_opacity_color.png', hairTint: [1.25, 0.78, 0.6] },
    cloth: { roughness: 0.8, sheen: 0.6, sheenColor: 0x9aa8c0 },
    pose: 'standingOffer',
  },
  diner_regular: {
    label: 'Older man, ~60, balding, grey hair and beard, blue/white check shirt, jeans',
    base: `${root}diner_regular/`, fbx: 'Male_Adult_08_facial.fbx',
    body: { map: 'm014_body_color_check.jpg', normal: 'm014_body_normal.jpg', spec: 'm014_body_specular.jpg' },
    headFrom: { base: `${root}diner_regular/`, fbx: 'Male_Adult_13_facial.fbx', head: { map: 'm010_head_color_beard.jpg', normal: 'm010_head_normal_beard.jpg', spec: 'm010_head_specular.jpg' } },
    cloth: { roughness: 0.8, sheen: 0.5, sheenColor: 0xaaaacc },
    pose: 'seatedRest',
  },
  waitress: {
    label: 'Young woman, auburn bob, white uniform and cap',
    base: `${root}waitress/`, fbx: 'Chef_Female_01_facial.fbx',
    head: { map: 'f110_head_color_auburn.jpg', normal: 'f110_head_normal_a.jpg', spec: 'f110_head_specular_a.jpg' },
    body: { map: 'f110_body_color.jpg', normal: 'f110_body_normal.jpg', spec: 'f110_body_specular.jpg' },
    hair: null,
    cloth: { roughness: 0.85, sheen: 0.4, sheenColor: 0xffffff },
    pose: 'standingCarry',
  },
  elder: {
    label: 'Older man, full grey-brown hair, grey stubble beard, work vest over a green shirt',
    base: `${root}elder/`, fbx: 'Male_Adult_05_facial.fbx',
    head: { map: 'm009_head_color.jpg', normal: 'm009_head_normal.jpg', spec: 'm009_head_specular.jpg' },
    body: { map: 'm009_body_color.jpg', normal: 'm009_body_normal.jpg', spec: 'm009_body_specular.jpg' },
    hair: 'm009_opacity_color.png', hairTint: [1, 1, 1],
    cloth: { roughness: 0.85, sheen: 0.5, sheenColor: 0xaaaaaa },
    pose: 'seatedRestBoth',
  },
});

export const CAST = makeCast();
