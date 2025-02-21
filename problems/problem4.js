//given a product description as a string reverse the order of the words while keeping the characters in each word unchanged.

//input

//"lightweight and durable backpack"

//output
//"backpack durable and lightweight"

let sentence = "lightweight and durable backpack";

let words = sentence.split(" ")

let reverse = "";

for (let i = words.length - 1; i >= 0; i--) {

    let element = words[i];
    
    reverse+= element; 

    if (i > 0) {
        
        reverse += " ";
    }
}

console.log(reverse)






let sentences = "lightweight and durable backpack";

let word = sentence.split(" ");

let reve = "";

for (let i = word.length - 1; i >= 0; i--) {
    const element = word[i];    
    reve += element;

    if (i > 0 ) {
        reve+= " ";
    }
}
console.log(reve);
