// Selection of element in DOM

// var a=document.querySelector("h1")
// console.log(a)


// ( Changin HTML )  its the way to change the content of html element

// var a=document.querySelector("h1")
// a.innerHTML="HYY Aman Kais ho"
// console.log(a)

// ( Changing CSS ) its the way to change the css of html element
// var a=document.querySelector("h1")
// a.style.color="red"
// a.style.backgroundColor="black"

// (Eventlistner is the way to add event in html element )

// var a = document.querySelector("h1")

// a.addEventListener("click" , function(){
//     a. style.color="yellow"
//     a.innerHTML="this the way to add event in html element"
// })

function toggleMode(){
    document.body.classList.toggle("light-mode");
}

const text = "Md Gulam";
let i = 0;

function typingEffect(){
    if(i < text.length){
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typingEffect,150);
    }
}
document.getElementById("topBtn").onclick = () =>{
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}

typingEffect();