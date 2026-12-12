/* Darika Urgazieva — site interactions and animations */
(function(){
  document.querySelectorAll('.sk-panel').forEach(function(p){
    var ev=p.querySelector('.sk-ev'), btns=p.querySelectorAll('.sk'), locked=null;
    function show(b){
      btns.forEach(function(x){x.classList.toggle('on',x===b)});
      ev.innerHTML='<span class="txt"><b>'+b.dataset.org+'</b>: '+b.dataset.ev+'</span>';
    }
    function reset(){
      if(locked){show(locked);return}
      btns.forEach(function(x){x.classList.remove('on')});
      ev.innerHTML='<span class="sk-hint">Select a skill to see where I used it.</span>';
    }
    btns.forEach(function(b){
      b.addEventListener('mouseenter',function(){show(b)});
      b.addEventListener('focus',function(){show(b)});
      b.addEventListener('click',function(){locked=(locked===b)?null:b; if(locked)show(b); else reset();});
    });
    p.querySelector('.sk-list').addEventListener('mouseleave',reset);
  });
})();

document.querySelectorAll('.rs-card').forEach(function(c){
  var t=c.querySelectorAll('.rs-tab'),p=c.querySelectorAll('.rs-pane');
  t.forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.i;
    t.forEach(function(x,k){x.classList.toggle('on',k===i)});p.forEach(function(x,k){x.classList.toggle('on',k===i)});});});
});

(function(){
  var items=document.querySelectorAll('.tl-item'),f={type:'all',place:'all'};
  items.forEach(function(it){var h=it.querySelector('.tl-head');
    if(h.getAttribute('aria-expanded')==='true')it.classList.add('open');
    h.addEventListener('click',function(){var o=it.classList.toggle('open');h.setAttribute('aria-expanded',o);});});
  document.querySelectorAll('.tl-f').forEach(function(b){b.addEventListener('click',function(){
    f[b.dataset.k]=b.dataset.v;
    document.querySelectorAll('.tl-f[data-k="'+b.dataset.k+'"]').forEach(function(x){x.classList.toggle('on',x===b)});
    var n=0;items.forEach(function(it){var ok=(f.type==='all'||it.dataset.type===f.type)&&(f.place==='all'||it.dataset.place===f.place);it.classList.toggle('hide',!ok);if(ok)n++;});
    document.querySelector('.tl-empty').hidden=n>0;
  });});
})();

(function(){
  var jm=document.getElementById('journey'); if(!jm)return;
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){jm.classList.add('go');io.disconnect();}},{threshold:.35});io.observe(jm);}else jm.classList.add('go');
  var pins=jm.querySelectorAll('.jm-pin');
  function pick(pl){
    var cur=jm.querySelector('.jm-pin.on'); var same=cur&&cur.dataset.place===pl;
    pins.forEach(function(p){p.classList.toggle('on',!same&&p.dataset.place===pl)});
    var v=same?'all':pl, n=0;
    document.querySelectorAll('#experience .tl-item').forEach(function(it){var ok=v==='all'||it.dataset.place===v;it.classList.toggle('hide',!ok);if(ok)n++;});
    var em=document.querySelector('.tl-empty'); if(em)em.hidden=n>0;
    document.querySelector('#experience .tl').scrollIntoView({behavior:'smooth',block:'start'});
  }
  pins.forEach(function(p){p.addEventListener('click',function(){pick(p.dataset.place)});
    p.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(p.dataset.place)}});});
  document.querySelectorAll('.tl-f[data-k="place"]').forEach(function(b){b.addEventListener('click',function(){
    pins.forEach(function(p){p.classList.toggle('on',p.dataset.place===b.dataset.v)});});});
})();

(function(){
  var items=[].slice.call(document.querySelectorAll('.tl-item'));
  if(!('IntersectionObserver' in window)){items.forEach(function(i){i.classList.add('in')});return;}
  var queue=[],t=null;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){queue.push(e.target);io.unobserve(e.target);}});
    queue.forEach(function(el,k){el.style.setProperty('--d',(k*0.09)+'s');el.classList.add('in');});
    queue=[];
  },{threshold:.15,rootMargin:'0px 0px -40px 0px'});
  items.forEach(function(i){io.observe(i)});
  var tl=document.querySelector('.tl');
  new MutationObserver(function(m){
    if(!m.some(function(x){return x.attributeName==='class'&&x.target.classList.contains('tl-item')&&x.oldValue&&(x.oldValue.indexOf('hide')>-1)!==x.target.classList.contains('hide')}))return;
    items.filter(function(i){return !i.classList.contains('hide')}).forEach(function(el,k){
      el.classList.add('in');el.classList.remove('refresh');void el.offsetWidth;el.style.animationDelay=(k*0.07)+'s';el.classList.add('refresh');});
  }).observe(tl,{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
})();

