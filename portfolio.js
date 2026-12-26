const root=document.documentElement,toggle=document.getElementById('theme')
function theme(on){root.classList.toggle('light',on);toggle.textContent=on?'Dark':'Light';toggle.setAttribute('aria-pressed',on)}
try{theme(localStorage.getItem('irfan-theme')==='light')}catch{}
toggle.onclick=()=>{theme(!root.classList.contains('light'));try{localStorage.setItem('irfan-theme',root.classList.contains('light')?'light':'dark')}catch{}}

;(()=>{
const intro=document.querySelector('#intro'),motion=matchMedia('(prefers-reduced-motion: reduce)')
if(intro&&intro.showModal){
const cv=intro.querySelector('canvas'),c=cv.getContext('2d'),replay=document.getElementById('replay')
let raf,timeout
function play(){
 if(!c||intro.open)return
 c.clearRect(0,0,900,500);c.fillStyle='white';c.font='bold 286px Georgia,serif';c.textAlign='center';c.fillText('IR',450,338)
 const img=c.getImageData(0,0,900,500).data,points=[]
 for(let y=40;y<410;y+=5)for(let x=180;x<720;x+=5)if(img[(900*y+x)*4+3]>120){
 const a=Math.random()*Math.PI*2,r=300+Math.random()*320
 points.push([x,y,Math.cos(a)*r,Math.sin(a)*r,Math.random()])
 }
 c.clearRect(0,0,900,500);intro.showModal()
 const start=performance.now()
 function draw(t){
 const ms=t-start
 c.clearRect(0,0,900,500)
 for(const [x,y,u,v,k] of points){
 const q=motion.matches?0:1-Math.min(1,Math.max(0,(ms-350-420*k)/1320)),p=q*q
 c.fillStyle=x>ms*.48-560&&x<ms*.48-495?'#fff9e6':k>.48?'#f1d695':'#bd9146'
 c.fillRect(x+u*p-v*q*.35,y+v*p+u*q*.35,5-3*q,5-3*q)
 }
 if(ms<3400&&intro.open)raf=requestAnimationFrame(draw)
 }
 raf=requestAnimationFrame(draw);timeout=setTimeout(()=>intro.close(),3500)
}
intro.onclose=()=>{cancelAnimationFrame(raf);clearTimeout(timeout)}
replay.onclick=play
try{if(!location.hash&&!motion.matches&&!sessionStorage.getItem('ir-gold')){sessionStorage.setItem('ir-gold','1');play()}}catch{if(intro.open)intro.close()}
}
const terminal=document.querySelector('#terminal')
if(terminal){
 const answers={whoami:'Irfan RS · Cybersecurity graduate from Kollam, Kerala.',origin:'A friend suggested cybersecurity. The Linux terminal gave me a reason to keep exploring.',skills:'Python · Scapy · Wireshark · Nmap · Flask · SQL',projects:'Slipper Zero+ / IoT Vulnerability Scanner / CNP Network Lab',goal:'Work in a SOC, investigate alerts and help protect systems.',help:'Try whoami, origin, skills, projects or goal.'}
 function run(cmd){cmd=cmd.trim().toLowerCase();document.querySelector('#answer').textContent=Object.hasOwn(answers,cmd)?answers[cmd]:answers.help}
 terminal.onsubmit=e=>{e.preventDefault();run(terminal.elements.cmd.value)}
 terminal.querySelectorAll('[data-cmd]').forEach(b=>b.onclick=()=>{terminal.elements.cmd.value=b.dataset.cmd;run(b.dataset.cmd)})
}
})()