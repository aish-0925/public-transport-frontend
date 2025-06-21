import React, { useEffect, useState } from 'react';
import { getFeedback, updateFeedbackStatus } from '../api';
// import '../App.css';

export default function AdminDashboard() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    const res = await getFeedback();
    setFeedbacks(res.data);
  };

  const markReviewed = async (id) => {
    await updateFeedbackStatus(id, 'reviewed');
    fetchFeedback();
  };

  return (
    <div class="admin-dashboard">
      <h2>Admin - Feedback Dashboard</h2>
      {feedbacks.map(f => (
        <div key={f._id} style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
          <p><strong>Type:</strong> {f.transportType}</p>
          <p><strong>Route:</strong> {f.routeNumber}</p>
          <p><strong>Feedback:</strong> {f.feedbackText}</p>
          <p><strong>Status:</strong> {f.status}</p>
          {f.status === 'new' && <button onClick={() => markReviewed(f._id)}>Mark as Reviewed</button>}
        </div>
      ))}
    </div>
  );
}
