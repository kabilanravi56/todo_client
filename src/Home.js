import React, {useState} from 'react'
//import './css/HeaderFoot.css'
import './css/Home.css'
const Home = () => {

const [pic,setpic]=useState("https://i02.appmifile.com/477_operator_global/24/09/2025/4033da5535135b879ce14ffbff250731.jpg?thumb=1&w=2560&f=webp&q=85")

function changepic(){
  setpic("https://i02.appmifile.com/900_operator_global/10/01/2025/d27d7175a85d976280286b87ffc77b36.jpg?thumb=1&w=2560&f=webp&q=85");
}

function back(){
  setpic("https://i02.appmifile.com/477_operator_global/24/09/2025/4033da5535135b879ce14ffbff250731.jpg?thumb=1&w=2560&f=webp&q=85");
}

  return (
    <div className='home'>
      <center>
      <h1>Welcome to Mi...!</h1>
      </center>
      <div className='img-cont'>
        <center>
        <img src={pic} alt="" className='imghome' onMouseEnter={changepic} onMouseLeave={back}/>
        </center>
      </div>
    </div>
  )
}

export default Home