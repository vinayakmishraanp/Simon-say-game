let gameSeq=[];
let userSeq=[];

let h2=document.querySelector("h2");
let h3=document.querySelector("h3");
let btns=["green","red","yellow","purple"];
let btnAll=document.querySelectorAll(".btn");

let started=false;
let level=0;

document.addEventListener("keypress",function(){
    if(started==false){
    console.log("Game Started");
    started=true;
    levelUp();
}
});

function btnFlash(btn){
btn.classList.add("flash");
setTimeout(function(){
    btn.classList.remove("flash");

},250);
}

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`level:${level}`;
    h3.innerText=`${level}`;
    let randomNum=Math.floor(Math.random()*4);
    let randomColor=btns[randomNum];
    let ranBtn=document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);
    console.log(gameSeq);
    btnFlash(ranBtn);
}
function checkAnswer(index){
    console.log("Checking ",level);
   
    if(userSeq[index]===gameSeq[index])
    {
       if(userSeq.length==gameSeq.length){
       setTimeout(levelUp,1000);
       }
    }
    else{
        h2.innerHTML=`Game Over! your score is <b>${level}</b><br> Press Any Key to Restart`;
        h3.innerHTML=`${level}`;
        document.querySelector("body").style.backgroundColor="red";
        document.querySelector(".center-div").style.backgroundColor="red";
        // document.getElementsByClassName("center-div").style.backgroundColor="red";

        setTimeout(function()
    {
        document.querySelector("body").style.backgroundColor="white";
    },500);
        reset();
    }
}

function btnPress(){
    let btn=this;
    btnFlash(btn);
    console.log(this);
    let userColor=btn.getAttribute("id");
    userSeq.push(userColor)
    
    checkAnswer(userSeq.length-1);

}

for(let btn of btnAll){
    btn.addEventListener("click",btnPress);
}
function reset()
{
    started=false;
    gameSeq=[];
    level=0;
    userSeq=[];
}
