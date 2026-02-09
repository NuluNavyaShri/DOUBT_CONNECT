import React from 'react';
import { Link } from 'react-router-dom';

const ThreadCard = ({ thread }) => {
  return (
    <div className="thread-card">
      <h3>{thread.title}</h3>
      <p>Created by: {thread.creator}</p>
      <p>Comments:</p>
      <ul>
        {thread.comments.slice(0, 3).map((comment, index) => (
          <li key={index}>{comment}</li>
        ))}
      </ul>
      <Link to={`/thread/${thread.id}`}>View Thread</Link>
    </div>
  );
};

export default ThreadCard;
