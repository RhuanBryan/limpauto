(function(){var b=document.getElementById('burger'),m=document.getElementById('menu');
function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
b.addEventListener('click',function(){set(!m.classList.contains('open'))});
m.addEventListener('click',function(e){if(e.target.tagName==='A')set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
document.getElementById('ano').textContent=new Date().getFullYear()>2026?new Date().getFullYear():2026;})();
