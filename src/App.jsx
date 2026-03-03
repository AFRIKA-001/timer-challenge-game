import Player from './components/Player.jsx';
import TimerChallenge from './components/TimerChallenge.jsx';

function App() {
  return (
    <>
      <Player />
      <div id="challenges"></div>
      <TimerChallenge title="esiest" timelimit={10} />
      <TimerChallenge title="easy" timelimit={2} />
      <TimerChallenge title="harder" timelimit={1} />
      <TimerChallenge title="pros only" timelimit={0.5} />
    </>
  );
}

export default App;
