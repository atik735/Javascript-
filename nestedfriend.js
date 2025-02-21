let myResult = 90;
let friendResult = 10;

if (myResult>80){
    if(friendResult >= 80){
        console.log("then go for a lunch");
    }

    else if( friendResult <80 && friendResult>=60 ){
        console.log("Good luck next time");
    }

    else if( friendResult <60 && friendResult >=40){
        console.log("keep your friends message unseen");
    }

    else if(friendResult <40){
        console.log("block your friend");
    }
}

else{
    console.log("go to home and sleep and act sad")
}



// -----------------------------
// from deepseek ai 

// let yourScore = 85; // Replace with your actual score
// let friendScore = 75; // Replace with your friend's actual score

// if (yourScore > 80) {
//     if (friendScore > 80) {
//         console.log("Go for a lunch with your friend.");
//     } else if (friendScore >= 60 && friendScore <= 80) {
//         console.log("Tell your friend: Good luck next time.");
//     } else if (friendScore >= 40 && friendScore < 60) {
//         console.log("Keep your friend's message unseen.");
//     } else if (friendScore < 40) {
//         console.log("Block your friend.");
//     }
// } else {
//     console.log("Go home, sleep, and act sad.");
// }