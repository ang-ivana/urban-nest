import React from "react";
import '../styles/main.css';

function PrimaryBtn({ text, onClick }) {
  return (
    <button className="primaryBtn button" onClick={onClick}>
      <span>{text}</span>
    </button>
  );
}
export default PrimaryBtn;