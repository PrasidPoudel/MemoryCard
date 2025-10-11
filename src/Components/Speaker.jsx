import { useEffect, useState } from "react";
import Theme from "../assets/Dragon Ball - English.mp3";
function Speaker() {
  const [Counter, setCounter] = useState(0);
  const [Song, setSong] = useState({
    aud: new Audio(Theme),
    isPlaying: true,
  });
  function Toogle() {
    if (Song.isPlaying === false) {
      setSong({ ...Song, isPlaying: true });
      Song.aud.loop = true;
      Song.aud.play();
    } else if (Song.isPlaying === true) {
      setSong({ ...Song, isPlaying: false });
      Song.aud.pause();
    }
  }
  return (
    <>
      <div
        className="Speaker"
        onClick={(event) => {
          if (Counter % 2 === 0) {
            event.target.textContent = "🔇";
          } else {
            event.target.textContent = "🔊";
          }
          setCounter(Counter + 1);
          Toogle();
        }}
      >
        🔇
      </div>
    </>
  );
}
export default Speaker;
