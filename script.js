document.getElementById("year").textContent=new Date().getFullYear();
const box=document.getElementById("lightbox"),photo=document.getElementById("largephoto");let prior=null;
document.querySelectorAll("[data-photo]").forEach(b=>b.addEventListener("click",()=>{prior=document.activeElement;photo.src=b.dataset.photo;photo.alt=b.querySelector("img").alt;box.hidden=false;document.querySelector(".close").focus()}));
function closePhoto(){box.hidden=true;photo.removeAttribute("src");if(prior)prior.focus()}
document.querySelector(".close").addEventListener("click",closePhoto);
box.addEventListener("click",e=>{if(e.target===box)closePhoto()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!box.hidden)closePhoto()});
const enquiryForm=document.getElementById("enquiry-form");
if(enquiryForm){
 const inDate=document.getElementById("checkin");
 const outDate=document.getElementById("checkout");
 const today=new Date(); const localToday=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
 inDate.min=localToday; outDate.min=localToday;
 inDate.addEventListener("change",()=>{outDate.min=inDate.value||localToday;if(outDate.value&&outDate.value<=inDate.value)outDate.value="";});
 enquiryForm.addEventListener("submit",event=>{
  event.preventDefault();
  if(!enquiryForm.reportValidity())return;
  const data=new FormData(enquiryForm);
  if(data.get("checkout")<=data.get("checkin")){outDate.setCustomValidity("Check-out must be after check-in.");outDate.reportValidity();outDate.setCustomValidity("");return;}
  const message=[
   "Hello Tirupati Cottage – S.M.A Illam, I would like to enquire about a stay.",
   "Check-in: "+data.get("checkin"),
   "Check-out: "+data.get("checkout"),
   "Guests: "+data.get("guests"),
   "Room preference: "+data.get("room"),
   "Additional details: "+(data.get("notes")||"None"),
   "Please confirm availability, room arrangement and current tariff."
  ].join("\\n");
  window.open("https://wa.me/918300103998?text="+encodeURIComponent(message),"_blank","noopener");
 });
}
