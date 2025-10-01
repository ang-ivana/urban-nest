import React from "react";
import '../styles/main.css';

function TertiaryBtn({ text, onClick }) {
  return (
    <button className="tertiaryBtn  button" onClick={onClick}>
      <span>{text}</span>
    </button>
  );
}
export default TertiaryBtn;