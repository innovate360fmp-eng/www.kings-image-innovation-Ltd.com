// ===== Site settings =====
// To switch registration and the student portal to the Supabase portal (see README), set this to "portal.html"
var PORTAL_URL="";
if(PORTAL_URL){document.querySelectorAll('a[href="#ltp-register"]').forEach(function(a){a.href=PORTAL_URL+"#register"})}
// ===== Picture loader: puts the pictures from media.js into the page =====
(function(){var M=window.MEDIA||{},d=document;
function u(k){return M[k]||k}
d.querySelectorAll("img[data-m]:not([data-f27])").forEach(function(i){i.src=u(i.getAttribute("data-m"))});
d.querySelectorAll("[data-poster]").forEach(function(v){v.poster=u(v.getAttribute("data-poster"))});
d.querySelectorAll("[data-b]").forEach(function(f){f.style.setProperty("--b","url("+u(f.getAttribute("data-b"))+")")});
d.querySelectorAll("img[data-f27]").forEach(function(i){var t=new Image();t.onload=function(){i.src=i.dataset.f27;i.hidden=false};t.onerror=function(){i.src=u(i.dataset.m);i.hidden=false;if(i.nextElementSibling)i.nextElementSibling.hidden=false};t.src=i.dataset.f27})})();
// ===== Site code =====
var P=document.querySelectorAll('.page'),L=document.querySelectorAll('nav a');
function go(){var h=(location.hash||'#home').slice(1),f=false;
P.forEach(function(p){var o=p.dataset.p===h;p.classList.toggle('on',o);if(o)f=true});
if(!f){h='home';P[0].classList.add('on')}
L.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+h)});window.scrollTo(0,0)}
addEventListener('hashchange',go);go();
document.querySelectorAll('form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
var b=[];new FormData(f).forEach(function(v,k){b.push(k+': '+v)});
location.href='mailto:kingsimageinnovationltd@gmail.com?subject='+encodeURIComponent(f.dataset.mail)+'&body='+encodeURIComponent(b.join('\n'))})});
;
(function(){var d=document,r=d.documentElement;
function cur(){return r.dataset.theme||"dark"}
var tg=d.getElementById("tg");function ic(){var k=cur()==="dark";tg.textContent=k?"\u2600":"\u263E";tg.setAttribute("aria-pressed",k)}
tg.onclick=function(){var n=cur()==="dark"?"light":"dark";r.dataset.theme=n;try{localStorage.setItem("th",n)}catch(e){}ic()};ic();
var pg=d.getElementById("pg");addEventListener("scroll",function(){var m=r.scrollHeight-innerHeight;pg.style.width=(m>0?scrollY/m*100:0)+"%"},{passive:true});
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1});
d.querySelectorAll(".c,.steps li,.tl>div").forEach(function(x){x.classList.add("rv");io.observe(x)})}
function cnt(){d.querySelectorAll(".page.on .n").forEach(function(e){var t=+e.dataset.to,f=+e.dataset.from||0,s=null;function st(ts){s=s||ts;var p=Math.min((ts-s)/1200,1);e.textContent=Math.round(f+(t-f)*p);if(p<1)requestAnimationFrame(st)}requestAnimationFrame(st)})}
cnt();addEventListener("hashchange",cnt);
var lb=d.getElementById("lb"),li=d.getElementById("lbi"),lc=d.getElementById("lbc"),list=[],ix=0;
function show(i){ix=(i+list.length)%list.length;var f=list[ix],m=f.querySelector("img");li.src=m.src;li.alt=m.alt;lc.textContent=f.querySelector("figcaption").textContent}
function close(){lb.classList.remove("on")}
function open(f){list=[].filter.call(d.querySelectorAll(".mg figure"),function(x){return!x.hidden});show(list.indexOf(f));lb.classList.add("on")}
d.querySelectorAll(".mg figure").forEach(function(f){f.onclick=function(){open(f)};f.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open(f)}}});
d.querySelectorAll(".chip").forEach(function(c){c.onclick=function(){d.querySelectorAll(".chip").forEach(function(x){x.classList.toggle("on",x===c)});d.querySelectorAll(".mg figure").forEach(function(f){f.hidden=c.dataset.f!=="all"&&f.dataset.c!==c.dataset.f})}});
d.getElementById("lbx").onclick=close;d.getElementById("lbp").onclick=function(){show(ix-1)};d.getElementById("lbn").onclick=function(){show(ix+1)};
lb.onclick=function(e){if(e.target===lb)close()};addEventListener("hashchange",close);
addEventListener("keydown",function(e){if(!lb.classList.contains("on"))return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(ix-1);if(e.key==="ArrowRight")show(ix+1)});
var tx=0;lb.addEventListener("touchstart",function(e){tx=e.touches[0].clientX},{passive:true});lb.addEventListener("touchend",function(e){var x=e.changedTouches[0].clientX-tx;if(Math.abs(x)>50)show(ix+(x<0?1:-1))});
})();
;
(function(){var d=document,K="ltpStudent",mem=null,ok=false;
try{ok=sessionStorage.getItem("ltpOk")==="1"}catch(e){}
function $(i){return d.getElementById(i)}
function fb(s){var n=5381;for(var i=0;i<s.length;i++)n=((n<<5)+n+s.charCodeAt(i))|0;return"f"+n}
function hs(s){return new Promise(function(res){try{if(window.crypto&&crypto.subtle){crypto.subtle.digest("SHA-256",new TextEncoder().encode("ltp:"+s)).then(function(b){res([].map.call(new Uint8Array(b),function(x){return("0"+x.toString(16)).slice(-2)}).join(""))},function(){res(fb(s))})}else res(fb(s))}catch(e){res(fb(s))}})}
d.querySelectorAll("[data-prog]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();$("rp").value=a.dataset.prog;if(PORTAL_URL)location.href=PORTAL_URL+"#register";else location.hash="#ltp-register"})});
d.querySelectorAll("video[data-t]").forEach(function(v){v.addEventListener("click",function(){v.muted=!v.muted});var p=v.play();if(p&&p.catch)p.catch(function(){})});
function load(){try{return JSON.parse(localStorage.getItem(K)||"null")||mem}catch(e){return mem}}
function esc(s){var x=d.createElement("div");x.textContent=s||"\u2014";return x.innerHTML}
function wa(s){return"https://wa.me/2349044827247?text="+encodeURIComponent(["Hello King\u2019s Image, I want to register for LTP Academy.","Student ID: "+s.id,"Name: "+s.name,"Age: "+s.age,"Phone: "+s.phone,"Programme: "+s.programme,"Format: "+s.format].join("\n"))}
function render(){var s=load();$("pe").hidden=!!s;$("lf").hidden=!(s&&!ok);$("pf").hidden=!(s&&ok);if(!(s&&ok))return;
$("pph").src=s.photo||"";$("pph").hidden=!s.photo;$("pn").textContent=s.name;$("pid").textContent=s.id;
var r=[["Programme",s.programme],["Format",s.format],["Age",s.age],["Phone",s.phone],["Email",s.email],["Parent or guardian",s.guardian],["Registered",s.date],["Status","Pending confirmation. Send your details on WhatsApp so we can confirm your place."],["NIN","Not collected online. Bring it to the office."]];
$("pt").innerHTML=r.map(function(x){return"<tr><th>"+x[0]+"</th><td>"+esc(x[1])+"</td></tr>"}).join("");$("pw").href=wa(s)}
function photo(f){return new Promise(function(res){if(!f||!f.size)return res("");var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var c=d.createElement("canvas");c.width=240;c.height=300;var x=c.getContext("2d"),k=Math.max(240/im.width,300/im.height),w=im.width*k,h=im.height*k;x.drawImage(im,(240-w)/2,(300-h)/2,w,h);res(c.toDataURL("image/jpeg",.8))};im.onerror=function(){res("")};im.src=r.result};r.onerror=function(){res("")};r.readAsDataURL(f)})}
$("ph").addEventListener("change",function(){var f=this.files[0];if(!f){$("prev").hidden=true;$("phn").textContent="";return}$("prev").src=URL.createObjectURL(f);$("prev").hidden=false;$("phn").textContent=f.name});
var f=$("rf");f.addEventListener("submit",function(e){e.preventDefault();var fd=new FormData(f),p1=$("pn1").value,p2=$("pn2").value,er=$("rerr");
if(!/^\d{4,6}$/.test(p1)){er.textContent="Your PIN must be 4 to 6 digits.";er.hidden=false;return}
if(p1!==p2){er.textContent="The two PINs do not match.";er.hidden=false;return}er.hidden=true;
Promise.all([photo(fd.get("photo")),hs(p1)]).then(function(v){var a=new Uint32Array(1);crypto.getRandomValues(a);
var s={id:"LTP-"+new Date().getFullYear()+"-"+a[0].toString(36).toUpperCase().slice(0,5),name:fd.get("Full name"),age:fd.get("Age"),phone:fd.get("Phone"),email:fd.get("Email"),guardian:fd.get("Parent or guardian"),programme:fd.get("Programme"),format:fd.get("Format"),photo:v[0],pin:v[1],date:new Date().toLocaleDateString("en-GB")};
mem=s;ok=true;try{sessionStorage.setItem("ltpOk","1")}catch(x){}var sv=true;try{localStorage.setItem(K,JSON.stringify(s))}catch(x){sv=false}
$("cid").textContent=s.id;$("cw").href=wa(s);$("cn").hidden=sv;$("res").classList.add("on");f.reset();$("prev").hidden=true;$("phn").textContent="";render();$("res").scrollIntoView({behavior:"smooth",block:"start"})})});
$("lf").addEventListener("submit",function(e){e.preventDefault();var s=load();if(!s)return;
hs($("lp").value).then(function(x){if(x===s.pin&&$("li").value.trim().toUpperCase()===s.id){ok=true;try{sessionStorage.setItem("ltpOk","1")}catch(y){}$("lerr").hidden=true;$("lp").value="";render()}else $("lerr").hidden=false})});
$("po").addEventListener("click",function(){ok=false;try{sessionStorage.removeItem("ltpOk")}catch(e){}render()});
$("pc").addEventListener("click",function(){ok=false;mem=null;try{localStorage.removeItem(K);sessionStorage.removeItem("ltpOk")}catch(e){}$("res").classList.remove("on");render()});
addEventListener("hashchange",render);render()})();
;
(function(){var d=document,ad=d.getElementById("adp"),v=d.getElementById("adv"),src=d.querySelector("video[controls]");if(!ad||!v||!src)return;
function open(){v.src=src.getAttribute("src");ad.hidden=false;var p=v.play();if(p&&p.catch)p.catch(function(){});d.getElementById("adx").focus()}
function close(){ad.hidden=true;v.pause();v.removeAttribute("src");v.load()}
d.getElementById("adx").onclick=close;d.getElementById("adr").addEventListener("click",close);
ad.addEventListener("click",function(e){if(e.target===ad)close()});
v.addEventListener("click",function(){v.muted=!v.muted});
addEventListener("keydown",function(e){if(e.key==="Escape"&&!ad.hidden)close()});
setTimeout(open,600)})();

