import React from "react";
import '../styles/main.css';

function SecondaryBtn({ text, onClick }) {
  return (
    <button className="secondaryBtn  button" onClick={onClick}>
      <span>{text}</span>
    </button>
  );
}
export default SecondaryBtn;