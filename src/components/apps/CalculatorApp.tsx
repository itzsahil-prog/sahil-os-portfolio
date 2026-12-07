import { useState } from 'react';

export function CalculatorApp() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isNewNumber, setIsNewNumber] = useState(true);

  const handleNum = (num: string) => {
    if (isNewNumber) {
      setDisplay(num);
      setIsNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOp = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setIsNewNumber(true);
  };

  const calculate = () => {
    try {
      // Safe eval for simple calculator
      const result = new Function('return ' + equation + display)();
      setDisplay(String(result));
      setEquation('');
      setIsNewNumber(true);
    } catch (e) {
      setDisplay('Error');
      setIsNewNumber(true);
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
    setIsNewNumber(true);
  };

  const Button = ({ children, onClick, className = '' }: any) => (
    <button 
      onClick={onClick}
      className={`h-12 rounded-full text-xl font-medium flex items-center justify-center transition-colors active:scale-95 ${className}`}
    >
      {children}
    </button>
  );

  return (
    <div className="h-full w-full bg-[#1c1c1e] flex flex-col p-4 text-white select-none">
      <div className="flex-1 flex flex-col justify-end items-end pb-4 px-2">
        <div className="text-gray-400 text-xl h-8">{equation}</div>
        <div className="text-6xl font-light tracking-tight truncate w-full text-right">{display}</div>
      </div>
      
      <div className="grid grid-cols-4 gap-3">
        <Button onClick={clear} className="bg-[#a5a5a5] text-black hover:bg-[#d4d4d4]">AC</Button>
        <Button onClick={() => setDisplay(String(parseFloat(display) * -1))} className="bg-[#a5a5a5] text-black hover:bg-[#d4d4d4]">+/-</Button>
        <Button onClick={() => setDisplay(String(parseFloat(display) / 100))} className="bg-[#a5a5a5] text-black hover:bg-[#d4d4d4]">%</Button>
        <Button onClick={() => handleOp('/')} className="bg-[#ff9f0a] hover:bg-[#ffb340]">÷</Button>
        
        <Button onClick={() => handleNum('7')} className="bg-[#333333] hover:bg-[#4d4d4d]">7</Button>
        <Button onClick={() => handleNum('8')} className="bg-[#333333] hover:bg-[#4d4d4d]">8</Button>
        <Button onClick={() => handleNum('9')} className="bg-[#333333] hover:bg-[#4d4d4d]">9</Button>
        <Button onClick={() => handleOp('*')} className="bg-[#ff9f0a] hover:bg-[#ffb340]">×</Button>
        
        <Button onClick={() => handleNum('4')} className="bg-[#333333] hover:bg-[#4d4d4d]">4</Button>
        <Button onClick={() => handleNum('5')} className="bg-[#333333] hover:bg-[#4d4d4d]">5</Button>
        <Button onClick={() => handleNum('6')} className="bg-[#333333] hover:bg-[#4d4d4d]">6</Button>
        <Button onClick={() => handleOp('-')} className="bg-[#ff9f0a] hover:bg-[#ffb340]">-</Button>
        
        <Button onClick={() => handleNum('1')} className="bg-[#333333] hover:bg-[#4d4d4d]">1</Button>
        <Button onClick={() => handleNum('2')} className="bg-[#333333] hover:bg-[#4d4d4d]">2</Button>
        <Button onClick={() => handleNum('3')} className="bg-[#333333] hover:bg-[#4d4d4d]">3</Button>
        <Button onClick={() => handleOp('+')} className="bg-[#ff9f0a] hover:bg-[#ffb340]">+</Button>
        
        <Button onClick={() => handleNum('0')} className="bg-[#333333] hover:bg-[#4d4d4d] col-span-2 !justify-start pl-8">0</Button>
        <Button onClick={() => handleNum('.')} className="bg-[#333333] hover:bg-[#4d4d4d]">.</Button>
        <Button onClick={calculate} className="bg-[#ff9f0a] hover:bg-[#ffb340]">=</Button>
      </div>
    </div>
  );
}
