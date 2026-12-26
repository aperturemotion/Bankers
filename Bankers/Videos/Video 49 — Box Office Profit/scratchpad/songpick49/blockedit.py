from mixit import *; from gaps import gaps
x=rd(P+"1862910474.m4a"); B=int(round(3.15785*SR)); a,b=int(23.80*SR),int(25.415*SR); y=x.copy(); y[a:b]=x[a-B:b-B]; f=int(.012*SR); w=np.linspace(0,1,f)[:,None]
y[a:a+f]=x[a:a+f]*(1-w)+x[a-B:a-B+f]*w; y[b-f:b]=x[b-B-f:b-B]*(1-w)+x[b-f:b]*w
subprocess.run([FF,"-v","error","-y","-f","f32le","-ar",str(SR),"-ac","2","-i","-","-c:a","pcm_f32le","block_edit.wav"],input=y.tobytes(),check=True)
print("gaps after",gaps("block_edit.wav",8.64,21)); r=20*np.log10(np.sqrt((y[int(23*SR):int(26*SR)].reshape(-1,4800*2)**2).mean(1))+1e-6); print(r.round(0).astype(int).tolist())
print("jump",[float(np.abs(np.diff(y[c-200:c+800,0])).max()) for c in(a,b-f)],"typ",float(np.abs(np.diff(y[a-SR:a,0])).max()))
