import React from "react";
const ReviewCard = ({ profImg, profName, country, review }) => {
  return (
    <div className="review-card">
      <div className="review-card-top">
        <img src={profImg} alt="profile img" width={50} height={50} />
        <div className="profile-info">
          <h3>{profName}</h3>
          <p>{country}</p>
        </div>
      </div>
      <div className="review-text">
        {review}
      </div>
    </div>
  )
};
export default ReviewCard;