//parent

function traversingparent(){
let getparent = document.querySelector(".child1")

console.log(getparent.parentElement);

console.log(getparent.parentNode);

let getparent1 = document.querySelector("html")

console.log(getparent1.parentElement);

console.log(getparent1.parentNode);
}


//Node --> Element Node, Text Node, attribute Node, document

// Child

function selectchild(){
    let getElementByClass = document.querySelector(".parent")
    console.log(getElementByClass.childElementCount);
    console.log(getElementByClass.childNodes);
    console.log(getElementByClass.children);
    console.log(getElementByClass.firstChild);
    console.log(getElementByClass.firstElementChild);
    console.log(getElementByClass.lastChild);
    console.log(getElementByClass.lastElementChild);
    
    
}


// Siblings

function selectsiblings(){
    let child1 = document.querySelector(".child1")
    console.log(child1);
    console.log(child1.nextSibling);
    console.log(child1.nextElementSibling);
    console.log(child1.previousSibling);
    console.log(child1.previousElementSibling);
    
    
}


