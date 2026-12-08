(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var root=document.documentElement;

  /* theme */
  var tb=$("#themeBtn");
  function isDark(){var t=root.dataset.theme;return t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches}
  function sync(){tb.setAttribute("aria-pressed",isDark())}
  tb.addEventListener("click",function(){var n=isDark()?"light":"dark";root.dataset.theme=n;try{localStorage.setItem("theme",n)}catch(e){}sync()});
  sync();

  /* mobile menu */
  var mb=$("#menuBtn"),menu=$("#menu");
  function closeMenu(){menu.classList.remove("open");mb.setAttribute("aria-expanded","false")}
  mb.addEventListener("click",function(){var o=menu.classList.toggle("open");mb.setAttribute("aria-expanded",o)});
  $$("a",menu).forEach(function(a){a.addEventListener("click",closeMenu)});

  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- hero background slideshow (graduation photos) ---- */
  (function(){
    var slides=$$("#heroBg .slide"),box=$("#ssDots"),btn=$("#ssBtn"),hero=$("#home");
    if(!slides.length)return;
    var cur=0,timer=null,paused=false,visible=true,dots=[];
    function img(i){return slides[i].querySelector("img")}
    function load(i){var m=img(i);if(m&&m.dataset.src){m.src=m.dataset.src;m.removeAttribute("data-src")}}
    slides.forEach(function(_,n){var d=document.createElement("button");d.type="button";d.className="dotb"+(n?"":" on");d.setAttribute("aria-label","Show photo "+(n+1));d.addEventListener("click",function(){go(n);restart()});box.appendChild(d);dots.push(d)});
    function go(n){slides[cur].classList.remove("on");dots[cur].classList.remove("on");cur=(n+slides.length)%slides.length;load(cur);load((cur+1)%slides.length);slides[cur].classList.add("on");dots[cur].classList.add("on")}
    function stop(){clearInterval(timer);timer=null}
    function start(){stop();if(!paused&&visible&&!document.hidden)timer=setInterval(function(){go(cur+1)},6500)}
    function restart(){start()}
    btn.addEventListener("click",function(){paused=!paused;btn.setAttribute("aria-pressed",paused);btn.setAttribute("aria-label",paused?"Play background slideshow":"Pause background slideshow");start()});
    document.addEventListener("visibilitychange",start);
    if("IntersectionObserver" in window)new IntersectionObserver(function(es){visible=es[0].isIntersecting;start()},{threshold:.05}).observe(hero);
    window.addEventListener("load",function(){load(1)});
    start();
    /* gentle depth: the photo moves slower than the page */
    if(!reduce){var tick=false;window.addEventListener("scroll",function(){if(tick)return;tick=true;requestAnimationFrame(function(){var y=Math.min(window.scrollY*.18,120);$("#heroBg").style.transform="translate3d(0,"+y+"px,0)";tick=false})},{passive:true})}
  })();

  /* ---- 3D tilt on cards (mouse only, off for reduced motion) ---- */
  if(!reduce&&window.matchMedia("(hover: hover)").matches){
    $$(".tilt").forEach(function(el){
      var lift=el.classList.contains("hero-card")?0:-6,max=el.classList.contains("hero-card")?9:7;
      el.addEventListener("pointermove",function(e){
        if(e.pointerType==="touch")return;
        var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        el.style.transition="transform .08s linear,opacity .6s,box-shadow .2s";
        el.style.transform="perspective(900px) rotateY("+(x*max*2).toFixed(2)+"deg) rotateX("+(-y*max*2).toFixed(2)+"deg) translateY("+lift+"px)";
        el.style.setProperty("--gx",((x+.5)*100).toFixed(1)+"%");el.style.setProperty("--gy",((y+.5)*100).toFixed(1)+"%");
      });
      el.addEventListener("pointerleave",function(){el.style.transition="";el.style.transform=""});
    });
  }

  /* ---- draggable 3D cube ---- */
  (function(){
    var scene=$("#scene"),cube=$("#cube");if(!scene||!cube)return;
    var rx=-22,ry=30,vy=reduce?0:.32,drag=false,lx=0,ly=0,on=true,last=0;
    function draw(){cube.style.transform="rotateX("+rx+"deg) rotateY("+ry+"deg)"}
    scene.addEventListener("pointerdown",function(e){drag=true;lx=e.clientX;ly=e.clientY;scene.setPointerCapture(e.pointerId)});
    scene.addEventListener("pointermove",function(e){if(!drag)return;ry+=(e.clientX-lx)*.6;rx-=(e.clientY-ly)*.6;rx=Math.max(-80,Math.min(80,rx));lx=e.clientX;ly=e.clientY;draw()});
    ["pointerup","pointercancel"].forEach(function(t){scene.addEventListener(t,function(){drag=false})});
    function loop(t){if(on&&!drag&&vy){var dt=Math.min(40,t-(last||t));ry+=vy*dt/16.7;draw()}last=t;requestAnimationFrame(loop)}
    if("IntersectionObserver" in window)new IntersectionObserver(function(es){on=es[0].isIntersecting}).observe(scene);
    draw();requestAnimationFrame(loop);
  })();

  /* year */
  $("#yr").textContent=new Date().getFullYear();

  /* scroll reveal */
  var items=$$(".card,.timeline li,.edu-list li,.approach,.form"),fades=$$(".proj,.cert");
  items.forEach(function(el){el.classList.add("rv")});fades.forEach(function(el){el.classList.add("rvf")});items=items.concat(fades);
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
    items.forEach(function(el){io.observe(el)});
  }else{items.forEach(function(el){el.classList.add("in")})}

  /* certificate lightbox */
  var lb=$("#lightbox"),lbImg=$("#lbImg"),lbCap=$("#lbCap"),last=null;
  function openLb(b){last=b;lbImg.src=b.dataset.full;lbImg.alt=b.dataset.cap;lbCap.textContent=b.dataset.cap;lb.hidden=false;$("#lbClose").focus();document.body.style.overflow="hidden"}
  function closeLb(){lb.hidden=true;lbImg.removeAttribute("src");document.body.style.overflow="";if(last)last.focus()}
  $$(".cert").forEach(function(b){b.addEventListener("click",function(){openLb(b)})});
  $("#lbClose").addEventListener("click",closeLb);
  lb.addEventListener("click",function(e){if(e.target===lb)closeLb()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!lb.hidden)closeLb()});

  /* contact form: validates, then opens the visitor's email app */
  var f=$("#contactForm"),note=$("#formNote");
  function err(id,msg){var i=$("#"+id),s=$('.err[data-for="'+id+'"]');i.classList.toggle("invalid",!!msg);if(s)s.textContent=msg||"";return !msg}
  f.addEventListener("submit",function(e){
    e.preventDefault();
    var n=$("#cName").value.trim(),m=$("#cEmail").value.trim(),s=$("#cSubject").value.trim(),t=$("#cMsg").value.trim();
    var ok=err("cName",n?"":"Please enter your name.");
    ok=err("cEmail",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)?"":"Please enter a valid email address.")&&ok;
    ok=err("cMsg",t.length>=10?"":"Please write a message (at least 10 characters).")&&ok;
    if(!ok)return;
    var body="Hi Mulalo,\n\n"+t+"\n\nKind regards,\n"+n+"\n"+m;
    location.href="mailto:nechrendy@gmail.com?subject="+encodeURIComponent(s||"Portfolio enquiry from "+n)+"&body="+encodeURIComponent(body);
    note.textContent="Thanks, "+n+"! Your email app should open. If it doesn't, email nechrendy@gmail.com directly.";
  });
})();
