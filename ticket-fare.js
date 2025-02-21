let ticketPrice = 800;
let age = 60;

if(age < 10){
    console.log("Free ticket ");
}

else if(age > 10 && age <= 25){
    let discount = ticketPrice * 50/100;
    let afterDiscPrice = ticketPrice - discount;

    console.log("Students get a 50% discount " + afterDiscPrice + " Tk will pay students");
}

else if ( age >= 60){

    
    let discount = ticketPrice * 15/100;
    let afterDiscPrice = ticketPrice - discount;

     console.log("Senior citizens gets a 15% discount " + afterDiscPrice + " tk");

}

else{
    console.log("regular ticket fare 800 tk")
}