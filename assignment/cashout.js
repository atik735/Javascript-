function cashOut(money) {
  if (typeof money === "number" && money >= 0) {
    let charge = (money * 1.75) / 100;

    return charge;
  } else {
    return "Invalid";
  }
}





function validEmail(email) {
  if (typeof email !== "string") {
    return "Invalid";
  }

  if (email.startsWith(".") || email.startsWith("-") || email.startsWith("_") || email.startsWith("+") || email.startsWith("@") ) 
  {
    return false;
  }


   else if (!email.includes("@")) {
    return false;
  }

   else if (email.includes(" ")) {
    return false;
  }

   else if (!email.endsWith(".com")) {
    return false;
  }

   else {
    return true;
  }
}





function electionResult(party) {

  let mangoCount = 0;

  let bananaCount = 0;

  if (!Array.isArray(party)) {

    return "Invalid";

  }

  for (const element of party) {
    
    if (element === "mango") {
      
      mangoCount++;
    }
    else if(element === "banana"){
      bananaCount++;
    }
  }

  if(mangoCount > bananaCount){
    return "Mango";
  }
  else if(bananaCount > mangoCount){
    return "Banana";
  }

  else{
    return "Draw";
  }


}






function isBestFriend(f1,f2) {
  
  if (typeof f1 !== "object" || typeof f2 !== "object") {
    return "Invalid";
  }

  if (f1.bestFriend === friends2.roll && f2.bestFriend === f1.roll) {
    
    return true;

  }

  else{

    return false;
  }
}







function calculateWatchTime(times) {
  
let sum = 0;

  for (const time of times) {
    
    if (typeof time !== "number") {
      return "Invalid";
  }

    sum += time;

  }

  let Hours = Math.floor(sum / 3600);

  let Minute = Math.floor((sum % 3600) / 60);
  
  let Second = Math.floor(sum % 60);

  return { hour: Hours, minute: Minute, second: Second }

}