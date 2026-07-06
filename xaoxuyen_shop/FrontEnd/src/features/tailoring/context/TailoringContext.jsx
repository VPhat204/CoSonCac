import React, { createContext, useContext } from 'react';
import { tailoringService } from '../services/tailoring.service';

const TailoringContext = createContext();

export function TailoringProvider({ children }) {
  const submitTailoringRequest = async (tailoringData) => {
    return tailoringService.createTailoringRequest(tailoringData);
  };

  return (
    <TailoringContext.Provider value={{
      submitTailoringRequest
    }}>
      {children}
    </TailoringContext.Provider>
  );
}

export function useTailoring() {
  const context = useContext(TailoringContext);
  if (!context) {
    throw new Error('useTailoring must be used within a TailoringProvider');
  }
  return context;
}
