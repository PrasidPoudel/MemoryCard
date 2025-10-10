import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import DifficultyContainer from "./Components/Difficulty";
import header from "./assets/image.png";
import Speaker from "./Components/Speaker";
import Card from "./Components/Card";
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
  const [CurrentData, setCurrentData] = useState([]);
  const [CardArray, setCardArray] = useState([]);
  const [CardVisibility, setCardVisibility] = useState("none");
  const [C, setC] = useState(0);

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
      />
    );
  }

  const DifficultySelection = (event) => {
    setDifficulty(event.currentTarget.textContent);
  };

  function MapDataAndDifficulty(data) {
    if (Difficulty === "EASY") {
      setCurrentData(() => GetData(6, 51, data));
    } else if (Difficulty === "MEDIUM") {
      setCurrentData(() => GetData(12, 45, data));
    } else if (Difficulty === "HARD") {
      setCurrentData(() => GetData(56, 2, data));
    }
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
      fetch("https://dragonball-api.com/api/characters?limit=58")
        .then((response) => response.json())
        .then((data) => {
          data.items = data.items.map((character) => ({
            ...character,
            isClicked: false,
          }));
          MapDataAndDifficulty(data.items);
        })
        .then(setLoaderVisibility("hidden"))
        .then(setCardVisibility("flex"));
    }, "500");
  }, [C]);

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
              setCurrentData([]);
              setCardVisibility("none");
              setCardArray([]);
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
          Counter={C}
          setCounter={setC}
          map={map}
        />
        <div className="ContainerCards" style={{ display: CardVisibility }}>
          {CardArray}
        </div>
        <Speaker />
      </div>
    </>
  );
}

export default App;
