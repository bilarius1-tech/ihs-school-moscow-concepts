(function(){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('[data-r]').forEach(function(el){io.observe(el)});
setTimeout(function(){document.querySelectorAll('[data-r]:not(.in)').forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add('in')})},600);
var b=document.getElementById('burger'),n=document.getElementById('nav');
if(b)b.addEventListener('click',function(){var o=document.body.classList.toggle('menu');b.setAttribute('aria-expanded',o)});
if(n)n.addEventListener('click',function(e){if(e.target.tagName==='A'){document.body.classList.remove('menu');b.setAttribute('aria-expanded',false)}});
var f=document.getElementById('form');
if(f)f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('ok').hidden=false;f.reset()});
})();