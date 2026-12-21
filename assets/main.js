(function(){
var y=document.getElementById("yr");if(y)y.textContent=new Date().getFullYear();
var b=document.querySelector(".burger"),m=document.getElementById("menu");
if(b)b.addEventListener("click",function(){var o=m.classList.toggle("open");b.setAttribute("aria-expanded",o)});
var f=document.getElementById("cf");if(!f)return;var s=document.getElementById("status");
f.addEventListener("submit",function(e){e.preventDefault();var ok=true;
f.querySelectorAll("[required]").forEach(function(i){var v=i.type==="checkbox"?i.checked:i.value.trim();
if(!v||(i.type==="email"&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value))){i.classList.add("invalid");ok=false}else i.classList.remove("invalid")});
if(!ok){s.textContent="Please complete all required fields.";return}
if(f.action.indexOf("YOUR_FORM_ID")>-1){s.textContent="Form not configured yet. See README.";return}
s.textContent="Sending...";
fetch(f.action,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}}).then(function(r){
if(r.ok){f.reset();s.textContent="Thank you. Your message has been sent."}else throw 0}).catch(function(){s.textContent="Something went wrong. Please email us directly."})})})();