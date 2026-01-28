import axios from "axios";
import React from "react";
import Check from "./Check";

function List({ list, refreshList }) {
  async function finished(id, finish) {
    const res = await axios.post("https://to-do-list-backend-two-sooty.vercel.app/finish", {
      id,
      finish: !finish,
    });
    refreshList();
  }

  async function Delete(id) {
    const res = await axios.post("https://to-do-list-backend-two-sooty.vercel.app/delete", { id });
    refreshList();
  }

  return (
    <div>
      <ul>
        {list.map((list) => {
          return (
            <li key={list.id} className="list">
              <div className="task">
                <label className="custom-checkbox">
                  <input
                    type="checkbox"
                    checked={list.finish}
                    onChange={() => finished(list.id, list.finish)}
                    className="check"
                  />
                  <span className="checkmark">{list.finish && <Check />}</span>
                </label>
                <span
                  style={{
                    textDecoration: list.finish ? "line-through" : "none",
                    color: list.finish && "#bbb9bb",
                  }}
                >
                  {list.task}
                </span>
              </div>
              <button className="btn-delete" onClick={() => Delete(list.id)}>
                &times;
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
export default List;
