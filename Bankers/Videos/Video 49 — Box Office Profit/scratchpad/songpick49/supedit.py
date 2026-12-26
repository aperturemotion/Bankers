from mixit import *
x=rd(P+"1657890411.m4a"); a0=20.775; ref=24.969-0.290
A=x[int(a0*SR):int(24.93*SR)].copy(); b0=0.268; j=b0+ref-a0  # film time where B starts
B=x[int(b0*SR):int(24.40*SR)].copy(); f=int(.006*SR); B[:f]*=np.linspace(0,1,f)[:,None]
n=int(round(j*SR))+len(B); y=np.zeros((n,2),np.float32); y[:len(A)]+=A; k=int(round(j*SR)); y[k:k+len(B)]+=B
print("return at film",j, "len",n/SR); subprocess.run([FF,"-v","error","-y","-f","f32le","-ar",str(SR),"-ac","2","-i","-","-c:a","pcm_f32le","superhero_edit.wav"],input=y.astype(np.float32).tobytes(),check=True)
r=20*np.log10(np.sqrt((y[int(3.4*SR):int(4.6*SR)].reshape(-1,480*2*2)**2).mean(1))+1e-6); print([(round(3.4+i*.02,2),int(v)) for i,v in enumerate(r)])
