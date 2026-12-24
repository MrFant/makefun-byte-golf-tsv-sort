s=require('fs'),{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,d=s.readdirSync(i)[0];
r=s.readFileSync(i+'/'+d,'utf8').split('\n');r.pop();
s.writeFileSync(o+'/'+d.slice(0,-2)+'out',r.map(x=>[x.split('\t')[1].replace(/\d+/g,n=>n.padStart(99,0)),x]).sort((a,b)=>(a[0]>b[0])-(a[0]<b[0])).map(x=>x[1]).join('\n')+'\n')
