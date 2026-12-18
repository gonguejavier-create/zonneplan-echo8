// Se ejecuta en GitHub Actions (no necesitas instalar Node ni Python en tu casa).
import { writeFile, mkdir } from 'node:fs/promises';
const endpoint = 'https://www.dynamisch-tarief.nl/api/stroom/kwartierprijzen?uren=36';
let response;
for (let attempt=1;attempt<=3;attempt++) {
  try {
    response = await fetch(endpoint, {headers:{Accept:'application/json'}, signal:AbortSignal.timeout(15000)});
    if(!response.ok)throw new Error(`HTTP ${response.status}`);
    break;
  } catch (error) {
    console.error(`Intento ${attempt}/3: ${error.message}`);
    if(attempt===3)process.exit(1);
    await new Promise(resolve=>setTimeout(resolve,attempt*3000));
  }
}
const payload=await response.json();
if(!Array.isArray(payload.prices))throw new Error('La respuesta no contiene prices');
const now=Date.now();
const rows=payload.prices.filter(p=>{
  const start=Date.parse(p.from),end=Date.parse(p.till);
  return Number.isFinite(start)&&Number.isFinite(end)&&end>start&&end-start<=7200000&&end>now-3600000&&start<now+37*3600000&&typeof p.price==='number'&&Number.isFinite(p.price)&&p.price>=-5&&p.price<=20;
}).map(p=>({from:p.from,till:p.till,price:p.price}));
if(!rows.some(p=>Date.parse(p.from)<=now&&Date.parse(p.till)>now))throw new Error('No hay tarifa para el intervalo actual');
const output={updatedAt:new Date().toISOString(),source:'Dynamisch Tarief / ENTSO-E (estimación con impuestos y recargos medios)',resolution:payload.resolution||null,prices:rows};
await mkdir('data',{recursive:true});
await writeFile('data/prices.json',JSON.stringify(output,null,2)+'\n','utf8');
console.log(`Precios actualizados: ${rows.length} intervalos`);
