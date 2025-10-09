import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import DifficultyContainer from "./Components/Difficulty";
import header from "./assets/image.png";
import Speaker from "./Components/Speaker";
import loader from "./assets/ball.png";
import "./App.css";

function App() {
  let map = {
    EASY: 6,
    MEDIUM: 12,
    HARD: 56,
  };

  const [CardNumber, setCardNumber] = useState(0);
  const [Difficulty, setDifficulty] = useState("");
  const [VisibilityContainer, setVisibilityContainer] = useState(true);
  const [loaderVisibility, setLoaderVisibility] = useState("hidden");
  const [DataCollection, setDataCollection] = useState([]);

  const DifficultySelection = (event) => {
    setDifficulty(event.currentTarget.textContent);
  };

  useEffect(() => {
    setTimeout(() => {
      fetch("https://dragonball-api.com/api/characters?limit=58")
        .then((response) => response.json())
        .then((data) => setDataCollection(data))
        .then(setLoaderVisibility("hidden"));
    }, "500");
  }, [Difficulty]);

  console.log(DataCollection);
  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: "8rem" }}>
        <div>
          <img
            src={header}
            style={{ height: "160px" }}
            className="title"
            onClick={(event) => {
              setVisibilityContainer(true);
              setLoaderVisibility("hidden");
              setDataCollection([]);
            }}
          ></img>
        </div>
        <img
          src={loader}
          className="loader"
          style={{ visibility: loaderVisibility }}
        />
        <DifficultyContainer
          VisibilityContainer={VisibilityContainer}
          DifficultySelection={DifficultySelection}
          setVisibilityContainer={setVisibilityContainer}
          setLoaderVisibility={setLoaderVisibility}
          setCardNumber={setCardNumber}
          map={map}
        />
      </div>
      <Speaker />
    </>
  );
}

export default App;