(function(){
  var ed=document.getElementById('ed'); if(!ed)return;
  function count(el,from,to,dur,dec){var t0=null;function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3);el.textContent=(from+(to-from)*e).toFixed(dec);if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
  function go(){ed.classList.add('go');
    ed.querySelectorAll('.ed-y').forEach(function(y,k){var to=+y.dataset.to;setTimeout(function(){count(y,to-12,to,1200,0)},k<2?150:500)});
    ed.querySelectorAll('[data-gpa]').forEach(function(g,k){setTimeout(function(){count(g,0,+g.dataset.gpa,1800,2)},400+k*350)});}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){go();io.disconnect()}},{threshold:.3});io.observe(ed)}else go();
})();

(function(){
  ['awg','stps','news'].forEach(function(id){var el=document.getElementById(id);if(!el)return;
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){el.classList.add('go');io.disconnect()}},{threshold:.2});io.observe(el)}else el.classList.add('go');});
  document.querySelectorAll('.aw').forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('flip')})});
})();

(function(){
  var lb=document.getElementById('lb'),img=document.getElementById('lb-img'),cap=document.getElementById('lb-cap'),num=document.getElementById('lb-n'),set=[],i=0;
  function show(){var b=set[i];img.src=b.dataset.src;img.alt=b.dataset.cap;cap.textContent=b.dataset.cap;num.textContent=set.length>1?(i+1)+' / '+set.length:'';
    lb.querySelectorAll('.lb-nav').forEach(function(n){n.hidden=set.length<2});var sc=lb.querySelector('.lb-scroll');sc.classList.remove('unroll');void sc.offsetWidth;sc.classList.add('unroll');var fc=lb.querySelector('figcaption');fc.style.animation='none';void fc.offsetWidth;fc.style.animation='';}
  document.querySelectorAll('.stp-th').forEach(function(b){b.addEventListener('click',function(){
    set=[].slice.call(document.querySelectorAll('.stp-th[data-g="'+b.dataset.g+'"]'));i=set.indexOf(b);lb.hidden=false;requestAnimationFrame(function(){lb.classList.add('open')});show();});});
  function close(){lb.classList.remove('open');setTimeout(function(){lb.hidden=true},250)}
  lb.querySelectorAll('[data-close]').forEach(function(x){x.addEventListener('click',close)});
  lb.querySelector('.lb-prev').addEventListener('click',function(){i=(i-1+set.length)%set.length;show()});
  lb.querySelector('.lb-next').addEventListener('click',function(){i=(i+1)%set.length;show()});
  document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight'&&set.length>1){i=(i+1)%set.length;show()}if(e.key==='ArrowLeft'&&set.length>1){i=(i-1+set.length)%set.length;show()}});
})();

(function(){
  document.querySelectorAll('.sy').forEach(function(sec){
  var stage=sec.querySelector('.sy-stage'),steps=[].slice.call(sec.querySelectorAll('.sy-step')),fill=sec.querySelector('.sy-fill'),wrap=sec.querySelector('.sy-steps');
  var ticking=false;
  function update(){ticking=false;
    var mid=window.innerHeight*0.5,cur=0;
    steps.forEach(function(st,k){var r=st.getBoundingClientRect();if(r.top<mid)cur=k;});
    steps.forEach(function(st,k){st.classList.toggle('on',k===cur)});
    if(stage.dataset.step!=String(cur))stage.dataset.step=cur;
    var r=wrap.getBoundingClientRect(),p=Math.min(Math.max((mid-r.top)/r.height,0),1);
    fill.style.height=(p*100)+'%';
    stage.style.setProperty('--sc',(0.94+0.06*Math.sin(p*Math.PI)).toFixed(3));
  }
  window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
  window.addEventListener('resize',update);update();
  });
})();

