import React from 'react'
import { Typewriter } from 'react-simple-typewriter'
import './Home.css'
import '../index.css'
import Nat1 from '../assets/Nat1.jpg'
import Nat2 from '../assets/Nat2.jpg'
import Nat3 from '../assets/Nat3.jpg'
import Nat4 from '../assets/Nat4.jpg'
import Nat5 from '../assets/Nat5.jpg'

function Home() {
    return (
        <div className="HomeContainer" id="Home"> 
      
          <div className="Content">
            <h1>Create</h1>
            <h1> Content That </h1>
            <span style={{ fontWeight: "bold", marginLeft: "10px" }}>
              <Typewriter
                words={[
                  "Engages Viwers",
                  "Educates Audience",
                  "Builds Brand",
                  "Goes Viral",
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={150}
                deleteSpeed={150}
                delaySpeed={1000}
              />
            </span>
              
          </div>
          <div className="Subcon">
             <div className="container">
              <div className="wrapper">
                <img src={Nat2} alt="Nature 2" />
                <img src={Nat3} alt="Nature 3" />
                <img src={Nat4} alt="Nature 4" />
                <img src={Nat5} alt="Nature 5" />
                <img src={Nat1} alt="Nature 1" />
              </div>
            </div>

            <div className="container">
              <div className="wrapper">
                <img src={Nat1} alt="Nature 1" />
                <img src={Nat3} alt="Nature 3" />
                <img src={Nat2} alt="Nature 2" />
                <img src={Nat4} alt="Nature 4" />
                <img src={Nat5} alt="Nature 5" />
              </div>
            </div>

            <div className="container">
              <div className="wrapper">
                <img src={Nat1} alt="Nature 1" />
                <img src={Nat4} alt="Nature 4" />
                <img src={Nat2} alt="Nature 2" />
                <img src={Nat3} alt="Nature 3" />
                <img src={Nat5} alt="Nature 5" />
              </div>
            </div>
            
          </div>
         
          </div>
        // </div>
     
    );
}

export default Home
