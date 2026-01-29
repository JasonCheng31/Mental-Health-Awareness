import { useState, useEffect } from "react";

export function Breathing(){
    const [phase, setPhase] = useState("inhale");
    const [time, setTime] = useState(4);
    const [running, setRunning] = useState(false);
    const [stopButton, setStop] = useState("stopButton");
    const [resetButton, setReset] = useState("resetButton");
    const [circleSize, setCircleSize] = useState("circle");
    const [inhale, setInhale] = useState("inhale active");
    const [exhale, setExhale] = useState("exhale");
    const [hold, setHold] = useState("hold");
    useEffect(startStop, [running]);
    useEffect(() => {
    if (time <= 0) {
        if (phase === "inhale") {
            setPhase("hold");
            setInhale("inhale deactive");
            setHold("hold active");
            setTime(7);
        } else if (phase === "hold") {
            setPhase("exhale");
            setHold("hold deactive");
            setExhale("exhale active");
            setTime(8);
            setCircleSize("circle decrease");
        } else if (phase === "exhale") {
            setPhase("inhale");
            setTime(4);
            setExhale("exhale deactive");
            setInhale("hold active");
            setCircleSize("circle expand");
        }
    }
    }, [time]);
    const handleStart = ()=>{
        setRunning(true);

        setCircleSize("circle expand");
        setStop("stopButton display");
        setReset("resetButton display");
    }

    function startStop(){
         if(running === true){
            const intervalID = setInterval(adjustTime, 1000 );
            return () => clearInterval(intervalID);
         }
        
    }
    const reset = ()=> {
        setRunning(false);
        setTime(4);
        setInhale("hold active");
        setHold("hold deactive");
        setExhale("exhale deactive");
        setPhase("inhale");
        setCircleSize("circleReset");
    }
    function adjustTime(){
        setTime(prev => prev-1);
        
    }
    return(
    <>
        <div className="breathing-banner">
            <h1>Breathing Exercise (4-7-8)</h1>
        </div>
        <div className="start-circle">
            <div className="buttons">
                <button className="startButton" onClick={handleStart}>Start</button>
                <button className={resetButton} onClick={reset}>Reset</button>
            </div>
            <div className="phase-time-circle">
                <h2>{phase}</h2>
                <h2>{time}</h2>
                <h1 className={circleSize} id="circle"></h1>
            </div>
            <div className="inhale-hold-exhale">
                <p className={inhale}>inhale</p>
                <p className={hold}>hold</p>
                <p className={exhale}>exhale</p>

            </div>
        </div>
    </>
    );
}