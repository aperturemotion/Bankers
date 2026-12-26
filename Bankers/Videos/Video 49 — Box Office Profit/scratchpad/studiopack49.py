#!/usr/bin/env python3
"""Packs whole asset folders of out/studio/public into public/pack/<name>.json ({path: base64}) and puts a small loader into index.html (before the
bundle) that serves them: fetch() gets a Response cut from the pack, <img>.src gets a data: URI. A pack is fetched the first time one of its files is
asked for. Two reasons: an artifact version holds at most 512 files, and its host does not serve raw data files (.bin, .hdr, .i16) to every viewer, while
JSON always arrives. Run last in studio49.sh, once per bundle."""
import base64, hashlib, json, os, shutil, sys
R = "out/studio/public"
GROUPS = {"a50": "tex/a50", "e50": "tex/e50_carve", "f50": "tex/f50", "g50": "tex/g50", "h50": "tex/h50", "m50": "m50",
          "w50": "b50_walk", "p48": "a48_people a49_people", "p49": "d49_people f49_hands", "pe50": "e50_people", "ph50": "h50_people", "p52": "a52_people"}
TYPES = {".gltf": "model/gltf+json", ".json": "application/json", ".jpg": "image/jpeg", ".png": "image/png"}
os.makedirs(R + "/pack", exist_ok=True)
idx = {}; first = {}   # content hash -> [pack, path]: the same picture in two folders is stored once
for g, d in GROUPS.items():
    fs = sorted(os.path.join(r, f) for x in d.split() for r, _, ff in os.walk(f"{R}/{x}") for f in ff)
    if not fs: sys.exit(f"studiopack49: nothing in {d}")
    J = {}
    for f in fs:
        k, b = os.path.relpath(f, R), open(f, "rb").read(); h = hashlib.sha256(b).hexdigest(); t = TYPES.get(os.path.splitext(k)[1], "application/octet-stream")
        if h in first: idx[k] = [first[h][0], t, first[h][1]]
        else: first[h] = [g, k]; J[k] = base64.b64encode(b).decode(); idx[k] = [g, t]
    json.dump(J, open(f"{R}/pack/{g}.json", "w"), separators=(",", ":"))
    for x in d.split(): shutil.rmtree(f"{R}/{x}")
    n = os.path.getsize(f"{R}/pack/{g}.json"); print(f"pack {g}: {len(fs)} files, {n / 2**20:.1f} MiB")
    if n > 31 * 2**20: sys.exit("pack over the 32 MiB file limit: split it")
JS = """(function(){var I=%s,P={},of=window.fetch;
function find(u){var s=String(u).split(/[?#]/)[0],i=s.lastIndexOf('/public/');if(i<0)return null;var k=decodeURIComponent(s.slice(i+8)),e=I[k];return e?{b:s.slice(0,i),g:e[0],t:e[1],k:e[2]||k}:null}
function b64(h){return(P[h.g]||(P[h.g]=of.call(window,h.b+'/public/pack/'+h.g+'.json').then(function(r){if(!r.ok)throw new Error('pack '+h.g+' '+r.status);return r.json()}).catch(function(x){delete P[h.g];throw x}))).then(function(j){return j[h.k]})}
function bytes(s){var a=atob(s),n=a.length,o=new Uint8Array(n);for(var i=0;i<n;i++)o[i]=a.charCodeAt(i);return o}
window.fetch=function(q){var h=find(q&&q.url?q.url:q);if(!h)return of.apply(window,arguments);return b64(h).then(function(s){var o=bytes(s);return new Response(o,{status:200,headers:{'Content-Type':h.t,'Content-Length':String(o.length)}})})};
var p=HTMLImageElement.prototype,d=Object.getOwnPropertyDescriptor(p,'src');
Object.defineProperty(p,'src',{configurable:true,enumerable:true,get:function(){return d.get.call(this)},set:function(v){var im=this,h=find(v),k=im.__pk=(im.__pk||0)+1;if(!h){d.set.call(im,v);return}
b64(h).then(function(s){if(im.__pk===k)d.set.call(im,'data:'+h.t+';base64,'+s)},function(){d.set.call(im,v)})}})})();""" % json.dumps(idx, separators=(",", ":"))
p = "out/studio/index.html"; s = open(p, encoding="utf8").read()
if "/public/pack/" in s: sys.exit("studiopack49: loader already in index.html")
i = s.index("<script>"); open(p, "w", encoding="utf8").write(s[:i] + "<script>" + JS + "</script>\n\t\t" + s[i:])
raw = [os.path.join(r, f) for r, _, ff in os.walk("out/studio") for f in ff if os.path.splitext(f)[1] not in (".js", ".html", ".json", ".jpg", ".png", ".svg", ".ttf", ".ico", ".css", ".txt", ".webp", ".wasm")]
if raw: sys.exit(f"studiopack49: raw data files the host may refuse, pack them: {raw}")
print(len(idx), "files packed;", sum(len(f) for _, _, f in os.walk("out/studio")), "files left in the bundle")
