import React from 'react'
import './Services.css'

const Services = () => {
 
    function adding(num){
        console.log(num*5);

    }
  
  
  
    return (
    <div>
        <h1>Services Compo...</h1>
        <button onClick={ () => adding(70) } className='click-btn'>Click Me</button>
    </div>
  )
}

export default Services