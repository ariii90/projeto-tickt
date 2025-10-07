import React from 'react';
import { COLORS } from '../context/TicketContext';

// Simula um componente de visualização (View) com classes Tailwind
export const View = ({ children, className = '' }) => <div className={`p-4 ${className}`}>{children}</div>;
// Simula um texto (Text)
export const Text = ({ children, className = '' }) => <span className={`text-gray-800 ${className}`}>{children}</span>;

// Simula um botão clicável (TouchableOpacity)
export const TouchableOpacity = ({ onPress, children, className = '', disabled = false }) => (
  <button
    onClick={disabled ? null : onPress}
    disabled={disabled}
    className={`w-full p-4 font-bold text-center text-white rounded-lg shadow-md transition duration-200 ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90'} ${className}`}
  >
    {children}
  </button>
);

// Simula um campo de entrada (TextInput)
export const TextInput = ({ value, onChangeText, placeholder, secureTextEntry = false, keyboardType = 'default' }) => (
  <input
    type={secureTextEntry ? 'password' : (keyboardType === 'numeric' ? 'number' : 'text')}
    value={value}
    onChange={e => onChangeText(e.target.value)}
    placeholder={placeholder}
    className="w-full p-3 mb-4 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
  />
);

// Header Personalizado para Telas
export const ScreenHeader = ({ title, colorClass, onLogout }) => (
  <div className={`p-6 pt-10 text-white ${colorClass} flex justify-between items-center shadow-lg`}>
    <h1 className="text-2xl font-bold">{title}</h1>
    {onLogout && (
      <button 
        onClick={onLogout} 
        className="text-sm font-semibold bg-white bg-opacity-20 p-2 rounded-full hover:bg-opacity-30 transition"
      >
        Sair
      </button>
    )}
  </div>
);
