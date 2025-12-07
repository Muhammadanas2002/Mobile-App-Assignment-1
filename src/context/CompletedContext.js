import React, { createContext, useState } from "react";

export const CompletedContext = createContext();

export const CompletedProvider = ({ children }) => {
  const [completed, setCompleted] = useState([]);

  const markCompleted = (exercise) => {
    setCompleted([...completed, exercise]);
  };

  return (
    <CompletedContext.Provider value={{ completed, markCompleted }}>
      {children}
    </CompletedContext.Provider>
  );
};
