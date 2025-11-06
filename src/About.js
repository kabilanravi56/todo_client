import React, { useState } from 'react'
import './css/About.css'

const About = () => {
  const [count,setCount]=useState(0)
  function increment(){
    setCount(count+1);
  }
  return (
    <div className='about'>
      <center>
        <h1>Explore more about us</h1>
      </center>
      <div className='counter'>
        <h1>{count}</h1>
        <button onClick={increment}>count</button>
      </div>
    </div>
  )
}

export default About