import React from 'react'
import './Services.css'
const Services = () => {
  
  const update = () =>{
   alert('I am alert');
   const compoHeading = document.getElementById('service-compo');
   compoHeading.innerText = 'I am next to Services compo...';
  }
  
  
    return (
    <div>
        <h1 id='service-compo'>Services Compo...</h1>
        <button onClick={update} className='click-btn'>Click Me</button>
    </div>
  )
}

export default Services