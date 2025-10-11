import { useEffect, useState, useRef } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import DifficultyContainer from "./Components/Difficulty";
import header from "./assets/image.png";
import Speaker from "./Components/Speaker";
import Card from "./Components/Card";
import loader from "./assets/ball.png";
import "./App.css";
import GameOver from "./Components/GameOver";

function App() {
  let map = {
    EASY: 6,
    MEDIUM: 12,
    HARD: 56,
  };

  const [CardNumber, setCardNumber] = useState(0);
  const [Difficulty, setDifficulty] = useState("");
  const [VisibilityContainer, setVisibilityContainer] = useState(true);
  const [loaderVisibility, setLoaderVisibility] = useState("none");
  const [CurrentData, setCurrentData] = useState([]);
  const [CardArray, setCardArray] = useState([]);
  const [CardVisibility, setCardVisibility] = useState("none");
  const [C, setC] = useState(0);
  const [CurrentScore, setCurrentScore] = useState(0);
  const [BestScore, setBestScore] = useState(0);
  const [Decision, setDecision] = useState("");
  const dialogbox = useRef(null);
  console.log(CurrentData);
  if (CurrentScore > BestScore) {
    setBestScore(CurrentScore);
    setCardArray([]);
  }
  for (let i = 0; i < CurrentData.length; i++) {
    CardArray.push(
      <Card
        src={CurrentData[i].image}
        Name={CurrentData[i].name}
        id={CurrentData[i].id}
        CurrentData={CurrentData}
        obj={CurrentData[i]}
        setCardArray={setCardArray}
        setCurrentData={setCurrentData}
        CurrentScore={CurrentScore}
        setCurrentScore={setCurrentScore}
        CardNumber={CardNumber}
        setDecision={setDecision}
        dialogbox={dialogbox}
      />
    );
  }
  const DifficultySelection = (event) => {
    setDifficulty(event.currentTarget.textContent);
  };

  function MapDataAndDifficulty(data) {
    setCurrentData(GetData(map[Difficulty], 57 - map[Difficulty], data));
  }

  function GetData(ItemNumbers, RandomNumber, data) {
    let array = [];
    let random = Math.floor(Math.random() * RandomNumber);
    for (let i = random; i < random + ItemNumbers; i++) {
      array.push(data[i]);
    }
    return array;
  }

  useEffect(() => {
    setTimeout(() => {
      fetch("https://dragonball-api.com/api/characters?limit=58", {
        mode: "cors",
        header: "Access-Control-Allow-Origin",
      })
        .then((response) => response.json())
        .then((data) => {
          data.items = data.items.map((character) => ({
            ...character,
            isClicked: false,
          }));
          MapDataAndDifficulty(data.items);
        })
        .then(setLoaderVisibility("none"));
    }, "500");
  }, [C]);

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: "6rem" }}>
        <div>
          <img
            src={header}
            style={{ height: "160px" }}
            className="title"
            onClick={(event) => {
              setVisibilityContainer(true);
              setLoaderVisibility("none");
              setCurrentData([]);
              setCardVisibility("none");
              setCardArray([]);
              setCurrentScore(0);
            }}
          ></img>
        </div>
        <img
          src={loader}
          className="loader"
          style={{ display: loaderVisibility }}
        />
        <div className="scoreContainer">
          <div>CurrentScore: {CurrentScore}</div>
          <div>BestScore: {BestScore}</div>
        </div>
        <DifficultyContainer
          VisibilityContainer={VisibilityContainer}
          DifficultySelection={DifficultySelection}
          setVisibilityContainer={setVisibilityContainer}
          setLoaderVisibility={setLoaderVisibility}
          setCardNumber={setCardNumber}
          Counter={C}
          setCardVisibility={setCardVisibility}
          setCounter={setC}
          map={map}
        />
        <div className="ContainerCards" style={{ display: CardVisibility }}>
          {CardArray}
        </div>
        <Speaker />
        <GameOver
          Decision={Decision}
          ref={dialogbox}
          setCardVisibility={setCardVisibility}
          setVisibilityContainer={setVisibilityContainer}
          setCardArray={setCardArray}
          setCurrentScore={setCurrentScore}
          setCurrentData={setCurrentData}
        />
      </div>
    </>
  );
}

export default App;
