import React, { useState } from 'react';
import axios from 'axios';

const FeedbackForm = () => {
  const [feedback, setFeedback] = useState({
    transportType: '',
    routeNumber: '',
    feedbackText: ''
  });

  const handleChange = (e) => {
    setFeedback({ ...feedback, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/feedback', feedback);
      alert('Feedback submitted!');
      setFeedback({ transportType: '', routeNumber: '', feedbackText: '' });
    } catch (error) {
      console.error(error);
      alert('Something went wrong.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Submit Feedback</h2>
      <label>
        Transport Type:
        <select name="transportType" value={feedback.transportType} onChange={handleChange} required>
          <option value="">Select</option>
          <option value="bus">Bus</option>
          <option value="train">Train</option>
          <option value="metro">Metro</option>
        </select>
      </label>
      <br />
      <label>
        Route Number:
        <input type="text" name="routeNumber" value={feedback.routeNumber} onChange={handleChange} required />
      </label>
      <br />
      <label>
        Feedback:
        <textarea name="feedbackText" value={feedback.feedbackText} onChange={handleChange} required />
      </label>
      <br />
      <button type="submit">Submit</button>
    </form>
  );
};

export default FeedbackForm;
