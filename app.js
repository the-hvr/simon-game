//sidebar program
const toggleBtns = document.querySelectorAll(".toggleSidebar")
const sidebar = document.querySelector("#sidebar")

for ( let toggleBtn of toggleBtns ){
    toggleBtn.addEventListener("click", function() {
  if (sidebar.style.left === "0px") {
    sidebar.style.left = "-300px";  // hide
  } else {
    sidebar.style.left = "0px";     // show
  }
});
}


//game programs
let simonBtns = document.querySelectorAll(".btn");
let levelTab = document.querySelector(".level");
let noticeMsg = document.querySelector(".notice");

let gameSeq = [];
let userSeq = [];
let levelCount = 0;
let isGameStart = false;


//game start logic A    || only for desktop 
// document.addEventListener("keypress", function() {
//   if ( isGameStart == false ){
//     console.log("game started");
//     playRingtone("gameStart.mp3");
//     isGameStart = true;
//     noticeMsg.classList.remove("gameover");
//     levelUp();
//   }
// });


// game start logic B   || both for mobile and desktop
function startGame() {
  if ( isGameStart == false ) {
    console.log("game started");
    playRingtone("gameStart.mp3");
    isGameStart = true;
    noticeMsg.classList.remove("gameover");
    levelUp();
  }
}

// Add all possible start triggers
document.addEventListener("keypress", startGame);
document.addEventListener("touchstart", startGame);

function flashup(btn){
  btn.classList.add("flash");
  setTimeout (function(){
    btn.classList.remove("flash");
  },250);
}


//array of colors for random color choose;
let colors = [ "red", "green", "blue", "yellow"];


//level function
function levelUp(){
  userSeq = [];
  levelCount++ ;
  levelTab.innerText = `Level : ${levelCount}`;
  noticeMsg.innerText = `you started the Game`;

  //random color
  let ranIdx = Math.floor(Math.random() *4);
  let ranCol = colors[ranIdx];
  let ranBtn = document.querySelector(`.${ranCol}`);

  gameSeq.push(ranCol);        //store random color to gameSeq array
  flashup(ranBtn);
}


//user press
function userPress(btn) {
  flashup(this);
  let userCol = this.getAttribute("id");
  userSeq.push(userCol);       //store user press color to userSeq array
  
  seqCheck(userSeq.length-1);
}


//loop on all simon buttons
for ( simonBtn of simonBtns ){
  simonBtn.addEventListener("click", userPress);
}


function seqCheck(idx) {
  if( gameSeq[idx] === userSeq[idx]) {          // if latest color matches
    playRingtone("btnPress.mp3");
    if (gameSeq.length === userSeq.length){     // and user completed the whole sequence
      console.log(gameSeq, userSeq);
      setTimeout(levelUp, 800);
    }
  } 
  else {
    noticeMsg.innerHTML = `Game Over! <b>Your Score : ${levelCount}</b> <br>Press any key to Start`;
    noticeMsg.classList.add("gameover");
    playRingtone("gameOver.mp3");
    reset();    // restart game
  }
}


//reset game 
function reset() {
  isGameStart = false;
  levelCount = 0;
  gameSeq = [];
  userSeq = [];
}


//ringtone function
function playRingtone (fileName) {
   let audio = new Audio(`ringtone/${fileName}`);
   //new Audio() is a built-in JavaScript constructor that creates an HTMLAudioElement.
   
   audio.play();
}

