import React from 'react';

const Model = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div>
      <div>
        <h2>{title}</h2>
        <button onClick={onClose}>Close</button>
      </div>
      <div>{children}</div>
    </div>
  );
};

export default Model;
