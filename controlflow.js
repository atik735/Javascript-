var isLoggedIn = true;

if (isLoggedIn === true){
    console.log("directing to webhomePage");
} else(
    console.log("directing to Signup Page")
)


let userRole = "admin";

if(userRole === "admin"){
    console.log("Redirecting to admin dashboard");
}
else if(editor === "editor"){
    console.log("Redirecting to Editor Panel");
}
else{
    console.log("Redirecting to Homepage")
}