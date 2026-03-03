import { useState, useRef } from "react";

import ResultModal from "./ResultModal";


export default function TimerChallenge({ title, timelimit }) {
    const timer = useRef();
    const modal = useRef();
 const[remainingTime ,setRemainingTime]=useState(timelimit*1000);

 const timerIsActive = remainingTime > 0 && remainingTime < timelimit * 1000;

 if(remainingTime <= 0  ){
    clearInterval(timer.current);
    modal.current.open();
 }

    function handleStart() {
        timer.current = setInterval(() => {
         setRemainingTime( prevRemainingTime => prevRemainingTime - 10);
        },  10)
    }
    function setTime  (){
    setRemainingTime(timelimit * 1000);
     
    }

    function handleStop() {
        clearInterval(timer.current);
        modal.current.open();
    }
    return (
        <section className="challenge">

            <ResultModal ref={modal} timeRemaining = {remainingTime} timelimit={timelimit} onReset={setTime}   />

            <h1>{title}</h1>

            {/* {timerExpired && <ResultModal result= 'Passed!' timelimit= {timelimit}/>} */}

            <p className="challenge-time">

                {timelimit} second{timelimit > 1 ? "s" : ""} to complete


            </p>
            <p>
                <button onClick={timerIsActive ? handleStop : handleStart}>
                    {timerIsActive ? 'Stop Challenge' : 'Start Challenge'}

                </button>
            </p>
            <p className={timerIsActive ? 'active ' : undefined}>
                {timerIsActive ? 'timer is running...' : 'timer stopped!'}
            </p>



        </section>
    )
}