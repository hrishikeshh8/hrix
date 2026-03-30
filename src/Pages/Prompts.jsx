import React from 'react'
import './Prompts.css'
import Nat1 from '../assets/Nat1.jpg'
import Nat2 from '../assets/Nat2.jpg'
import Nat3 from '../assets/Nat3.jpg'
import Nat4 from '../assets/Nat4.jpg'
import Nat5 from '../assets/Nat5.jpg'

const Prompts = () => {
  return (
     <div className="PromptsCon" id ="Prompts">
      <div className="cards">
        <div className="card">
           {/* <div className="cardpic">
             <img src={Nat1} alt="Nature 1" />
           </div> */}
           <img src={Nat1} alt="Nature 1" />
          <h2>Prompt 1</h2>
          <p>Lorem ipsum dolor sit amet,
             consectetur adipiscing elit.
             Sed do eiusmod tempor incididunt
               ut labore et dolore magna aliqua.</p>
        </div>
        <div className="card">
         <img src={Nat2} alt="Nature 2" />
          <h2>Prompt 2</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
        <div className="card">
          <img src={Nat3} alt="Nature 3" />
          <h2>Prompt 3</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
        <div className="card">
          <img src={Nat4} alt="Nature 4" />
          <h2>Prompt 4</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
        <div className="card">
          <img src={Nat5} alt="Nature 5" />
          <h2>Prompt 5</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
      </div>
    </div>
    
  )
}

export default Prompts
