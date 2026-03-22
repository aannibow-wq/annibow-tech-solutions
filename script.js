function login(){

let user = document.getElementById("username").value;
let pass = document.getElementById("password").value;

if(user === "admin" && pass === "1234"){

localStorage.setItem("loggedIn","true");

window.location.href="index.html";

}else{

document.getElementById("message").innerHTML="Invalid login";

}

}

function checkLogin(){

let status = localStorage.getItem("loggedIn");

if(status !== "true"){

window.location.href="login.html";

}

}