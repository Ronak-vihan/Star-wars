import Navbar from "./components/Navbar";
import Planets from "./components/Planets";
import People from "./components/People";
import { useState } from "react";

function App() {
  const [page, setpage] = useState("planets");
  return (
    <div className="App">
      <h1>Star Wars Info</h1>
      <Navbar setpage={setpage} />
      <div className="content"></div>
      {page === "planets" ? <Planets /> : <People />}
    </div>
  );
}

export default App;
