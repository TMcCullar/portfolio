const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');
const color = document.querySelector('#color');
const size = document.querySelector('#size');
const erase = document.querySelector('#erase');
let active = null, erasing = false, previous, history = [];
function white() { ctx.fillStyle = '#fff'; ctx.fillRect(0,0,canvas.width,canvas.height); }
white();
// Store a bounded history before each stroke or clear operation.
function snapshot() { history.push(ctx.getImageData(0,0,canvas.width,canvas.height)); if(history.length > 20) history.shift(); }
function point(event) { const r=canvas.getBoundingClientRect(); return [(event.clientX-r.left)*canvas.width/r.width,(event.clientY-r.top)*canvas.height/r.height]; }
function stroke(a,b) { ctx.beginPath(); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.lineWidth=Number(size.value); ctx.strokeStyle=erasing?'#fff':color.value; ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); }
canvas.addEventListener('pointerdown', e => { if(active!==null || e.button!==0)return; snapshot(); active=e.pointerId; canvas.setPointerCapture(active); previous=point(e); stroke(previous,[previous[0]+.01,previous[1]]); });
canvas.addEventListener('pointermove', e => { if(e.pointerId!==active)return; const next=point(e); stroke(previous,next); previous=next; });
['pointerup','pointercancel','lostpointercapture'].forEach(type=>canvas.addEventListener(type,e=>{if(e.pointerId===active)active=null;}));
erase.addEventListener('click',()=>{erasing=!erasing;erase.setAttribute('aria-pressed',String(erasing));});
color.addEventListener('input',()=>{erasing=false;erase.setAttribute('aria-pressed','false');});
document.querySelector('#undo').addEventListener('click',()=>{if(history.length)ctx.putImageData(history.pop(),0,0);});
document.querySelector('#clear').addEventListener('click',()=>{snapshot();white();});
document.querySelector('#save').addEventListener('click',()=>{canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='painting.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},'image/png');});