(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches; if(reduce)return;
  var secs=[].slice.call(document.querySelectorAll('section'));
  var done=new WeakSet();
  function upd(){var vh=innerHeight;
    secs.forEach(function(s){ if(done.has(s))return;
      var r=s.getBoundingClientRect(),p=(vh-r.top)/(Math.min(r.height,vh)*0.9+80);p=Math.max(0,Math.min(1,p));
      s.style.setProperty('--u',p.toFixed(3)); if(p>=1){done.add(s);s.style.setProperty('--u',1)} });
    document.querySelectorAll('section h2:not(.drawn)').forEach(function(h){if(h.getBoundingClientRect().top<vh*.85)h.classList.add('drawn')});
  }
  var t=false;addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(function(){t=false;upd()})}},{passive:true});
  addEventListener('resize',upd);upd();
})();

(function(){
  var st=document.getElementById('pg-stage'); if(!st)return;
  function land(){st.classList.remove('flying','leaving');st.classList.add('landed')}
  function arrive(){st.classList.remove('landed','leaving');void st.offsetWidth;st.classList.add('flying');setTimeout(land,2300)}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){arrive();io.disconnect()}},{threshold:.5});io.observe(st)}else land();
  var em=document.getElementById('ct-email'),send=document.getElementById('ct-send');
  [em,send].forEach(function(a){a.addEventListener('mouseenter',function(){if(st.classList.contains('landed'))st.classList.add('curious')});a.addEventListener('mouseleave',function(){st.classList.remove('curious')});});
  send.addEventListener('click',function(e){if(document.body.classList.contains('future'))return;e.preventDefault();var url=send.getAttribute('href');if(!st.classList.contains('leaving')){st.classList.remove('landed','curious','flying');void st.offsetWidth;st.classList.add('leaving');setTimeout(arrive,3600)}setTimeout(function(){location.href=url},1100)});
})();

(function(){
  var b=document.getElementById('pturn'),lab=document.getElementById('pturn-l'),busy=false;
  function setLabel(){lab.textContent=document.body.classList.contains('future')?'Back to papyrus':'Turn the page';}
  document.body.classList.remove('future');
  setLabel();
  function peel(){
    if(busy)return;busy=true;
    var toF=!document.body.classList.contains('future');
    var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function swap(){document.body.classList.toggle('future',toF);setLabel();
      var h=document.documentElement.scrollHeight;window.dispatchEvent(new Event('resize'));}
    if(reduce){swap();busy=false;return}
    var W=innerWidth,H=innerHeight,ov=document.createElement('div');ov.className='peel';
    var nw=document.createElement('div');nw.className='peel-new';
    nw.style.background=toF?'radial-gradient(ellipse at 20% 0%,rgba(120,80,255,.35),transparent 50%),radial-gradient(ellipse at 90% 40%,rgba(56,225,255,.22),transparent 50%),linear-gradient(rgba(110,200,255,.07) 1px,transparent 1px) 0 0/44px 44px,linear-gradient(90deg,rgba(110,200,255,.07) 1px,transparent 1px) 0 0/44px 44px,#06080f':'radial-gradient(ellipse at 50% 0%,rgba(255,252,242,.7),transparent 60%),repeating-linear-gradient(0deg,rgba(120,90,50,.04) 0 1px,transparent 1px 7px),#f7f1e3';
    var fl=document.createElement('div');fl.className='peel-flap';
    var D=Math.hypot(W,H)*1.6;fl.style.width=D+'px';
    fl.style.background=toF?'linear-gradient(180deg,rgba(60,40,15,.35),#e9dcc0 22%,#f7f1e3 45%,#d6c49e 80%,rgba(60,40,15,0))':'linear-gradient(180deg,rgba(0,0,0,.5),#0e1424 22%,#1a2440 45%,#38e1ff 52%,#0b1222 80%,rgba(0,0,0,0))';
    ov.appendChild(nw);ov.appendChild(fl);document.body.appendChild(ov);
    var T=W+H,dur=1100,t0=null;
    function ease(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2}
    function frame(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/dur,1),t=ease(p)*T*1.02;
      var pts=[];if(t<=W)pts.push([W-t,0]);else{pts.push([0,0]);}
      pts.push([W,0]);pts.push([W,Math.min(t,H)]);
      if(t>H)pts.push([Math.max(H+W-t,0),H]);
      if(t>W)pts.push([0,Math.min(t-W,H)]);
      nw.style.clipPath='polygon('+pts.map(function(q){return q[0].toFixed(1)+'px '+q[1].toFixed(1)+'px'}).join(',')+')';
      // flap: strip along fold on the old-page side
      var cx=W-t/2,cy=t/2,off=55;
      var nxp=-Math.SQRT1_2,nyp=Math.SQRT1_2; // normal toward old side (down-left)
      var sx=cx-D/2*Math.SQRT1_2+nxp*0, sy=cy-D/2*Math.SQRT1_2;
      fl.style.transform='translate('+(sx)+'px,'+(sy)+'px) rotate(45deg) translateY(-6px)';
      fl.style.opacity=p<.97?1:(1-p)*30;
      if(p<1)requestAnimationFrame(frame);else{swap();nw.style.clipPath='none';setTimeout(function(){ov.style.transition='opacity .45s';ov.style.opacity='0';setTimeout(function(){ov.remove();busy=false},480)},60)}}
    requestAnimationFrame(frame);
  }
  b.addEventListener('click',peel);
})();

