import React, { useState } from 'react';
import { submitFeedback } from '../api';

export default function SubmitFeedback() {
  const [form, setForm] = useState({ transportType: 'bus', routeNumber: '', feedbackText: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitFeedback(form);
    alert('Feedback submitted!');
    setForm({ transportType: 'bus', routeNumber: '', feedbackText: '' });
  };

  return (
    <form class="container" onSubmit={handleSubmit}>
      <h2>Submit Transport Feedback</h2>
      <select value={form.transportType} onChange={(e) => setForm({ ...form, transportType: e.target.value })}>
        <option value="bus">Bus</option>
        <option value="train">Train</option>
        <option value="metro">Metro</option>
      </select><br />
      <input placeholder="Route Number" value={form.routeNumber} onChange={(e) => setForm({ ...form, routeNumber: e.target.value })} required /><br />
      <textarea placeholder="Your feedback" value={form.feedbackText} onChange={(e) => setForm({ ...form, feedbackText: e.target.value })} required /><br />
      <button type="submit">Submit</button>
    </form>
  );
}
