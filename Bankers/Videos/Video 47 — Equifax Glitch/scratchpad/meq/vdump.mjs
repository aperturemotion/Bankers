const G = await import("/dev/shm/tmp47/geo.mjs");
const v = []; for (let f = 0; f <= 155; f++) v.push(G.vPose(f));
console.log(JSON.stringify({ f0: 0, v }));
