const root=document.documentElement,toggle=document.getElementById('theme')
function theme(on){root.classList.toggle('light',on);toggle.textContent=on?'Dark':'Light';toggle.setAttribute('aria-pressed',on)}
try{theme(localStorage.getItem('irfan-theme')==='light')}catch{}
toggle.onclick=()=>{theme(!root.classList.contains('light'));try{localStorage.setItem('irfan-theme',root.classList.contains('light')?'light':'dark')}catch{}}
