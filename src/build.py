import re,base64,subprocess,urllib.parse,os,sys
s=open('src.html').read().replace('/*WJ*/',open('wj.js').read()).replace('/*FP*/',open('fp.js').read()).replace('/*R3D*/',open('r3d.js').read()+open('sty.js').read()).replace('/*FILM*/',open('film.js').read()).replace('/*BATTLE*/',open('battle.js').read()).replace('/*CLIP*/',open('clip.js').read())
s0=re.sub(r'(?m)^\s*//.*$','',re.sub(r'/\*(?!FONTS|THREE)[\s\S]*?\*/','',s))  # 註解裡的字不必進字型
T=''.join(sorted(set(c for c in s0 if ord(c)>0x2000 or c in '0123456789()–')))
def get(fam,w,name):
    p=f'f_{name}.woff2'
    u="https://fonts.googleapis.com/css2?family=%s:wght@%d&text=%s"%(fam.replace(' ','+'),w,urllib.parse.quote(T))
    c=subprocess.run(["curl","-sS","-A","Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36",u],capture_output=True,text=True).stdout
    urls=re.findall(r'url\(([^)]*)\)',c); assert len(urls)==1,(fam,len(urls),c[:300])
    subprocess.run(["curl","-sS","-o",p,urls[0]]); d=open(p,'rb').read(); assert d[:4]==b'wOF2'
    print(name,len(d)); return f"@font-face{{font-family:{name};src:url(data:font/woff2;base64,{base64.b64encode(d).decode()}) format('woff2')}}"
F='\n'.join([get('Noto Serif TC',900,'S9'),get('Noto Serif TC',600,'S6'),get('Yuji Boku',400,'B'),get('Yuji Syuku',400,'Y')])
open('index.html','w').write(s.replace('/*FONTS*/',F).replace('/*THREE*/',open('vendor/three.min.js').read())); print(len(T),os.path.getsize('index.html'))
