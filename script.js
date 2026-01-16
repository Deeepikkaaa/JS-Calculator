 const screen=document.getElementById("inputdisplay");
 const inputbtn=document.getElementById("buttons");
 const number=document.querySelectorAll(".num");
 const operator=document.querySelectorAll(".operator");

 inputbtn.addEventListener("click", (e)=>{
let target=e.target;
console.log(target);

let value=target.textContent.trim();
console.log(value);

if(value==="AC"){
    screen.value="";
    
}
else if (value==="Del"){
screen.value=screen.value.slice(0,-1);
}
else if (value==="="){
screen.value=eval(screen.value);
}
else if (value==="ANS"){
screen.value=eval(screen.value);
}
else{
screen.value+=value;
}
 })



