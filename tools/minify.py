# يصغّر ويخربط كود التطبيق قبل التغليف (حماية الكود)
import sys,subprocess,os
p=sys.argv[1];s=open(p,encoding='utf8').read()
if '<script>' not in s: sys.exit(0)
a=s.index('<script>')+8;b=s.rindex('</script>');js=s[a:b]
cmd='npx --yes esbuild@0.24.0 --minify --format=iife --loader=js --charset=utf8 --legal-comments=none'
r=subprocess.run(cmd,input=js.encode('utf8'),capture_output=True,shell=True)
if r.returncode: print(r.stderr.decode('utf8','ignore')[:3000]); sys.exit(1)
open(p,'w',encoding='utf8').write(s[:a]+r.stdout.decode('utf8')+s[b:])
print(p,len(js),'->',len(r.stdout))
