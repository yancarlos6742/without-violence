(function(){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
var bar=document.getElementById('progress');
addEventListener('scroll',function(){var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
document.querySelectorAll('.spot').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
document.querySelectorAll('.flip').forEach(function(f){f.addEventListener('click',function(){f.classList.toggle('on')})});
function rotate(id,list){var el=document.getElementById(id),i=0;setInterval(function(){el.classList.add('out');setTimeout(function(){i=(i+1)%list.length;el.textContent=list[i];el.classList.remove('out')},400)},2800)}
rotate('w1',['ferir','acusar','calar','gritar']);rotate('w2',['se defender','revidar','se fechar','desistir']);
var ids=['o','s','n','p'],out=document.getElementById('out'),txt='';
function build(){var v=ids.map(function(i){return document.getElementById(i).value.trim()});
if(v.some(function(x){return !x})){out.textContent='Sua frase vai aparecer aqui.';txt='';return}
txt='Quando '+v[0]+', eu me sinto '+v[1]+', porque preciso de '+v[2].replace(/^(de|da|do)\s+/i,'')+'. Você pode '+v[3]+'?';out.textContent=txt}
ids.forEach(function(i){document.getElementById(i).addEventListener('input',build)});
document.getElementById('copy').addEventListener('click',function(){if(!txt)return;var b=this;(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){b.textContent='Copiado!';setTimeout(function(){b.textContent='Copiar frase'},1500)}).catch(function(){})});
})();
