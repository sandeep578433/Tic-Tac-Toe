let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO=false;
const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
let count=0;
boxes.forEach((box)=>{
    box.addEventListener('click',function(){
        console.log("Box was Clicked!");
        if(turnO)
        {
            box.innerText ="O";
            box.style.color="#7c3aed";
            turnO=false;
        }else{
            box.innerText="X";
            box.style.color="#e4572e";
            turnO=true;
        }
        box.disabled=true;
        count++;
        let winner=checkWinner();
        if(count===9 && !winner)
        {
            showDraw();
        }
    })
});

const disabledBoxes=function(){
    for(let box of boxes){
        box.disabled=true;
    }
}
const showWinner=function(winner){
    msg.innerText=`Congratulations,Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledBoxes();
}
const showDraw=function(){
    msg.innerText="Game is Draw!";
    msgContainer.classList.remove("hide");
    disabledBoxes();
}

const checkWinner=function(){
    for(let pattern of winPatterns){
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;
         if(pos1!="" &&pos2!="" && pos3!="")
         {
            if(pos1===pos2 && pos1==pos3){
                console.log("Winner!!");
                showWinner(pos1);
                return true;
            }
         }
    }
    return false;
}
const resetGame= function(){
    turnO=false;
    count=0;
    boxes.forEach((box)=>{
        box.innerText="";
        box.disabled=false;

    });
    msgContainer.classList.add("hide");
}

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click",resetGame);