let sentence = "Amr sonar Bangla";

let rev = '';

for (const letter of sentence) {
    
    rev = letter + rev ;
}

console.log(rev);


//reverse with normal for loop..ektu kothin avoid korte bola hysilo


let words = "amr desh er nam bangladesh";


let rever = "" ;

for (let i = 0; i < words.length; i++) {

    let letters = words[i];
 
    rever = letters + rever

    // console.log(letters);
}

console.log(rever);






// shortcut way 

const sentences = "I am learning Web Dev."

const reversed = sentences.split("").reverse().join('');

console.log(reversed);