;(function(){var car=document.getElementById("car");if(!car)return;
var ct=car.querySelector(".ct"),n=ct.children.length,i=0,t=null,D=4500,cc=document.getElementById("cc"),pb=document.getElementById("cpb"),paused=false,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function prog(){pb.style.transition="none";pb.style.width="0";if(reduce||paused)return;void pb.offsetWidth;pb.style.transition="width "+D+"ms linear";pb.style.width="100%"}
function go(k){i=(k+n)%n;ct.style.transform="translateX(-"+i*100+"%)";cc.textContent=(i+1)+" / "+n;prog()}
function stop(){clearTimeout(t)}
function start(){stop();if(reduce||paused||document.hidden)return;t=setTimeout(function(){go(i+1);start()},D)}
function act(k){go(k);start()}
car.querySelector(".cprev").onclick=function(){act(i-1)};car.querySelector(".cnext").onclick=function(){act(i+1)};
car.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse"){paused=true;stop();prog()}});
car.addEventListener("pointerleave",function(e){if(e.pointerType==="mouse"){paused=false;go(i);start()}});
var x0=0;car.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;stop()},{passive:true});
car.addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)act(i+(d<0?1:-1));else{go(i);start()}});
car.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")act(i-1);if(e.key==="ArrowRight")act(i+1)});
document.addEventListener("visibilitychange",function(){document.hidden?stop():(go(i),start())});
go(0);start()})();
