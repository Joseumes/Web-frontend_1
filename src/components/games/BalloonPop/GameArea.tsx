import React from 'react';

interface Props {
  children: React.ReactNode;
}

const GameArea = ({ children }: Props) => {
  return (
    <div className="relative flex-grow bg-white/50 backdrop-blur rounded-2xl shadow-inner overflow-hidden">
      {children}
    </div>
  );
};

export default GameArea;