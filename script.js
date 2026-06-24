const yesBtn = document.getElementById("yesBtn");

const noBtn = document.getElementById("noBtn");

const result = document.getElementById("result");

yesBtn.addEventListener("click",()=>{

result.innerHTML=
"❤️ YAYYYY ❤️<br>Forever begins with us 💍🥹";

for(let i=0;i<30;i++){

let heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="🌹";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=
(3+Math.random()*3)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},5000);

}

});

noBtn.addEventListener("mouseover",()=>{

let x=Math.random()*300-150;

let y=Math.random()*200-100;

noBtn.style.transform=
`translate(${x}px,${y}px)`;

});