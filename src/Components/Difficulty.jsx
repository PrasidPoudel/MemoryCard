function DifficultyContainer(props) {
  let visibility = "visible";
  if (props.VisibilityContainer === false) {
    visibility = "hidden";
  } else {
    visibility = "visible";
  }
  return (
    <div
      className="DifficultyContainer"
      style={{ padding: "1.5rem", alignSelf: "center", visibility: visibility }}
    >
      <div className="select-difficulty">Select a Difficulty Level</div>
      <div
        className="easy"
        onClick={(event) => {
          props.DifficultySelection(event);
          props.setVisibilityContainer(false);
          props.setLoaderVisibility("visible");
          props.setCardNumber(props.map["EASY"]);
        }}
      >
        EASY
      </div>
      <div
        className="medium"
        onClick={(event) => {
          props.DifficultySelection(event);
          props.setVisibilityContainer(false);
          props.setLoaderVisibility("visible");
          props.setCardNumber(props.map["MEDIUM"]);
        }}
      >
        MEDIUM
      </div>
      <div
        className="hard"
        onClick={(event) => {
          props.DifficultySelection(event);
          props.setVisibilityContainer(false);
          props.setLoaderVisibility("visible");
          props.setCardNumber(props.map["HARD"]);
        }}
      >
        HARD
      </div>
    </div>
  );
}
export default DifficultyContainer;
