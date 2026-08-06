const button=document.getElementById("darkBtn");

button.onclick=function(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark"))

button.innerHTML="☀️";

else

button.innerHTML="🌙";

}