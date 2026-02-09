function manipulatelements(){
    //let newlistelem = document.createElement("li")
    //console.log(newlistelem);

    //newlistelem.innerText="<a>link</a>item-5" // to add text based content
    //newlistelem.innerHTML="<a>link</a>item-5" // to add element based node content
    //newlistelem.textContent="<a>link</a>item-5" // to add a text based content
    


    // To collecting value from the input
    let newlistelem = document.createElement("li")
    
    let input = document.querySelector("input")
    
    //console.log(input.value);

    newlistelem.innerText = input.value

    console.log(newlistelem);

    let orderlist = document.querySelector("ol")

    orderlist.append("Text Node",newlistelem) // Here we add both text node and element node

    //orderlist.appendChild(newlistelem) // Here we only add a element node

    // Insert Before - we place add element to specified position

    //orderlist.insertBefore(newlistelem, orderlist.children[2])
    //orderlist.replaceChild(newlistelem, orderlist.children[2])
    //orderlist.removeChild(orderlist.children[0])
    //orderlist.remove()

    // Dynamic Cashcading - to manipulate the color

    newlistelem.style.color = "red"
    newlistelem.style.textShadow = "10px 10px 1px white"
    //orderlist.prepend("Leena",newlistelem) - to add a element at first index
        
}