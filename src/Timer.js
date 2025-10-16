import React, { useState, useEffect, useRef } from 'react';  
  
const Timer = () => {  
  const [timeLeft, setTimeLeft] = useState(60); // начальное время в секундах  
  const [isRunning, setIsRunning] = useState(false);  
  const intervalRef = useRef(null);  
  
  useEffect(() => {  
    if (isRunning && timeLeft > 0) {  
      intervalRef.current = setInterval(() => {  
        setTimeLeft(prev => prev - 1);  
      }, 1000);  
    }  
      
    return () => clearInterval(intervalRef.current);  
  }, [isRunning, timeLeft]);  
  
  useEffect(() => {  
    if (timeLeft <= 0) {  
      setIsRunning(false);  
      alert('Время истекло!');  
    }  
  }, [timeLeft]);  
  
  const startTimer = () => {  
    setIsRunning(true);  
  };  
  
  const stopTimer = () => {  
    setIsRunning(false);  
  };  
  
  const resetTimer = () => {  
    setTimeLeft(60);  
    setIsRunning(false);  
  };  
  
  const handleKeyPress = (e) => {  
    if (e.key === 'Enter') {  
      startTimer();  
    } else if (e.key === 'Escape') {  
      stopTimer();  
    } else if (e.key === 'r') {  
      resetTimer();  
    }  
  };  
  
  useEffect(() => {  
    document.addEventListener('keypress', handleKeyPress);  
    return () => {  
      document.removeEventListener('keypress', handleKeyPress);  
    };  
  }, );  
  
  return (  
    <div>  
      <h2>Таймер: {timeLeft} секунд</h2>  
      <button onClick={startTimer} disabled={isRunning}>  
        Старт  
      </button>  
      <button onClick={stopTimer} disabled={!isRunning}>  
        Стоп  
      </button>  
      <button onClick={resetTimer}>Сброс</button>  
      <p >  
        Управление с клавиатуры:<br />  
        <strong>Enter</strong> - старт<br />  
        <strong>Escape</strong> - стоп<br />  
        <strong>R</strong> - сброс  
      </p>  
    </div>  
  );  
};  
  
export default Timer;  
