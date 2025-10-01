import React from "react";
import TertiaryBtn from "./TertiaryBtn";
import { useCard } from "../hooks/useCard";

function TextCard(props) {
  const { title, text } = useCard(props);
  return (
    <div className="text-card">
      <h3 className="text-card-title">{title}</h3>
      <p className="text-card-info">{text}</p>
      <TertiaryBtn text="View More" />
    </div>
  );
}

export default TextCard;