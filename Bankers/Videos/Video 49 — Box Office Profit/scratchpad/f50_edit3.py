def sub(p,L):
    s=open(p).read()
    for a,b in L:
        assert s.count(a)>=1,(p,a[:80]); s=s.replace(a,b,1)
    open(p,'w').write(s)
K='src/w3d/f50_kit.tsx';LY='src/w3d/f50_lay.ts';TW='src/w3d/f50_towers.tsx';TI='src/w3d/f50_ticket.tsx'
sub(LY,[('C1 = [0.36, 0.184], C2 = [0.42, 0.228]','C1 = [0.36, 0.194], C2 = [0.42, 0.238]')])
sub(K,[('{ rough: 0.62, metal: 0.35, env: 0.95, ns: 0.55 }','{ rough: 0.62, metal: 0.35, env: 0.95, ns: 0.95 }')])
sub(TI,[('c.fillStyle = `rgba(90,54,30,${0.12 + 0.2 * a})`; c.fillRect(0, y + 6.6, W, 1.4); } });','c.fillStyle = `rgba(90,54,30,${0.12 + 0.2 * a})`; c.fillRect(0, y + 6.6, W, 1.4); } for (let i = 0; i < 17; i++) { const y = rnd(i * 5.1 + 9) * H; c.fillStyle = `rgba(${i % 3 ? "150,52,34" : "96,66,40"},${0.16 + 0.26 * rnd(i * 2.3)})`; c.fillRect(0, y, W, 10 + 30 * rnd(i * 9.7)); } });')])
sub(TW,[
 # the back print is turned so that a ticket tumbling over its long edge always reads upright
 ('u.setX(i, 1 - u.getX(i)); } return q; });\nconst cutMat','u.setY(i, 1 - u.getY(i)); } return q; });\nconst cutMat'),
 ('[["$2.8B", 0.0960, 0.080, "#15120F", 0.93], ["TICKETS SOLD", 0.1410,','[["$2.8B", 0.1050, 0.080, "#15120F", 0.93], ["TICKETS SOLD", 0.1500,'),
 ('[["$1.18B", 0.0955, 0.0800, "#15120F", 0.945], ["DISNEY\'S SHARE", 0.1430, 0.0310, "#B9251A", 0.94], ["DEADLINE EST.", 0.1840,','[["$1.18B", 0.1050, 0.0800, "#15120F", 0.945], ["DISNEY\'S SHARE", 0.1540, 0.0310, "#B9251A", 0.94], ["DEADLINE EST.", 0.1945,'),
 ('t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t; });\nconst Coil','t.offset.set(0, 0); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t; });\nconst Coil'),
 ('z = r * 0 + 0.012 + t * 0.235;','z = 0.012 + t * 0.434;'),('uv.push(L / CW, e > 0 ? 1 : 0)','uv.push(-L / CW, e > 0 ? 1 : 0)'),
 ('for (let i = 0; i <= 26; i++) { const t = 1 - i / 26,','for (let i = 0; i <= 44; i++) { const t = 1 - i / 44,'),
 ('0.010 * Math.exp(-Math.pow((t - 0.62) / 0.16, 2))','0.009 * Math.exp(-Math.pow((t - 0.55) / 0.13, 2))'),
 ('<group position={[-0.012, TOP, 0.015]} rotation={[0, 0.16, 0]}>','<group position={[-0.030, TOP, 0.182]} rotation={[0, PI / 2 - 0.05, 0]}>'),
 ('<Blob p={[-0.012, TOP + 0.0012, 0.02]} w={0.13} d={0.13} k={0.55} sq />','<Blob p={[-0.022, TOP + 0.0012, 0.184]} w={0.13} d={0.13} k={0.55} sq />'),
 ('[[0.075, 0.235, 0.35], [-0.115, 0.262, -0.22], [0.31, 0.215, -0.5], [-0.30, 0.205, 0.16], [0.40, 0.10, 0.5]]','[[0.205, 0.280, 0.10], [-0.145, 0.270, -0.20], [-0.315, 0.205, 0.16], [0.42, 0.07, 0.5]]'),
 (': -0.12 + 0.13 * q(4), TOP + 0.0025, w >= 0.72 ? 0.17 + 0.08 * q(5)',': -0.40 + 0.22 * q(4), TOP + 0.0025, w >= 0.72 ? 0.20 + 0.08 * q(5)'),
])
