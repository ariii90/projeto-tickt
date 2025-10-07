import React from 'react';
// CORREÇÃO: Removendo a extensão .jsx para resolver o problema de "Could not resolve"
import { TicketProvider, useTickets } from './context/TicketContext'; 

// CORREÇÃO: Removendo a extensão .jsx das importações das telas
import LoginScreen from './screens/LoginScreen';
import ReceiveTicketScreen from './screens/ReceiveTicketScreen';
import ValidateTicketScreen from './screens/ValidateTicketScreen';
import AdminScreen from './screens/AdminScreen';

// --- App Principal (Roteamento Simulado) ---

/**
 * Componente responsável pela lógica de roteamento e exibição condicional de telas.
 */
const AppRouter = () => {
  const { state, dispatch } = useTickets();

  // Função que decide qual tela renderizar baseado no estado de login e na tela atual
  const renderScreen = () => {
    if (!state.isLoggedIn) {
      return <LoginScreen />;
    }

    // Roteamento condicional baseado na variável de estado 'currentScreen'
    switch (state.currentScreen) {
      case 'ReceiveTicket':
        return <ReceiveTicketScreen />;
      case 'ValidateTicket':
        return <ValidateTicketScreen />;
      case 'Admin':
        return <AdminScreen />;
      default:
        // Tela inicial padrão após o login
        return state.user.role === 'student' ? <ReceiveTicketScreen /> : <AdminScreen />;
    }
  };

  const isAdmOrAttendant = state.user?.role === 'admin';

  return (
    <div className="w-full h-screen mx-auto my-0 bg-gray-100 flex justify-center items-center font-sans">
      <div className="w-full max-w-md h-full shadow-2xl bg-white relative overflow-hidden flex flex-col">
        {/* Renderiza a tela atual */}
        <div className="flex-1 overflow-y-auto">
            {renderScreen()}
        </div>

        {/* Botões de Navegação (Apenas para ADM/Atendente) */}
        {isAdmOrAttendant && (
          <div className="flex-shrink-0 flex justify-around bg-white border-t border-gray-200 p-2 shadow-inner">
            <button 
              onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'Admin' })}
              className={`p-2 text-sm font-medium transition-colors ${state.currentScreen === 'Admin' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-500'}`}
            >
              ADM
            </button>
            <button 
              onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'ValidateTicket' })}
              className={`p-2 text-sm font-medium transition-colors ${state.currentScreen === 'ValidateTicket' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
            >
              Validar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Componente principal que inicializa o Provedor de Contexto.
 */
const App = () => (
  <TicketProvider>
    <AppRouter />
  </TicketProvider>
);

export default App;
