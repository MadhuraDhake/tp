const photos=[
 ["assets/photo1.jpg","Me being your personal backpack 😚"],
 ["assets/photo2.jpg","Perfectly placed under your chin🐣"],
 ["assets/photo3.jpg","Smiling widely causee m standing beside you 🫶🏻"],
 ["assets/photo4.jpg","Just us being us, somewhere in our own world 🤭(this sure was a caught momentt!)"],
 ["assets/photo5.jpg","First nightout together !!🤌🏻(mine was first waise bhi)"],
 ["assets/photo6.jpg","This made my heart jump so violently with joy"]
];
const songs=[
 ["Darkhaast","https://www.youtube.com/watch?v=LMnJp_dSdnw"],
 ["In Dino","https://www.youtube.com/watch?v=P7JyrhGnjhg"],
 ["Abhi Na Jao Chhod Kar","https://www.youtube.com/watch?v=mfEQgoVi7P4"],
 ["Kuch Na Kaho","https://www.youtube.com/watch?v=hH79321JJQ0"],
 ["Tere Bina","https://www.youtube.com/watch?v=9JDSGhhiOwI"],
 ["Agar Tum Saath Ho","https://www.youtube.com/watch?v=sK7riqg2mr4"],
 ["Vatevari Mogra","https://www.youtube.com/watch?v=twMWmXp9mu4"],
 ["Iktara","https://www.youtube.com/watch?v=fSS_R91Nimw"],
 ["Hum Tere Pyar Mein","https://www.youtube.com/watch?v=7fsme4Nn6yw"],
 ["Bade Achhe Lagte Hain","https://www.youtube.com/watch?v=eaiZ25dIDUk"],
 ["Halka Halka","https://www.youtube.com/watch?v=nZhLM-FeV9A"]
];
let i=0;
const img=document.getElementById("mainPhoto"), cap=document.getElementById("caption");
const dots=document.getElementById("dots"), thumbs=document.getElementById("thumbs");
function render(){img.src=photos[i][0];cap.textContent=photos[i][1];dots.innerHTML="";thumbs.innerHTML="";
 photos.forEach((p,n)=>{let d=document.createElement("span");d.className="dot "+(n===i?"active":"");d.onclick=()=>{i=n;render()};dots.appendChild(d);
 let t=document.createElement("img");t.className="thumb "+(n===i?"active":"");t.src=p[0];t.onclick=()=>{i=n;render()};thumbs.appendChild(t)});
}
render();
document.getElementById("prev").onclick=()=>{i=(i+photos.length-1)%photos.length;render()};
document.getElementById("next").onclick=()=>{i=(i+1)%photos.length;render()};
document.getElementById("wishBtn").onclick=()=>{document.getElementById("toast").classList.add("show");setTimeout(()=>document.getElementById("toast").classList.remove("show"),2200);document.querySelector(".gallery").scrollIntoView({behavior:"smooth"})};
document.getElementById("letterBtn").onclick=()=>{document.getElementById("letter").classList.toggle("open");document.getElementById("letterBtn").textContent=document.getElementById("letter").classList.contains("open")?"💗 Close my letter":"💌 Open with love!"};
songs.forEach(([name,url])=>{let d=document.createElement("div");d.className="song";d.innerHTML=`<span>🎧 ${name}</span><a href="${url}" target="_blank" rel="noopener">Play on YouTube ♫</a>`;document.getElementById("songList").appendChild(d)});

const reasons = [
 ["You See Me","You make me feel heard, valued, and loved, in a way that makes me feel like I truly matter to you. 🫶"],
 ["You Understand Me","You understand me without me having to say things over and over again. 🤍"],
 ["Your Beautiful Heart","You have such a beautiful heart, Aaditya. The way you care, understand, and love so genuinely is something I truly adore about you. 🤍"],
 ["You Just Know","The way you understand the noises in my head without me ever having to say it out loud. 🤍"],
 ["You Make Everything Fun","You are a perfect mix: You know when to be serious, when to be silly, and how to make everything more fun."],
 ["When It's You","Being around you brings me a kind of comfort I can’t explain. Somehow, you make everything else feel less important."]
];

const wheelEl = document.getElementById("wheel");
const spinBtn = document.getElementById("spinBtn");
const popup = document.getElementById("reasonPopup");
let wheelRotation = 0;
let spinning = false;
let previousChoice = -1;

function confettiBurst(){
  const colors=["#a80d3d","#e5a2b7","#f4c4d0","#fff","#8f3154"];
  for(let n=0;n<34;n++){
    const p=document.createElement("span");
    p.className="confetti";
    p.style.background=colors[n%colors.length];
    p.style.setProperty("--dx",(Math.random()*360-180)+"px");
    p.style.setProperty("--dy",(Math.random()*300-100)+"px");
    p.style.left=(50+Math.random()*4-2)+"%";
    p.style.top="42%";
    document.body.appendChild(p);
    setTimeout(()=>p.remove(),1100);
  }
}

function spinWheel(){
  if(spinning) return;
  spinning=true;
  spinBtn.disabled=true;

  let choice=Math.floor(Math.random()*6);
  if(choice===previousChoice) choice=(choice+1)%6;
  previousChoice=choice;

  // Exact geometry:
  // slice 0 center = 30°, slice 1 = 90°, ..., slice 5 = 330°.
  // The pointer is at 0°/12 o'clock. Rotate the chosen center to 0°.
  const chosenCenter=choice*60+30;
  const current=((wheelRotation%360)+360)%360;
  let finalDelta=(-chosenCenter-current+360)%360;

  // At least 7 full rotations, then the exact alignment.
  wheelRotation += 360*7 + finalDelta;

  wheelEl.classList.add("spinning");
  wheelEl.style.transform=`rotate(${wheelRotation}deg)`;

  setTimeout(()=>{
    // The wheel has landed on the center of the selected slice.
    document.getElementById("popupTitle").textContent=reasons[choice][0];
    document.getElementById("popupText").textContent=reasons[choice][1];
    popup.classList.remove("show");
    void popup.offsetWidth;
    popup.classList.add("show");
    confettiBurst();
    spinning=false;
    spinBtn.disabled=false;
  },4900);
}

spinBtn.addEventListener("click",spinWheel);
document.getElementById("closeReason").addEventListener("click",()=>popup.classList.remove("show"));
