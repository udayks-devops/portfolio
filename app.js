// Loader
window.onload=()=>{
  setTimeout(()=>document.getElementById("loader").style.display="none",1200);
};

// Skill Animation
const skillObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.style.width=entry.target.dataset.width+"%";
    }
  });
});
document.querySelectorAll(".fill").forEach(bar=>skillObserver.observe(bar));

// Project Filter
document.querySelectorAll(".filter button").forEach(btn=>{
  btn.onclick=()=>{
    document.querySelector(".filter .active").classList.remove("active");
    btn.classList.add("active");
    let filter=btn.dataset.filter;
    document.querySelectorAll(".grid .card").forEach(card=>{
      card.style.display=(filter=="all"||card.classList.contains(filter))?"block":"none";
    });
  };
});

// Scroll Animation
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add("show"); });
});
document.querySelectorAll(".card").forEach(card=>observer.observe(card));

// Dark Mode
const toggle=document.querySelector(".toggle");
toggle.onclick=()=>{
  document.body.classList.toggle("light");
  toggle.textContent=document.body.classList.contains("light")?"🌞":"🌙";
};
const chatBody = document.getElementById("chat-body");
const chatInput = document.getElementById("chat-input");

chatInput.addEventListener("keypress",e=>{
  if(e.key==="Enter"){
    let msg = chatInput.value;
    chatBody.innerHTML += `<div><b>You:</b> ${msg}</div>`;
    chatBody.innerHTML += `<div><b>Bot:</b> I'm Uday K S — a Computer Science student passionate about Web Development & AI 🚀</div>`;
    chatInput.value="";
    chatBody.scrollTop = chatBody.scrollHeight;
  }
});
function openCert(img){
  document.getElementById("cert-modal").style.display="flex";
  document.getElementById("cert-img").src = img;
}

function closeCert(){
  document.getElementById("cert-modal").style.display="none";
}