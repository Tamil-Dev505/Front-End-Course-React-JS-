import React, { useState } from 'react';  // State - to manage and create
import styled from 'styled-components'

const Button = styled.button
`
width : 150px;
height : 50px;
background-color : blue;
color : white;

`

const CounterApp = () => {


    const [count, setCount] = useState(0);
    const [data, setData] = useState("Error")

    let message;
    let remainclick = 10 - count

    //console.log(useState(0));
    

    function handleIncrease(){
        //count += 1
        setCount((prevCount)=> prevCount+1)
        
    }
    // Conditional Statement
  if(count < 10){
    message = (
      <div>
        <h3> You Clicked {count} Times</h3>
        <p>Still {remainclick} more times to reach a 10% discount</p>
      </div>
    )
  }
  else if(count === 10){
    message = (
      <div>
        <h3> You Clicked {count} Times</h3>
        <p>You unlocked a 10% discount</p>
      </div>
    )
  }
  else if(count < 20){
    message = (
      <div>
        <h3> You Clicked {count} Times</h3>
        <p>You are on the way to get more rewards! Keep click for 20% discount</p>
      </div>
    )
  }
  else{
    message = (
      <div>
        <h3> You Clicked {count} Times</h3>
        <p>You are on the way to get more rewards! you are a click Master</p>
      </div>
    )
  }
  
  let displayComp = () => {
    switch(data){
      case "Loading" : return <LoadingComp/>;
      break;
      case "Success" : return <SuccessComp/>;
      break;
      case "Error" :  return <ErrorComp/>;
      break;
    }
  }
  
  return (
    <div>
        <h1> Click to unlock Rewards❤️ </h1>
        <Button onClick={handleIncrease}> Click me!</Button>
        {message}
        {
          count >= 30 && <Button onClick={resetCount}>Reset click</Button>
        }

        {displayComp()}

        {/*count >= 10 ? (
          <p>You unlocked a 10% Discount</p> 
        ): (
          <p>Click 10 Times to unlock the Rewards❤️</p>
          )}

          {
            count >= 20 && <p> you're a Click Master</p>
          */}


    </div>
  )
}
export default CounterApp;

function LoadingComp(){
  return (
  <h6>Loading ...</h6>
  )
}

function SuccessComp(){
  return (
  <h6> Success❤️</h6>
  )
}
function ErrorComp(){
  return (
  <h6>Error😭 ...</h6>
  )
}