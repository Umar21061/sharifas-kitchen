const fs=require('node:fs')
fs.mkdirSync('build',{recursive:true})
for(const file of ['index.html','style.css','app.js','images']) fs.cpSync(file,'build/'+file,{recursive:true})
