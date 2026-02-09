let button1 = document.getElementById("listener")
let button2 = document.getElementById("handler")

// EVENT LISTENER

//button1.addEventListener("click", function(){
//    console.log("First Listner");
    
//})
//button1.addEventListener("click",function(){
//    console.log("Second listner");
    
//})
//button1.addEventListener("click",function(){
//    console.log("third listner");

//})

// EVENT HANDLER


//button2.onclick = function(){
//    console.log("First Handler");
    
//}
//button2.onclick = function(){
//    console.log("Second Handler");
    
//}

let image = document.querySelector("img")
let para = document.querySelector("p")

image.addEventListener("mouseover",function(){
    image.src = "img2.jpg"
    para.innerText = "I am  Photographer"
})
image.addEventListener("mouseout",function(){
    image.src = "img4.jpg"
    para.innerText = "I am Beautiful Evening"
})
