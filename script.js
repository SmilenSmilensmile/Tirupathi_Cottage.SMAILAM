document.getElementById("year").textContent=new Date().getFullYear();
const box=document.getElementById("lightbox"),photo=document.getElementById("largephoto");let prior=null;
document.querySelectorAll("[data-photo]").forEach(b=>b.addEventListener("click",()=>{prior=document.activeElement;photo.src=b.dataset.photo;photo.alt=b.querySelector("img").alt;box.hidden=false;document.querySelector(".close").focus()}));
function closePhoto(){box.hidden=true;photo.removeAttribute("src");if(prior)prior.focus()}
document.querySelector(".close").addEventListener("click",closePhoto);
box.addEventListener("click",e=>{if(e.target===box)closePhoto()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!box.hidden)closePhoto()});