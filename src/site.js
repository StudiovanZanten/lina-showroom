(function(){
  var kop=document.getElementById('kop');
  function scroll(){kop&&kop.classList.toggle('vast',window.scrollY>40)}
  window.addEventListener('scroll',scroll,{passive:true});scroll();
  var els=document.querySelectorAll('.onthul');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('zicht')});return}
  var io=new IntersectionObserver(function(items){items.forEach(function(it){if(it.isIntersecting){it.target.classList.add('zicht');io.unobserve(it.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  els.forEach(function(e){io.observe(e)});
})();
(function(){
  var tabs=[].slice.call(document.querySelectorAll('.vk-tab'));
  function kies(t,focus){tabs.forEach(function(x){var aan=x===t;x.setAttribute('aria-selected',aan);x.tabIndex=aan?0:-1;var p=document.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!aan});if(focus)t.focus();t.scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'})}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){kies(t)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(n){e.preventDefault();kies(tabs[(i+n+tabs.length)%tabs.length],true)}})});
})();
