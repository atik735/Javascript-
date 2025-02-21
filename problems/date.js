const today = new Date ();
console.log(today) //aj ker tarik dibe;
console.log(today.toLocaleString()) //english niom a lekha

const date = new Date ('2062-10-19');
console.log(date);

console.log(date.getMonth());
console.log(date.getDay());


// index nmbr upor depend kore month change kora jai 

const specificDate = new Date(2091, 0, 26)
console.log(specificDate);
specificDate.setMonth(10);
console.log(specificDate)  //2091-11-25T18:00:00.000Z  output...month 11 karon index 10 set kora ache

console.log(specificDate.toLocaleString('en-GB')); //26/11/2091, 00:00:00 bangladeshi niom a lekha asbe..



/**
 * 1970 sal er por theke aj  k porjonto koto mili second hyse ..ta ber kora jai 
 * eta ber korar jonno (unix epoc)bole kisu ekta ache..set use korte hoi..kkhn a kaj a lagle explore kore nite hobe
 * 
 * 
 * moment js bole kisu ekta ache..ja date niye onk kisu korte pare
 */