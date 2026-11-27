(function(){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
document.querySelectorAll('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});
var bar=document.getElementById('progress');
addEventListener('scroll',function(){var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
var ids=['o','s','n','p'],out=document.getElementById('out'),txt='';
function build(){var v=ids.map(function(i){return document.getElementById(i).value.trim()});
if(v.some(function(x){return !x})){out.textContent='Sua frase vai aparecer aqui.';txt='';return}
txt='Quando '+v[0]+', eu me sinto '+v[1]+', porque preciso de '+v[2].replace(/^(de|da|do)\s+/i,'')+'. Você pode '+v[3]+'?';out.textContent=txt}
ids.forEach(function(i){document.getElementById(i).addEventListener('input',build)});
document.getElementById('copy').addEventListener('click',function(){if(!txt)return;var b=this;(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){b.textContent='Copiado!';setTimeout(function(){b.textContent='Copiar frase'},1500)}).catch(function(){})});
})();
