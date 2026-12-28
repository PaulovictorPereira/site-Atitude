const menu=document.querySelector('.menu-btn'), links=document.querySelector('.nav-links');
    const setMenu=open=>{links.classList.toggle('open',open);document.body.classList.toggle('menu-open',open);menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');menu.textContent=open?'×':'☰';links.style.height=open?(innerHeight-document.querySelector('header').getBoundingClientRect().bottom)+'px':''};
    menu.addEventListener('click',()=>setMenu(!links.classList.contains('open')));
    links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
    addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
    addEventListener('resize',()=>setMenu(links.classList.contains('open')&&innerWidth<=700));
    document.getElementById('year').textContent=new Date().getFullYear();
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
