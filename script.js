


function start(event) {

        if(event.key == "Enter" && runWorker == 0) {

            run();
            runSound.play();
            walk();
            timeRemain();
            

        }

        if(event.key == " ") {
            if (attackWorker == 0 && runWorker == 0 && isRun == true) {

                attack();
                attackSound.play();

            }

            
        }
        
}


var runImage = 1;
var runWorker = 0;
var knightML  = 120;

var isRun = false;

var runSound = new Audio("2D Game Special Lecture Resources/run.mp3");
runSound.loop = true ;

function run() {

    isRun = true;


    runWorker = setInterval(() => {

        runImage++;

        if (runImage == 11) {

            runImage = 1;
        }

        document.getElementById("knight").src = `2D Game Special Lecture Resources/Run${runImage}.png`;



        if (knightML < 1240) {

            knightML += 10;

            document.getElementById('knight').style.marginLeft = knightML + "px";
    }

        if (knightML == 1240) {

            //to stop the running animation
            clearInterval(runWorker);
            runWorker = 0;
            runSound.pause();
            attack();
            attackSound.play();
        }


    },70);

    

    
}


var walkImage = 1;
var walkWorker = 0;

function walk() {


    walkWorker = setInterval(() => {

        walkImage++;

        if (walkImage == 11) {

            walkImage = 1;
        }

        document.getElementById("zombie").src = `2D Game Special Lecture Resources/Walk${walkImage}.png`;



    },200);

    
}


time = 50;
timeWorker = 0;



function timeRemain(){

    timeWorker = setInterval(()=> {

        time--;

        if (time == "0"){

            alert("Game Over!");
            window.location.reload();
        }

        document.getElementById('time').innerHTML = `Your Remaining Time : ${time}`;
        
        
    },500);


}



var attackImage = 1;
var attackWorker = 0;
var attackCount = 0;
var attackSound = new Audio("2D Game Special Lecture Resources/attack.mp3");

function attack(){

    attackWorker=setInterval(()=> {


        attackImage++;

        if (attackImage == 11){

                attackImage = 1;
                clearInterval(attackWorker);
                attackWorker = 0;

                
            }



        document.getElementById("knight").src = `2D Game Special Lecture Resources/Attack${attackImage}.png`;





    },100);

    if(attackCount == 5) {

        alert('You Won!!');

        //to restart the game
        window.location.reload();


    }

    attackCount++;





}