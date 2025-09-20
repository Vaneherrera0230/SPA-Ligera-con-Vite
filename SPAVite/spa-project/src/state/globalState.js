import React, { createContext, useContext, useEffect, useState } from 'react';

const GlobalStateContext = createContext();

export const useGlobalState = () => {
  return useContext(GlobalStateContext);
};

export const GlobalStateProvider = ({ children }) => {
  const [counter, setCounter] = useState(() => {
    const savedCounter = localStorage.getItem('counter');
    return savedCounter !== null ? JSON.parse(savedCounter) : 0;
  });

  useEffect(() => {
    localStorage.setItem('counter', JSON.stringify(counter));
  }, [counter]);

  const increment = () => setCounter((prev) => prev + 1);
  const decrement = () => setCounter((prev) => prev - 1);

  return (
    <GlobalStateContext.Provider value={{ counter, increment, decrement }}>
      {children}
    </GlobalStateContext.Provider>
  );
};