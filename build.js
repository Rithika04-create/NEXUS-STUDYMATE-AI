const fs=require('fs');
fs.rmSync('dist',{recursive:true,force:true});
fs.mkdirSync('dist');
fs.copyFileSync('index.html','dist/index.html');
fs.cpSync('src','dist/src',{recursive:true});
console.log('Built to dist/');
