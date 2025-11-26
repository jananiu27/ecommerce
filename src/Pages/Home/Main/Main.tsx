import React from 'react'
import main from './Main.module.css'
import hero from '../../../assets/img/hero.jpg'

function Main() {
  return (
    <div>

        <img src={hero} alt='Hero Banner'id={main.hero}/>
        
    </div>
  )
}

export default Main