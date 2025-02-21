
const friends =['Elon', 'Bill',"Mark",'Waren'];

// for of use kore 

for (const friend of friends) {

    console.log(friend);
    

}

// for loop diye 

for (let i = 0; i < friends.length; i++) {
    // const element = friends[i];
    // console.log(element);
    console.log(friends[i]);
    
}


//while loop diye

let i =0;

while (i < friends.length) {
    
    console.log(friends[i]);
    i++
}