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


var bulb= document.querySelector("#bulb")
var btn= document.querySelector("button")

var flag =0

btn.addEventListener("click" , function(){
    if(flag === 0){
        bulb.style.backgroundColor="yellow"
        console.log("clickeddddd")
        flag = 1
    } else {
        bulb.style.backgroundColor="black"
        console.log("unclickeddddd")
        flag = 0
    }
})
