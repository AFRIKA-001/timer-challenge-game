import {useImperativeHandle ,useRef} from 'react';
import {createPortal}from 'react-dom';


export default function ResultModal({ result, timelimit ,ref , timeRemaining,onReset}) {
    const dialog = useRef();

    const userLost = timeRemaining <= 0;
    const formattedTimeRemaining = (timeRemaining / 1000).toFixed(2);
    const score = Math.round((timeRemaining /(timelimit *1000))*100);

    useImperativeHandle(ref, () => {
        return {
            open (){
                dialog.current.showModal();
            }
        };
    } );
        
    return  createPortal(
        <dialog className="result-modal" ref ={dialog}>
          {userLost && <h1>You lost😢!</h1>}
          {!userLost &&  <h1>You won🎉!</h1>}
          <strong><h2>Your score is {score} out of 100!</h2></strong>

         
            <p>The time  limit for the challenge was <strong>{timelimit}</strong> second{timelimit > 1 ? "s" : ""}.
            </p>
            <p>You stopped the challenge with <strong> {formattedTimeRemaining} second{formattedTimeRemaining > 1 ? "s" : ""} </strong> 
            left
            </p>
            <form method="dialog" onSubmit={onReset}>
                <button>Close</button>
            </form>
        </dialog>,
        document.getElementById('modal')
    );
}