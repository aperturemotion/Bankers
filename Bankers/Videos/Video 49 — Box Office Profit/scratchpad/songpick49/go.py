import sys; sys.argv=sys.argv
import mixit; from mixit import *; mixit.O="/tmp/claude-0/s/442880404940/scratchpad/sp49b/wav"
D="/tmp/claude-0/s/442880404940/scratchpad/sp49/"
L={"1":(D+"superhero_edit.wav",0,27.5,26.56,.95),"2":(P+"705962893.m4a",4.14,22.85,21.9,.95),"3":(D+"block_edit.wav",8.645,20.45,19.6,.85),"4":(S+"devil.mp3",5.39,27.5,26.56,.95),"5":(P+"1850810463.m4a",.84,27.5,26.56,.95),"6":(S+"likeme.mp3",11.317,27.5,26.56,.95),"7":(P+"1439215039.m4a",1.21,22.85,21.9,.95),"8":(S+"yeat.mp3",11.815,27.5,26.56,.95)}
for k in sys.argv[1:]:
    s,a,e,c,t=L[k]
    if a+e>1e9: pass
    r=mix(k,s,a,end=e,cutvo=c,tail=t); print(k,{x:y for x,y in r.items() if x!="song_rms_0.5s"},flush=True)
