const schoolsName = {
    Jamdia: "Jamdia High School",
    Village:"Jamdia",
    Post_code:7470,
    isHaveSSC: true,
    Classe:["six","seven","eight","Nine","Ten"],
    exams :{
        midterm: "march",
        final: "june"
    },

    Students: 600,
}


// object declare 

// const pencil = new Object(); 

// // Adding properties
// pencil.color = "yellow";
// pencil.length = 7;
// pencil.brand = "Staedtler";

// console.log(pencil);


const rubbers = {
    color : "black",
    size : 7
}

const rubber = Object.create(rubbers)


rubber.color = "green"
console.log(rubber)



// object declare korar kisu niom 

/** 1. obj.prop
 * 2.obj['prop']
 * 3{ prop } = obj  //eta dekhai ne
 * 4. obj[prop]
 * */ 


const zoo = {
    lion: 'meat',
    panda : 'bamboo',
}

// 1number niom 

console.log((zoo.lion)); //dot notation 


// 2number niom 

console.log(zoo["lion"])  //bracket notation


// 4number niom 

let animal = "panda";  //variable declare kore tai ei niom a output paoa jai
console.log(zoo[animal]); 



// abr sob property eksathe paoa jonno amn kore korte hoi 

var zooFood = {
    lion: "meat",
    panda : "bamboo",
}

Object.keys(zooFood);

// abr value pete gele 
Object.values(zooFood)