import "./App.css";
import spotify from "/src/assets/icons/spotify.svg";
import Title from "./components/title";
import Text from "./components/text";
import Btn from "./components/btn";

function App() {
  return (
    <div className="container">
      <img className="spotify" src={spotify} alt="" />
      <div className="content">
        <Title />
        <Text />
        <div className="btns">
          <Btn />
        </div>
      </div>
    </div>
  );
}

export default App;
