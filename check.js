const fs=require('fs'),vm=require('vm');
new vm.Script(fs.readFileSync('src/js/app.js','utf8'));
const h=fs.readFileSync('index.html','utf8');
for(const f of ['src/styles/main.css','src/js/app.js']) if(!h.includes(f)||!fs.existsSync(f)) throw new Error('Missing '+f);
console.log('PASS: JavaScript syntax and file links');
