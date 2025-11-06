import React from 'react'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Header from './Header'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Router>
        <div>
        <Header/>
        </div>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
        </Routes>
      </Router>
      
    </div>
  )
}

export default App