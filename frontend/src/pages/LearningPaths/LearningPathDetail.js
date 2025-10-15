import React from 'react';
import { useParams } from 'react-router-dom';

const LearningPathDetail = () => {
  const { id } = useParams();
  
  return (
    <div className="container">
      <h1>Learning Path Detail</h1>
      <p>Viewing learning path ID: {id}</p>
    </div>
  );
};

export default LearningPathDetail;