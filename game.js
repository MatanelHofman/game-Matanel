
var buttonColours=["red","blue","green", "yellow"];

var gamePattern=[];
var userClickedPattern=[];

var started=false;
var level=0;

$(document).keypress(function(){
    if(!started){
        $("h1").text("level"+level);
        nextSequence();
        started=true;
    }
    
});


function nextSequence(){
    userClickedPattern=[];
    level++;
    $("h1").text("Level " + level);
    
    var randomNumber= Math.random();

    randomNumber=Math.floor(randomNumber*4);

    var randomColour=buttonColours[randomNumber];
    
    gamePattern.push(randomColour);

    $("#"+ randomColour).fadeIn(100).fadeOut(100).fadeIn(100);

    playSound(randomColour);

    
     


    
}



$(".btn").click(handle);

function handle(){
   
    var userChosenColour=this.id;
    userClickedPattern.push(userChosenColour);

    playSound(userChosenColour);
    animatePress(userChosenColour);
    checkAnswer((userClickedPattern.length)-1);
    
}

function playSound(name){
    var colourAudio= new Audio("./sounds/"+name+".mp3");
    colourAudio.play();
}


function animatePress(currentColour){
    $("#"+currentColour).addClass("pressed");
    setTimeout(function(){
        $("#"+currentColour).removeClass("pressed");

    },100);

}
 
function checkAnswer(currentLevel){
    //step8// 
    if (gamePattern[currentLevel]===userClickedPattern[currentLevel]){

            console.log("success");

            if(userClickedPattern.length===gamePattern.length){
                setTimeout(function(){
                    nextSequence();
                },1000)
            }
            
        }
    else{
        var wrongSound=new Audio("./sounds/wrong.mp3");
        wrongSound.play();

        $("body").addClass("game-over");
        setTimeout(function(){
            $("body").removeClass("game-over");
        },200);

        $("h1").text("Game Over, Press Any Key to Restart");
        
        startOver();
        }

    }


function startOver(){
    gamePattern=[];
    level=0;
    started=false;

}    
    
    







