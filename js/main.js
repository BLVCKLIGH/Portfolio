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

  /* year */
  $("#yr").textContent=new Date().getFullYear();

  /* scroll reveal */
  var items=$$(".card,.proj,.timeline li,.edu-list li,.cert,.approach,.form");
  items.forEach(function(el){el.classList.add("rv")});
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
