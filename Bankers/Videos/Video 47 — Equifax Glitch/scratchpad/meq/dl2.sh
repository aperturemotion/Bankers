#!/bin/bash
# water (TIGER AREAWATER per metro county), Terrarium z11 for the metro square, Natural Earth admin-0 countries
cd /dev/shm/m47/dl
for z in roads_*.zip; do f=${z#roads_}; f=${f%.zip}; [ -s water/aw_$f.zip ] || curl -s -m 60 -o water/aw_$f.zip https://www2.census.gov/geo/tiger/TIGER2023/AREAWATER/tl_2023_${f}_areawater.zip & done
wait
curl -s -m 120 -o ne/admin0.zip https://naciscdn.org/naturalearth/10m/cultural/ne_10m_admin_0_countries.zip &
python3 - <<'PY'
import math, subprocess
lat, lon = 33.7887, -84.38825
dlat = 62/111.0; dlon = 62/(111.0*math.cos(math.radians(lat)))
def tile(la, lo, z):
    n = 2**z; x = int((lo+180)/360*n); y = int((1-math.log(math.tan(math.radians(la))+1/math.cos(math.radians(la)))/math.pi)/2*n); return x, y
z=11; x0,y0 = tile(lat+dlat, lon-dlon, z); x1,y1 = tile(lat-dlat, lon+dlon, z)
cmds=[]
for x in range(x0,x1+1):
    for y in range(y0,y1+1):
        cmds.append(f"[ -s t11/{x}_{y}.png ] || curl -s -m 60 -o t11/{x}_{y}.png https://s3.amazonaws.com/elevation-tiles-prod/terrarium/11/{x}/{y}.png")
open("t11/list.txt","w").write(f"{x0} {y0} {x1} {y1}\n")
subprocess.run(" & ".join(cmds)+" & wait", shell=True)
print("tiles", (x1-x0+1)*(y1-y0+1))
PY
wait
echo done > dl2_done
