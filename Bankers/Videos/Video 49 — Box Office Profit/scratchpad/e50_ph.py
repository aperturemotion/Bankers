# fetch CC0 Poly Haven glTF 1k models into public/m50/<id>/  :  python3 scratchpad/e50_ph.py id …
import json, sys, os, urllib.request as U, subprocess
R = "/home/user/m49/E/public/m50/"
def get(u):
    return subprocess.run(["curl", "-sfL", "--retry", "2", u], capture_output=True, check=True).stdout
for i in sys.argv[1:]:
    try:
        j = json.loads(get("https://api.polyhaven.com/files/" + i)); g = j["gltf"]["1k"]["gltf"]; d = R + i + "/"; os.makedirs(d, exist_ok=True)
        open(d + os.path.basename(g["url"]), "wb").write(get(g["url"])); n = 0
        for p, q in g["include"].items():
            os.makedirs(os.path.dirname(d + p), exist_ok=True); b = get(q["url"]); n += len(b); open(d + p, "wb").write(b)
        print(i, n // 1024, "KB", list(g["include"]))
    except Exception as e: print("FAIL", i, e)
