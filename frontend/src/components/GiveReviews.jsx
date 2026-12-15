
import React, { useState } from "react";
import Popup from "reactjs-popup";

const GiveReviews = () => {
  const [savedReview, setSavedReview] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("doctorReview")) || null;
    } catch {
      return null;
    }
  });

  const [name, setName] = useState(savedReview?.name || "");
  const [rating, setRating] = useState(savedReview?.rating || "5");
  const [comment, setComment] = useState(savedReview?.comment || "");

  const handleSubmit = (e, close) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) {
      alert("Please enter your name and review.");
      return;
    }

    const reviewData = {
      name: name.trim(),
      rating,
      comment: comment.trim(),
      updatedAt: new Date().toISOString()
    };

    // Save a new review or update the existing review
    localStorage.setItem("doctorReview", JSON.stringify(reviewData));
    setSavedReview(reviewData);

    alert("Your review has been saved successfully!");
    close();
  };

  return (
    <div className="review-container">
      <h2>Give Your Review</h2>

      {savedReview && (
        <div>
          <p>Review saved for: {savedReview.name}</p>
          <button type="button" disabled>
            Review Given
          </button>
        </div>
      )}

      <Popup
        trigger={
          <button type="button">
            {savedReview ? "Update Review" : "Give Review"}
          </button>
        }
        modal
        nested
      >
        {(close) => (
          <div className="review-popup">
            <h2>{savedReview ? "Update Your Review" : "Give Your Review"}</h2>

            <form onSubmit={(e) => handleSubmit(e, close)}>
              <label>Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label>Rating</label>
              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              >
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Very Good</option>
                <option value="3">3 - Good</option>
                <option value="2">2 - Average</option>
                <option value="1">1 - Poor</option>
              </select>

              <label>Your Review</label>
              <textarea
                placeholder="Write your feedback..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />

              <button type="submit">
                {savedReview ? "Update Review" : "Submit Review"}
              </button>

              <button type="button" onClick={close}>
                Cancel
              </button>
            </form>
          </div>
        )}
      </Popup>
    </div>
  );
};

export default GiveReviews;
