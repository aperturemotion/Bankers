import sys
p='src/w3d/i48_cam.ts'; t=open(p).read(); a=t.index('const K = '); b=t.index('let _c = null;')
t=t[:a]+'''const K = () => { const { R, cut } = T(); return [
  // f, x, y, z, e, yaw, fov: straight lines between these, rounded by the smoothing below, so it never stops at a key
'''+sys.argv[1]+''' ]; };
'''+t[b:]
t=t.replace("const sm = (t) => t * t * (3 - 2 * t);\n","").replace("t = sm(Math.max(0, Math.min(1, (f - a[0]) / (b[0] - a[0]))));","t = Math.max(0, Math.min(1, (f - a[0]) / (b[0] - a[0])));").replace("S = 6.5,","S = 7,").replace("it follows the crack up to the tag, holds on the number, closes in while the ice groans, then backs\n//   off and tips down with everything that falls in.","one unbroken arc: it drifts and closes in while the crack runs and the ice groans, then tips down\n//   with everything that falls in (under 30 px a frame).")
open(p,'w').write(t)
