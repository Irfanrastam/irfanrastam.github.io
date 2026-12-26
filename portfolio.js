const root=document.documentElement,toggle=document.getElementById('theme')
function theme(on){root.classList.toggle('light',on);toggle.textContent=on?'Dark':'Light';toggle.setAttribute('aria-pressed',on)}
try{theme(localStorage.getItem('irfan-theme')==='light')}catch{}
toggle.onclick=()=>{theme(!root.classList.contains('light'));try{localStorage.setItem('irfan-theme',root.classList.contains('light')?'light':'dark')}catch{}}

;(()=>{
const intro=document.querySelector('#boot'),motion=matchMedia('(prefers-reduced-motion: reduce)')
if(intro&&intro.showModal){
 const get=id=>document.getElementById(id)
 let jobs=[]
 const later=(fn,ms)=>jobs.push(setTimeout(fn,motion.matches?0:ms))
 function type(id,str,start){
  const node=get(id)
  later(()=>node.className='cursor',start)
  Array.from(str).forEach((_,i)=>later(()=>node.textContent=str.slice(0,i+1),start+65*(i+1)))
  later(()=>node.className='',start+65*str.length+120)
 }
 function play(){
  if(intro.open)return
  for(const id of ['identity','launch','ready'])get(id).hidden=true
  for(const id of ['cmd1','cmd2']){get(id).textContent='';get(id).className=''}
  intro.showModal()
  jobs.push(setTimeout(()=>intro.close(),3400))
  type('cmd1','whoami',0)
  later(()=>get('identity').hidden=false,560)
  later(()=>get('launch').hidden=false,1110)
  type('cmd2','./portfolio',1130)
  later(()=>get('ready').hidden=false,2060)
 }
 intro.onclose=()=>{jobs.forEach(clearTimeout);jobs=[]}
 get('replay').onclick=play
 try{if(!location.hash&&!motion.matches&&!sessionStorage.getItem('ir-terminal-v2')){sessionStorage.setItem('ir-terminal-v2','1');play()}}catch{if(intro.open)intro.close()}
}
const terminal=document.querySelector('#terminal')
if(terminal){
 const answers={whoami:'Irfan RS · Cybersecurity graduate from Kollam, Kerala.',origin:'A friend suggested cybersecurity. The Linux terminal gave me a reason to keep exploring.',skills:'Python · Scapy · Wireshark · Nmap · Flask · SQL',projects:'Slipper Zero+ / IoT Vulnerability Scanner / CNP Network Lab',goal:'Work in a SOC, investigate alerts and help protect systems.',help:'Try whoami, origin, skills, projects or goal.'}
 function run(cmd){cmd=cmd.trim().toLowerCase();document.querySelector('#answer').textContent=Object.hasOwn(answers,cmd)?answers[cmd]:answers.help}
 terminal.onsubmit=e=>{e.preventDefault();run(terminal.elements.cmd.value)}
 terminal.querySelectorAll('[data-cmd]').forEach(b=>b.onclick=()=>{terminal.elements.cmd.value=b.dataset.cmd;run(b.dataset.cmd)})
}
})()