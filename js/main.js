(function(){
var d=document,root=d.documentElement;
var btn=d.querySelector('.hamburger'),drawer=d.querySelector('.mob-drawer'),ov=d.querySelector('.mob-overlay'),cl=d.querySelector('.mob-close');
function open(){drawer.classList.add('open');ov.classList.add('open');root.style.overflow='hidden';btn.setAttribute('aria-expanded','true')}
function close(){drawer.classList.remove('open');ov.classList.remove('open');root.style.overflow='';btn.setAttribute('aria-expanded','false')}
if(btn&&drawer&&ov){btn.addEventListener('click',open);ov.addEventListener('click',close);if(cl)cl.addEventListener('click',close);
d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
window.addEventListener('resize',function(){if(window.innerWidth>768)close()});}
})();
