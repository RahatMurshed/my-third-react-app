import { useState } from "react"

export default function Batman(){
const [runs, setRuns] = useState(0)
const [sixes, setSixes] = useState(0)
const [ball, setBall] = useState(0)
const [over, setOver] = useState(0)

 const handleSingles = () => {
    const newRuns = runs + 1;
    setRuns(newRuns)
 } 

 const handleFour = () => {
    const newRuns = runs + 4;
    setRuns(newRuns)
 } 

 const handleSix = () => {
    const newRuns = runs + 6;
    setRuns(newRuns)
    const totalSixes = sixes + 1 
    setSixes(totalSixes)
 } 

 const handleBall = () => {

const ballCount = ball + 1
    setBall(ballCount)

 if(ballCount % 6 == 0){

const newOver = over + 1
    setOver(newOver)
    }

    

    
   
 }




    return(
        <div>
            <h3>Player: Bangla Batsman</h3>
            <h1>Score: {runs}</h1>
            <p>Sixes: {sixes}</p>
            <p>Ball: {ball}</p>
            <p>Over: {over}</p>
            <button onClick={handleSingles}>Singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button><br />
            <button onClick={handleBall}>Ball</button>
        </div>
    )
}