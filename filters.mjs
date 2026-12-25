export const palette = [
 ['black','黑','#171a20'],['gray','灰','#92979f'],['white','白','#f4f2ed'],
 ['brown','棕','#805435'],['beige','米','#d5bc8a'],['red','红','#d65050'],['orange','橙','#e38c43'],
 ['yellow','黄','#ead457'],['green','绿','#60ac65'],['cyan','青','#4dc5c3'],['blue','蓝','#548ee1'],['purple','紫','#986bd0'],['pink','粉','#da80b0']
];
export const colorMap = Object.fromEntries(palette.map(([k,label,hex])=>[k,{label,hex}]));
export function filterCatalog(catalog,f,labels={}){
 const q=(f.search||'').trim().toLowerCase();
 const colors=new Set(f.colors||[]);
 const result=catalog.filter(e=>{
  if(f.category&&e.category!==f.category)return false;
  if(f.type&&e.type!==f.type)return false;
  if(q&&!String(e.name+' '+e.path+' '+(labels[e.category]||'')).toLowerCase().includes(q))return false;
  if(colors.size&&!e.colors?.some(c=>colors.has(c.key)))return false;
  if(f.size==='small'&&e.size>100*1024)return false;
  if(f.size==='medium'&&(e.size<=100*1024||e.size>=1024*1024))return false;
  if(f.size==='large'&&e.size<1024*1024)return false;
  if(f.poly||f.anim||f.rig){
   if(e.type!=='model')return false;
   if(f.poly&&(!Number.isFinite(e.triangles)||(f.poly==='low'&&e.triangles>1000)||(f.poly==='mid'&&(e.triangles<=1000||e.triangles>10000))||(f.poly==='high'&&e.triangles<=10000)))return false;
   if(f.anim&&(!Number.isFinite(e.animations)||(f.anim==='yes'?e.animations===0:e.animations!==0)))return false;
   if(f.rig&&(!Number.isFinite(e.bones)||(f.rig==='yes'?e.bones===0:e.bones!==0)))return false;
  }
  return true;
 });
 if(f.sort==='name')result.sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true,sensitivity:'base'}));
 else if(f.sort==='sizeAsc'||f.sort==='sizeDesc')result.sort((a,b)=>(a.size-b.size)*(f.sort==='sizeAsc'?1:-1));
 else if(f.sort==='polyAsc'||f.sort==='polyDesc')result.sort((a,b)=>{
  if(!Number.isFinite(a.triangles))return Number.isFinite(b.triangles)?1:0;
  if(!Number.isFinite(b.triangles))return -1;
  return (a.triangles-b.triangles)*(f.sort==='polyAsc'?1:-1);
 });
 return result;
}
