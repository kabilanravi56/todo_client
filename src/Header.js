import React from 'react'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import {Link} from 'react-router-dom'
import './css/HeaderFoot.css'
const Header = () => {
  return (
    <div className='header'>
      <div className='logo-cont'>
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Xiaomi_logo_%282021-%29.svg/768px-Xiaomi_logo_%282021-%29.svg.png" alt="" className='logo' /> 
    </div>
    <div>
        <ul className='header-item'>
            <Link to='/'><li>Home</li></Link>
            <Link to='/about'><li>About</li></Link>
            <Link to='/contact'><li>Contact</li></Link>
        </ul>
    </div>
    </div>

  )
}

export default Header