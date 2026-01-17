import { useEffect } from "react";
import Header from "./Header.js";
import Main from "./Main.js";
import axios from "axios";

function App() {
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:8000/questions");
        console.log(res.data);
      } catch (error) {
        console.log("Error", error);
      }
    };
    fetchData();
  }, []);
  return (
    <>
      <div className="app">
        <Header />
      </div>

      <Main>
        <p>1/15</p>
        <p>Questions ?</p>
      </Main>
    </>
  );
}

export default App;
