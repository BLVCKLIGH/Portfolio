/* ====== EDIT THIS DATA FIRST ====== */
const SKILLS=[["HTML",90],["CSS",85],["JavaScript",75],["React.js / Next.js",60],["Python",65],["UI/UX Design",70]];
const OTHER=["Git & GitHub","Responsive design","REST APIs","Figma","SQL basics"];
const PROJECTS=[
 {t:"Food Delivery System",e:"🍔",d:"Responsive ordering site with cart, filters and checkout validation.",tech:"HTML, CSS, JavaScript",gh:"#",live:"#"},
 {t:"Multi-Vendor Marketplace",e:"🛍️",d:"Marketplace with vendor stores, product pages and a shared cart.",tech:"HTML, CSS, JavaScript",gh:"#",live:"#"},
 {t:"Personal Portfolio",e:"💼",d:"This site: responsive, themeable and form-validated.",tech:"HTML, CSS, JavaScript",gh:"#",live:"#"},
 {t:"[Project 4]",e:"🧩",d:"[Describe the problem it solves and what you learned.]",tech:"[Tech used]",gh:"#",live:"#"}];
const TIMELINE=[
 {t:"BSc Honours in Information Technology",s:"Richfield Graduate Institute of Technology | [Years]",d:"[Key modules or focus areas.]"},
 {t:"Web Development Intern",s:"Sqrock IT Solutions | [Dates]",d:"[Projects completed and skills gained in Phase 1 and Phase 2.]"},
 {t:"[Certification or workshop]",s:"[Provider] | [Year]",d:"[What you learned.]"}];
/* ================================== */

const $=(s,r=document)=>r.querySelector(s);
$("#skillList").innerHTML=SKILLS.map(([n,p])=>`<div class="skill"><div class="row"><span>${n}</span><span>${p}%</span></div><div class="track" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${n}"><div class="fill" data-w="${p}"></div></div></div>`).join("");
$("#skillTags").innerHTML=OTHER.map(o=>`<span>${o}</span>`).join("");
$("#projGrid").innerHTML=PROJECTS.map(p=>`<article class="card"><div class="shot" aria-hidden="true">${p.e}</div><div class="body"><h3>${p.t}</h3><p>${p.d}</p><p><b>Tech:</b> ${p.tech}</p><div class="links"><a href="${p.gh}" target="_blank" rel="noopener">GitHub</a><a href="${p.live}" target="_blank" rel="noopener">Live demo</a></div></div></article>`).join("");
$("#timeline").innerHTML=TIMELINE.map(x=>`<div><h3>${x.t}</h3><small>${x.s}</small><p style="color:var(--muted)">${x.d}</p></div>`).join("");
$("#yr").textContent=new Date().getFullYear();

/* skill bars animate once when scrolled into view */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.width=e.target.dataset.w+"%";io.unobserve(e.target)}}),{threshold:.4});
document.querySelectorAll(".fill").forEach(b=>io.observe(b));

/* mobile menu */
$("#menuBtn").onclick=()=>$("#nav").classList.toggle("open");
$("#nav").onclick=e=>{if(e.target.tagName=="A")$("#nav").classList.remove("open")};

/* theme toggle (remembers choice) */
function setTheme(t){document.documentElement.dataset.theme=t;$("#theme").textContent=t=="dark"?"Light mode":"Dark mode";try{localStorage.setItem("pf_theme",t)}catch(e){}}
let saved=null;try{saved=localStorage.getItem("pf_theme")}catch(e){}
setTheme(saved||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
$("#theme").onclick=()=>setTheme(document.documentElement.dataset.theme=="dark"?"light":"dark");

/* contact form validation (front-end only) */
$("#contactForm").onsubmit=e=>{
  e.preventDefault();
  const v={cn:$("#cn").value.trim(),ce:$("#ce").value.trim(),cs:$("#cs").value.trim(),cm:$("#cm").value.trim()};
  const err={};
  if(v.cn.length<2)err.cn="Enter your name.";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.ce))err.ce="Enter a valid email address.";
  if(v.cs.length<3)err.cs="Enter a subject.";
  if(v.cm.length<10)err.cm="Write a message of at least 10 characters.";
  document.querySelectorAll("[data-e]").forEach(d=>d.textContent=err[d.dataset.e]||"");
  $("#sent").textContent="";
  if(Object.keys(err).length)return;
  $("#sent").textContent="Thanks "+v.cn+", your message is ready to send. Connect a service like Formspree to deliver it.";
  e.target.reset();
};
