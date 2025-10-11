function DifficultyContainer(props) {
  let visibility = "flex";
  if (props.VisibilityContainer === false) {
    visibility = "none";
  } else {
    visibility = "flex";
  }
  return (
    <div
      className="DifficultyContainer"
      style={{ padding: "1.5rem", alignSelf: "center", display: visibility }}
    >
      <div className="select-difficulty">Select a Difficulty Level</div>
      <div
        className="easy"
        onClick={(event) => {
          props.DifficultySelection(event);
          props.setVisibilityContainer(false);
          props.setLoaderVisibility("block");
          props.setCardNumber(props.map["EASY"]);
          props.setCounter(props.Counter + 1);
          props.setCardVisibility("flex");
        }}
      >
        EASY
      </div>
      <div
        className="medium"
        onClick={(event) => {
          props.DifficultySelection(event);
          props.setVisibilityContainer(false);
          props.setLoaderVisibility("block");
          props.setCardNumber(props.map["MEDIUM"]);
          props.setCounter(props.Counter + 1);
          props.setCardVisibility("flex");
        }}
      >
        MEDIUM
      </div>
      <div
        className="hard"
        onClick={(event) => {
          props.DifficultySelection(event);
          props.setVisibilityContainer(false);
          props.setLoaderVisibility("block");
          props.setCardNumber(props.map["HARD"]);
          props.setCounter(props.Counter + 1);
          props.setCardVisibility("flex");
        }}
      >
        HARD
      </div>
    </div>
  );
}
export default DifficultyContainer;
