import React from 'react';
// CORREÇÃO: Adicionando a extensão .jsx
import { TicketProvider, useTickets } from './context/TicketContext.jsx'; 

// Importa as telas (estas já estavam corretas, mas garantimos a consistência)
import LoginScreen from './screens/LoginScreen';
import ReceiveTicketScreen from './screens/ReceiveTicketScreen';
import ValidateTicketScreen from './screens/ValidateTicketScreen';
import AdminScreen from './screens/AdminScreen';

// --- App Principal (Roteamento Simulado) ---

const AppRouter = () => {
  const { state, dispatch } = useTickets();

  const renderScreen = () => {
    if (!state.isLoggedIn) {
      return <LoginScreen />;
    }

    switch (state.currentScreen) {
      case 'ReceiveTicket':
        return <ReceiveTicketScreen />;
      case 'ValidateTicket':
        return <ValidateTicketScreen />;
      case 'Admin':
        return <AdminScreen />;
      default:
        // Se o usuário estiver logado, mas em uma tela inválida, redireciona para a tela inicial do seu papel.
        return state.user.role === 'student' ? <ReceiveTicketScreen /> : <AdminScreen />;
    }
  };

  const isAdm = state.user?.role === 'admin';

  return (
    <div className="w-full h-screen mx-auto my-0 bg-gray-100 flex justify-center items-center">
      <div className="w-full max-w-md h-full shadow-2xl bg-white relative overflow-hidden">
        {renderScreen()}

        {/* Botões de Navegação para ADM/Atendente (Facilita a troca de telas de gerenciamento) */}
        {isAdm && (
          <div className="absolute bottom-0 left-0 right-0 flex justify-around bg-white border-t border-gray-200 p-2 shadow-inner">
            <button 
              onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'Admin' })}
              className={`p-2 text-sm font-medium ${state.currentScreen === 'Admin' ? 'text-orange-600' : 'text-gray-500'}`}
            >
              ADM
            </button>
            <button 
              onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'ValidateTicket' })}
              className={`p-2 text-sm font-medium ${state.currentScreen === 'ValidateTicket' ? 'text-blue-600' : 'text-gray-500'}`}
            >
              Validar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// O componente App envolve o roteador com o provedor de contexto
const App = () => (
  <TicketProvider>
    <AppRouter />
  </TicketProvider>
);

export default App;

