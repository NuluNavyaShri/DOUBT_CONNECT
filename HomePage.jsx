import React, { useState, useEffect } from 'react';
import ThreadCard from './ThreadCard';
import Search from './Search';

const HomePage = () => {
  const [threads, setThreads] = useState([]);

  useEffect(() => {
    // Fetch threads from API or Firebase
    setThreads([
      { id: 1, title: 'React Hooks', creator: 'John Doe', comments: ['Great post!', 'Helpful!'] },
      { id: 2, title: 'Tailwind CSS Setup', creator: 'Jane Smith', comments: ['Nice tutorial!', 'Thanks!'] }
    ]);
  }, []);

  return (
    <div className="home-container">
      <h2>Welcome to Doubt Connect</h2>
      <Search />
      <div className="threads-container">
        {threads.map((thread) => (
          <ThreadCard key={thread.id} thread={thread} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