(function(){
  var links=[].slice.call(document.querySelectorAll('nav a[data-sec]'));
  var secs=links.map(function(a){return document.getElementById(a.dataset.sec)});
  function spy(){var y=innerHeight*0.35,cur=null;
    secs.forEach(function(s,k){if(s&&s.getBoundingClientRect().top<=y)cur=k});
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=secs.length-1;
    links.forEach(function(a,k){a.classList.toggle('on',k===cur)});
    var on=links[cur],ul=on&&on.closest('ul');
    if(on&&ul&&ul.scrollWidth>ul.clientWidth+2&&on!==spy.last){spy.last=on;ul.scrollTo({left:on.offsetLeft-ul.clientWidth/2+on.offsetWidth/2,behavior:'smooth'})}}
  var t=false;addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(function(){t=false;spy()})}},{passive:true});
  addEventListener('resize',spy);spy();
})();

(function(){var st=document.querySelector('.ab-stage'),sec=document.getElementById('about');if(!st||!sec)return;
 function chk(){if(st.classList.contains('drawn'))return;if(sec.getBoundingClientRect().top<innerHeight*0.22){st.classList.add('drawn');removeEventListener('scroll',chk)}}
 addEventListener('scroll',chk,{passive:true});chk();})();

(function(){var st=document.querySelector('.ab-stage');if(!st)return;var cur=-1;
 function sync(){var k=st.classList.contains('drawn')?(+st.dataset.step||0):-1;if(k===cur)return;cur=k;
  st.querySelectorAll('.sv').forEach(function(g){g.classList.remove('on')});
  if(k<0)return;var g=st.querySelector('.sv[data-k="'+k+'"]');if(g){void g.getBoundingClientRect();requestAnimationFrame(function(){g.classList.add('on')})}}
 new MutationObserver(sync).observe(st,{attributes:true,attributeFilter:['data-step','class']});sync();})();

