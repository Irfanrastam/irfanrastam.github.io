const root=document.documentElement,toggle=document.getElementById('theme')
function theme(on){root.classList.toggle('light',on);toggle.textContent=on?'Dark':'Light';toggle.setAttribute('aria-pressed',on)}
try{theme(localStorage.getItem('irfan-theme')==='light')}catch{}
toggle.onclick=()=>{theme(!root.classList.contains('light'));try{localStorage.setItem('irfan-theme',root.classList.contains('light')?'light':'dark')}catch{}}
const canvas=document.querySelector('canvas')
if(canvas){
 const ctx=canvas.getContext('2d'),motion=document.getElementById('motion'),m=matchMedia('(prefers-reduced-motion: reduce)')
 let moving=!m.matches,angle=0,last=0,frame
 const points=Array.from({length:330},(_,i)=>{const y=1-(i+.5)/165,r=Math.sqrt(1-y*y),a=i*2.399963;return [r*Math.cos(a),y,r*Math.sin(a)]})
 const links=[]
 points.forEach(([x,y,z],i)=>{for(let j=0;j<i;j++){const b=points[j];if((x-b[0])**2+(y-b[1])**2+(z-b[2])**2<.054)links.push([i,j])}})
 function draw(t){
 if(moving)frame=requestAnimationFrame(draw)
 if(moving&&t-last<33)return
 if(moving)angle+=Math.min(t-last,60)*.00017
 last=t;ctx.clearRect(0,0,960,960)
 const c=Math.cos(angle),s=Math.sin(angle)
 const p=points.map(([x,y,z])=>{let u=x*c-z*s,v=x*s+z*c,k=344/(1-v*.23);return [480+(u*.94+y*.34)*k,480+(y*.94-u*.34)*k,v]})
 const grad=ctx.createRadialGradient(355,285,10,480,480,357)
 grad.addColorStop(0,'#176474');grad.addColorStop(.62,'#0c2949');grad.addColorStop(1,'#061528')
 ctx.beginPath();ctx.arc(480,480,354,0,7);ctx.fillStyle=grad;ctx.shadowColor='#30dbda80';ctx.shadowBlur=55;ctx.fill();ctx.shadowBlur=0
 ctx.lineWidth=1.6
 for(let [i,j] of links){const a=p[i],b=p[j];ctx.strokeStyle='rgba(100,227,240,'+(.07+.34*Math.max(0,a[2]))+')';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}
 p.forEach(([x,y,z],i)=>{if(z<0)return;const hot=i%17===0;ctx.fillStyle=hot?'#ffcb86':'#92fff1';ctx.beginPath();ctx.arc(x,y,hot?9:2+z*2,0,7);ctx.fill();if(hot){ctx.strokeStyle='#ffca80';ctx.beginPath();ctx.arc(x,y,18,0,7);ctx.stroke()}})
 for(let i of [-1,1]){ctx.beginPath();ctx.ellipse(480,480,448,142,i*.46,0,Math.PI);ctx.strokeStyle='#60cbf6';ctx.lineWidth=2;ctx.stroke()}
 }
 function reset(){cancelAnimationFrame(frame);motion.textContent=moving?'Pause rotation':'Rotate globe';last=0;draw(performance.now()+40)}
 motion.onclick=()=>{moving=!moving;reset()};m.onchange=()=>{moving=!m.matches;reset()};reset()
}