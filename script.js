/* ===========================
   DARK MODE
=========================== */

const darkBtn = document.getElementById("dark-btn");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        darkBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

    }

    else{

        darkBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

    }

});


/* ===========================
   TYPING EFFECT
=========================== */

const words = [

    "ECE Student",
    "Embedded Systems Enthusiast",
    "Python Programmer",
    "Web Developer",
    "VLSI Learner"

];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

const typing = document.getElementById("typing");

function type(){

    currentWord = words[wordIndex];

    if(!isDeleting){

        typing.textContent = currentWord.substring(0,charIndex+1);

        charIndex++;

        if(charIndex === currentWord.length){

            isDeleting = true;

            setTimeout(type,1500);

            return;

        }

    }

    else{

        typing.textContent = currentWord.substring(0,charIndex-1);

        charIndex--;

        if(charIndex === 0){

            isDeleting = false;

            wordIndex++;

            if(wordIndex === words.length){

                wordIndex = 0;

            }

        }

    }

    setTimeout(type,isDeleting ? 60 : 120);

}

type();


/* ===========================
   BACK TO TOP BUTTON
=========================== */

const topBtn = document.getElementById("topBtn");

window.onscroll = function(){

    if(document.documentElement.scrollTop > 300){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

};

topBtn.onclick = function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};


/* ===========================
   SCROLL FADE ANIMATION
=========================== */

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0px)";

        }

    });

},{
    threshold:0.2
});

sections.forEach(section=>{

    section.style.opacity="0";

    section.style.transform="translateY(50px)";

    section.style.transition="all 0.8s ease";

    observer.observe(section);

});