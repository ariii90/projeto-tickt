import { useState, useEffect } from 'react';
import { useTickets } from '../context/TicketContext'; // Importar apenas para obter as constantes

// Constantes de tempo (re-definidas ou importadas, para simplificar vamos re-definir)
const INTERVAL_START_HOUR = 12;
const INTERVAL_START_MINUTE = 0;
const RECEIVE_WINDOW_MINUTES = 5;

// --- Lógica de Tempo ---
export const useIntervalLogic = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calcula os horários chave
  const intervalStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), INTERVAL_START_HOUR, INTERVAL_START_MINUTE, 0);
  const receiveWindowStart = new Date(intervalStart.getTime() - RECEIVE_WINDOW_MINUTES * 60 * 1000);

  const isReceiveWindowActive = now >= receiveWindowStart && now < intervalStart;
  const isIntervalActive = now >= intervalStart && now < new Date(intervalStart.getTime() + 60 * 60 * 1000); // Intervalo de 1h

  const timeToStart = intervalStart - now;
  const timeToEnd = new Date(intervalStart.getTime() + 60 * 60 * 1000) - now;

  // Formata o tempo em HH:MM:SS
  const formatTime = (ms) => {
    if (ms < 0) return "00:00:00";
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  return {
    isReceiveWindowActive,
    isIntervalActive,
    timeToStart: formatTime(timeToStart),
    timeToEnd: formatTime(timeToEnd),
    intervalStartHour: INTERVAL_START_HOUR,
    intervalStartMinute: INTERVAL_START_MINUTE,
  };
};

// --- Mock de Localização ---
export const useLocationMock = () => {
  const [isInsideRegion, setIsInsideRegion] = useState(true); // Simula "dentro da escola"

  // Simula a verificação de localização com um pequeno delay
  const checkLocation = () => {
    return new Promise(resolve => {
      setTimeout(() => {
        // Mock: 90% de chance de estar dentro da região
        const inside = Math.random() < 0.9;
        setIsInsideRegion(inside);
        resolve(inside);
      }, 500);
    });
  };

  return { isInsideRegion, checkLocation };
};