(function(){
  var tl=document.querySelector('#experience .tl-c'),out=document.getElementById('tl-yr');if(!tl||!out)return;
  var box=out.parentNode,ax=document.createElement('div');ax.className='tl-ax';ax.setAttribute('aria-hidden','true');tl.appendChild(ax);
  var wide=matchMedia('(min-width:1001px)'),hover=matchMedia('(hover:hover)').matches;
  var cur='',shown=null,timer=null,tick=false,my=null,A=[];
  function mo(v){if(v==='now'){var d=new Date();return d.getFullYear()*12+d.getMonth()}var p=v.split('-');return +p[0]*12+(+p[1]-1)}
  function yOf(m){if(!A.length)return 0;if(m>=A[0].m)return A[0].y;
    for(var i=1;i<A.length;i++)if(m>=A[i].m){var a=A[i-1],b=A[i];return a.y+(b.y-a.y)*(a.m-m)/(a.m-b.m)}
    var a=A[A.length-2]||A[0],b=A[A.length-1],k=a.m===b.m?12:(b.y-a.y)/(a.m-b.m);return b.y+k*(b.m-m)}
  function mOf(y){if(y<=A[0].y)return A[0].m;
    for(var i=1;i<A.length;i++)if(y<=A[i].y){var a=A[i-1],b=A[i];return a.m-(a.m-b.m)*(y-a.y)/(b.y-a.y)}
    var a=A[A.length-2]||A[0],b=A[A.length-1],k=a.m===b.m?12:(b.y-a.y)/(a.m-b.m);return b.m-(y-b.y)/k}
  function count(to){clearTimeout(timer);
    if(shown===null||shown===to){shown=to;out.textContent=to;return;}
    shown+=to>shown?1:-1;out.textContent=shown;timer=setTimeout(function(){count(to)},110);}
  function layout(){
    var r=tl.getBoundingClientRect(),all=[].slice.call(tl.querySelectorAll('.tl-item')).filter(function(it){return it.offsetParent||it.dataset.type==='edu'});
    var exp=all.filter(function(it){return it.offsetParent&&(!wide.matches||(it.dataset.type!=='edu'&&!it.dataset.span))}),edu=all.filter(function(it){return it.dataset.type==='edu'}),spans=all.filter(function(it){return it.dataset.span&&it.offsetParent});
    A=exp.map(function(it){var d=it.querySelector('.tl-dot').getBoundingClientRect();return{m:mo(it.dataset.s),y:d.top+d.height/2-r.top}});
    ax.innerHTML='';var top=A.length?A[0].y:0,bot=A.length?A[A.length-1].y:0;
    if(wide.matches&&A.length){
      var firstS=Infinity,firstB=0;
      edu.forEach(function(it){var es=mo(it.dataset.s),ee=mo(it.dataset.e),y1=Infinity,y2=-Infinity,minS=Infinity;
        exp.forEach(function(x){var xs=mo(x.dataset.s),xe=mo(x.dataset.e);if(xs<=ee&&xe>=es){var q=x.getBoundingClientRect();y1=Math.min(y1,q.top-r.top);y2=Math.max(y2,q.bottom-r.top);minS=Math.min(minS,xs)}});
        if(y1===Infinity){y1=yOf(ee);y2=yOf(es)}else if(es<minS)y2+=60;
        it.style.top=y1+'px';it.style.minHeight=Math.max(y2-y1,120)+'px';bot=Math.max(bot,y2);if(es<firstS){firstS=es;firstB=y2}
        var b=document.createElement('div');b.className='tl-band';b.style.cssText='left:var(--ax);top:'+y1+'px;height:'+(y2-y1)+'px';b.style.background='color-mix(in srgb,'+getComputedStyle(it).getPropertyValue('--c').trim()+' 38%,transparent)';ax.appendChild(b);});
      spans.forEach(function(it){var ee=mo(it.dataset.e),y1=null;
        exp.forEach(function(x){if(y1===null&&mo(x.dataset.e)===ee){y1=x.getBoundingClientRect().top-r.top}});
        if(y1===null)y1=yOf(ee);var y2=Math.max(firstB-50,y1+120);
        it.style.top=y1+'px';it.style.minHeight=(y2-y1)+'px';bot=Math.max(bot,y2);});
      var y0=Math.floor(mOf(bot)/12),y9=Math.floor(A[0].m/12);
      for(var Y=y9;Y>=y0;Y--){var ty=yOf(Y*12);if(Y===y9)continue;var t=document.createElement('div');t.className='tl-tick';t.style.cssText='left:var(--ax);top:'+ty+'px';t.innerHTML='<b>'+(Y)+'</b>';ax.appendChild(t);}
      var need=bot+40;tl.style.minHeight=need+'px';
    }else{edu.concat(spans).forEach(function(it){it.style.top='';it.style.minHeight=''});tl.style.minHeight='';}
    tl.style.setProperty('--l0',top+'px');tl.style.setProperty('--lh',(bot-top)+'px');
    return {r:r,top:top,bot:bot};}
  function upd(){tick=false;if(!A.length&&!tl.querySelector('.tl-item'))return;
    var L=layout();if(!A.length)return;var TOP=innerWidth>760?84:100;
    var y=Math.min(Math.max((my!==null?my:TOP+17)-L.r.top,L.top),L.bot);
    box.style.transform='translateY('+(y-17)+'px)';
    var Y=Math.floor(mOf(y)/12),v=(y<=L.top+2)?'Now':String(Y);
    if(v===cur)return;cur=v;if(v==='Now'){clearTimeout(timer);shown=Math.floor(A[0].m/12);out.textContent='Now';}else count(Y);}
  function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
  if(hover){tl.addEventListener('mousemove',function(e){my=e.clientY;req()});tl.addEventListener('mouseleave',function(){my=null;req()});}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
  if('ResizeObserver' in window)new ResizeObserver(req).observe(tl);
  document.addEventListener('click',function(){setTimeout(req,420)});upd();
})();
