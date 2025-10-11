import { useState } from "react";
import Tilt from "react-parallax-tilt";
function Card(props) {
  function RandomizeArray(arr) {
    const array = [...arr];
    let currentIndex = array.length;

    // While there remain elements to shuffle...
    while (currentIndex != 0) {
      // Pick a remaining element...
      let randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;

      // And swap it with the current element.
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex],
        array[currentIndex],
      ];
    }
    return array;
  }

  return (
    <Tilt>
      <div
        className="Card"
        id={props.id}
        onClick={() => {
          let element = props.CurrentData.filter((ele) => ele.id === props.id);
          if (element[0].isClicked === true) {
            props.setDecision("lose");
            props.dialogbox.current.showModal();
            props.setCardArray([]);
            return;
          } else if (props.CurrentScore === props.CardNumber - 1) {
            props.setDecision("Won !!");
            props.dialogbox.current.showModal();
            props.setCardArray([]);
          }
          props.setCurrentScore((score) => score + 1);
          element[0].isClicked = true;
          props.setCardArray([]);
          let arr = RandomizeArray(props.CurrentData);
          props.setCurrentData(arr);
        }}
      >
        <img src={props.src} id={props.id} />
        <div className="CharacterName" id={props.id}>
          {props.Name}
        </div>
      </div>
    </Tilt>
  );
}
export default Card;
