document.querySelectorAll("[data-lang]").forEach(function(a){a.addEventListener("click",function(){try{localStorage.setItem("lang",a.dataset.lang)}catch(e){}})});
var f=document.getElementById("cf"),s=document.getElementById("cs");
if(f)f.addEventListener("submit",function(e){e.preventDefault();var b=f.querySelector("button");b.disabled=true;s.textContent=f.dataset.sending;
fetch(f.action,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}}).then(function(r){if(!r.ok)throw 0;f.reset();s.textContent=f.dataset.ok}).catch(function(){s.textContent=f.dataset.error}).then(function(){b.disabled=false})});
