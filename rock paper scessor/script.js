let user = 0;
let comp = 0;

const choices = document.querySelectorAll (".choice");

const msg = document.querySelector("#msg");

const userscore = document.querySelector("#u");

const compscore = document.querySelector("#c");

const genComp = ()=>{
    const options = ["rock","paper","scissors"];
    let idx = Math.floor(Math.random ()* 3);
    return options[idx];

}
const draw =()=>{
    console.log("Game was  draw");
    msg.innerText =  "Game draw! , Play again!";
    msg.style.backgroundColor = "#081b30";
}

const showWinner =(userwin,userid,compchoice) =>{
    if(userwin){
        user++;
        userscore.innerText = user;
        console.log("you win!");
        msg.innerText = `You win! ,Yours ${userid} beats ${compchoice}`;
        msg.style.backgroundColor = `green`;

    }else{
        comp++;
        compscore.innerText = comp;
        console.log("you lose!");
        msg.innerText = `You lose! , Computer ${compchoice} beats Yours ${userid}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userid)=>{
    console.log("userchoice = ",userid);
    
    const compchoice = genComp();
    console.log("computer choice = ",compchoice);

    if(userid === compchoice){
        draw();
    }
    else{
        let userwin = true;
        if(userid === "rock"){
            userwin = compchoice === "paper" ? false : true ;
        }
        else if(userid === "paper"){
            userwin = compchoice === "scissors" ? false : true;
        }
        else{
            userwin = compchoice === "rock" ? false : true;
        }
        showWinner(userwin,userid,compchoice );
    }


}

choices.forEach((choice)=>{

    choice.addEventListener ("click", ()=>{
        const userid = choice.getAttribute("id");
        //console.log("choice is selected",userid);
        playGame(userid);
})
})
