const mark = prompt("write your result...for check what is your grade :");

if (mark < 33) {
    // mark 33 er niche hole fail 
    document.write("Sorry you fail");

} 

else if ( mark < 40){

    document.write("your grade is D");
}

else if ( mark < 50){

    document.write("your grade is C");
}

else if ( mark < 60){

    document.write("your grade is B");
}

else if ( mark < 70 ){

    document.write("your grade is A-");
}


else if ( mark < 80 ){

    document.write("your grade is A");
}

else if ( mark <= 100 ){

    document.write("you got A+");
}


else {
    document.write("not found");
}




// -------------------------------------

// task grader 

// let result = 60;

// if(result >= 90 && result <=100 ){
//     console.log(
//         "your result is A"
//     )
// }

// else if (result>=80 && result <90 ){
//     console.log(
//         "your result is B"
//     )
// }

// else if (result >= 70 && result < 80){
//     console.log("your result is C")
// }

// else if ( result >= 60 && result < 70){
//     console.log("your result is D")
// }

// else {
//     if(result >=0 && result <= 59){
//         console.log("your result is F")
//     }
//     else(
//         console.log("Not found")
//     )
// }
