import React from 'react';
import { COLORS } from '../context/TicketContext';

// Simula um componente de visualização (View) com classes Tailwind
export const View = ({ children, className = '' }) => <div className={`p-4 ${className}`}>{children}</div>;
// Simula um texto (Text)
export const Text = ({ children, className = '' }) => <span className={`text-gray-800 ${className}`}>{children}</span>;

// Simula um botão clicável (TouchableOpacity)
// NOTA: Todos os componentes aqui são EXPORTAÇÕES NOMEADAS (`export const ...`).
export const TouchableOpacity = ({ onPress, children, className = '', disabled = false }) => (
  <button
    onClick={disabled ? null : onPress}
    disabled={disabled}
    className={`w-full p-4 font-bold text-center text-white rounded-lg shadow-md transition duration-200 ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90'} ${className}`}
  >
    {children}
  </button>
);