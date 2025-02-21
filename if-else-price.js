// const price = 2400;

// if (price >= 5000) {

//             // 45% discount
    
//      const discount = price * 45 / 100;   
//      const payAmount = price - discount ;

//     console.log( "After discount the actual price is " + payAmount);
//     }

//     else if( price > 2500){
//         // 20 discount

//         const discount = price * 20/100;
//         const payAmount = price - discount;

//         console.log("Your 20% discount is " + discount + "tk");
//         console.log("After 20% discount the actual amount is " + payAmount + "tk");

//     }

// else {
//     console.log( "you have no discount please purchase more than 2500");
//     console.log( "your price is " + price);
// }








const carPrice = 14000;

if( carPrice < 15000){
    // 2% discount 

    const discount = carPrice *2/100;
    const lowPrice = carPrice - discount ;
    console.log("you have 2% discount");

    console.log("your discount is " + discount + "tk");

    console.log("your main price is " + lowPrice + "tk");
}

else if ( carPrice >= 80000){
    // 30% discount if buy 80000 tk 
    const discountAmount = carPrice * 30 /100;

    const yourPrice = carPrice - discountAmount ;

    console.log("congrats!!you have 30% discount! For buy avobe 80000 tk")

    console.log("your 30% discount amount is " + discountAmount + "tk");

    console.log("your main price is " + yourPrice + "tk");
}

else if( carPrice > 50000 ){

    // 10% discount 

    const discountAmount = carPrice *10 / 100 ;
    const payAmount = carPrice - discountAmount;

    console.log("your discount amount is " + discountAmount + "tk");

    console.log("you have 10% discount and your amount is " + payAmount + "tk");

}

else if(( carPrice <= 40000 && carPrice >= 20000) || carPrice == 15000 ){
    // 5% discount 

    const discount = carPrice *5/100;
    const price = carPrice - discount;
    console.log("you have 5% discount for buy between 20000 to 40000 or just 15000");
    console.log("your discount amount is " + discount + "tk");
    console.log("main price is " + price + "tk");
}

else(
    console.log(
        "we have no discount under 20000 tk Thank you come again"
    )
)