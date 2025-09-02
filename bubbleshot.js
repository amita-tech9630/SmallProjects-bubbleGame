let cont_bubble= document.querySelector(".bubble_shot");
let hit_tab=document.getElementById("hit");
let score_show=document.getElementById("score");
let time=document.getElementById("timer");
let strbtn=document.getElementById("srt_2");
let front=document.querySelector(".start_game");
let container=document.querySelector(".container");
let strcolor="";
let score=0;
let hitclr;



function randomcolor(){
    let arr=["rgb(255, 0, 0)" ,
    "rgb(0, 0, 255)" ,
  "rgb(0, 128, 0)" ,
 "rgb(255, 165, 0)" ,
   "rgb(255, 192, 203)" ,
]
    let color= arr[Math.floor(Math.random()*arr.length)];
    return color;
}





for(let i=1; i<=42; i++){
    let bgcolor=randomcolor();
strcolor+=` <div class="bubble_small" style="background-color:${bgcolor};"></div>`;
}
// strcolor.classList.add("break")
cont_bubble.innerHTML=strcolor;
// strcolor.classList.add("break")
function showhit(){
 hitclr=randomcolor()
   hit_tab.innerHTML=hitclr;
   hit_tab.style.backgroundColor=hitclr 

}





function show_time(){
let num=60;
let id=setInterval(
  function()
  {
    num--;
    if(num==0)
    {
clearInterval(id);
function Gameover(){
    cont_bubble.innerHTML=`<div id="done"><h1>GAME OVER</h1>
    <p> YOUR SCORE:${score}</p>
    <button id="again"> PLAY AGAIN</button></div>`;

      let plyAg = document.getElementById("again");
    plyAg.addEventListener("click", function () {
        // RESET GAME
        location.reload(); // Ya phir apna reset logic likho
    });
}
Gameover();
    }
    time.innerText=num;
  }  ,1000
)
} 





function breakBubble(e)
{
  let s=e.target  ;

  s.classList.add("break");
  setTimeout(()=>
{
s.classList.add("hidden");
},200)
  console.log(s);

}


function Game(e){
    let getele=window.getComputedStyle(e.target).backgroundColor;
    if(hitclr==getele){
        score+=10;
        showhit();
        breakBubble(e);
    }
    else{
        score=score-10;
         showhit();
    }
    score_show.innerText=score;
}


function StartGame()
{
    front.style.visibility="hidden";
    // container.style.visibility="visible";
    container.classList.add("visible");
    // Game();

}



cont_bubble.addEventListener("click",Game);
strbtn.addEventListener("click",StartGame);



show_time();
showhit();
// let plyAg=document.getElementById("again");
// plyAg.addEventListener("click",Game)
