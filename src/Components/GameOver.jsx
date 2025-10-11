import { useRef } from "react";

function GameOver(props) {
  return (
    <>
      <dialog ref={props.ref}>
        <div>You {props.Decision}</div>
        <button
          onClick={(event) => {
            props.ref.current.close();
            props.setCardVisibility("none");
            props.setVisibilityContainer(true);
            props.setCardArray([]);
            props.setCurrentData([]);
            props.setCurrentScore(0);
          }}
        >
          Back to Home
        </button>
      </dialog>
    </>
  );
}
export default GameOver;
