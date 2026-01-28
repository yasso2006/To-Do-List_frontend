import React, { useState } from "react";
import axios from "axios";

function Add({refreshList}) {
  const [task, settask] = useState("");
  function addTask(event) {
    settask(event.target.value);
  }

  async function sendData() {
    if (!task) {
      alert("Enter a task please!");
    } else {
      const send = await axios.post("https://to-do-list-backend-two-sooty.vercel.app/add", {
        value: task,
      });
      settask("");
      refreshList();
    }
  }

  return (
    <div className="add">
      <input
        onChange={addTask}
        type="text"
        placeholder="Enter a task"
        value={task}
      />
      <button onClick={sendData} className="btn-add">
        Add
      </button>
    </div>
  );
}
export default Add;
