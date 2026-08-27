const http=require('http'),fs=require('fs'),path=require('path');
const DIR=path.resolve(__dirname);
const t={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json'};
http.createServer((req,res)=>{
  let f=decodeURIComponent(req.url.split('?')[0]);
  if(f==='/'||f==='')f='/index.html';
  const p=path.resolve(path.join(DIR,f));
  if(!p.startsWith(DIR)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){res.writeHead(404);return res.end('404: '+f);}
  res.writeHead(200,{'Content-Type':t[path.extname(p).toLowerCase()]||'application/octet-stream'});
  fs.createReadStream(p).pipe(res);
}).listen(8120,()=>console.log('http://localhost:8120'));
