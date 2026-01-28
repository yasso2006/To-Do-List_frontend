import React from "react";
import Title from "./Title";
import Add from "./Add";
import List from "./List";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

function App() {
  const [list, setList] = useState([]);

  async function fetchList() {
    const result = await axios.get("https://to-do-list-backend-two-sooty.vercel.app/add");
    setList(result.data);
  }

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="container">
      <Title />
      <Add refreshList={fetchList} />
      <List list={list} refreshList={fetchList} />
    </div>
  );
}
export default App;
