function playGame(){
    document.getElementById("homePage").style.display="none";
    document.getElementById("gameSection").style.display="block";
}
function homepage(){
    document.getElementById("homePage").style.display="block";
    document.getElementById("gameSection").style.display="none";
}
function gameLogic(){
    const sentences=[
        "Practice makes perfect.",
        "Javascript makes websites interactive and fun.",
        "Clean code improves readability and long term maintanance",
        "Typing fast improves productivity.",
        "Consistency is the key to mastering any skill.",
        "Displine and dedication separate winners from quitters",
        "Learning something new everyday.",
        "Speed and accuracy win the typing race.",
        "Programming requires logic, creativity, and problem solving",
        "Keep calm and code on.",
        "Typing games help improve concentration.",
        "Attention to details is critical for accurate typing",
        "Focus and stay patient.",
        "Learning everyday leads to success.",
        "Fast typing comes from practice not shortcuts",
        "Good habits last a lifetime.",
    ];
    const randomSentence=sentences[Math.floor(Math.random()* sentences.length)];
    document.getElementById("message").textContent=randomSentence;
    document.getElementById("typingInput").disabled=false;
    document.getElementById("typingInput").focus();
}
function resetGame(){
    document.getElementById("typingInput").value="";
    document.getElementById("message").textContent="";
    document.getElementById("time").textContent="00.00";
    document.getElementById("speed").textContent="0";
    document.getElementById("accuracy").textContent="0";
}
