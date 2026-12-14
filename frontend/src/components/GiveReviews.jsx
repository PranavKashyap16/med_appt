
import React, { useState } from "react";

const GiveReviews = () => {
  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!comment.trim()) {
      alert("Please enter your review.");
      return;
    }

    setSubmitted(true);
    alert("Thank you! Your review has been submitted.");
  };

  return (
    <div className="review-container">
      <h2>Give Your Review</h2>

      <form onSubmit={handleSubmit}>
        <label>Rating</label>

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          disabled={submitted}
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
          disabled={submitted}
          required
        />

        <button type="submit" disabled={submitted}>
          {submitted ? "Review Submitted" : "Submit Review"}
        </button>
      </form>
    </div>
  );
};

export default GiveReviews;
