import React, { useState } from 'react';
// CORREÇÃO: Adicionando a extensão .jsx
import { useTickets, COLORS } from '../context/TicketContext.jsx'; 
// CORREÇÃO: Adicionando a extensão .js
import { useIntervalLogic, useLocationMock } from '../hooks/useLogic.js'; 
// CORREÇÃO: Adicionando a extensão .jsx
import { ScreenHeader, View, Text, TouchableOpacity } from '../components/UI.jsx';

const ReceiveTicketScreen = () => {
  const { state, dispatch } = useTickets();
  const { isReceiveWindowActive, isIntervalActive, timeToStart, timeToEnd, intervalStartHour, intervalStartMinute } = useIntervalLogic();
  const { isInsideRegion, checkLocation } = useLocationMock();
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  
  const studentId = state.user.id;
  const ticketInfo = state.dailyTickets[studentId];
  const hasReceivedToday = !!ticketInfo;

  const handleReceiveTicket = async () => {
    if (hasReceivedToday) return;

    setIsLoadingLocation(true);
    const inside = await checkLocation(); // Simula a verificação de localização

    if (!inside) {
      alert('Você não está dentro da região permitida para pegar o ticket.');
      setIsLoadingLocation(false);
      return;
    }
    
    // Se a janela estiver ativa, a localização for OK e ele não pegou o ticket
    if (isReceiveWindowActive) {
      const receivedTime = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      dispatch({ type: 'RECEIVE_TICKET', payload: { studentId, receivedTime } });
      alert('Ticket recebido com sucesso!');
    }
    setIsLoadingLocation(false);
  };
  
  // Mensagem sobre o intervalo
  let intervalMessage = `O Intervalo começa às ${intervalStartHour}:${String(intervalStartMinute).padStart(2, '0')}.`;
  if (isIntervalActive) {
    intervalMessage = `O Intervalo está ATIVO. Termina em ${timeToEnd}.`;
  } else if (isReceiveWindowActive) {
    intervalMessage = `Janela de Recebimento ATIVA! Restam ${timeToStart.substring(3)} para o intervalo.`;
  } else if (timeToStart > 0) {
    intervalMessage = `Intervalo começa em ${timeToStart}.`;
  }

  return (
    <div className="flex flex-col h-full bg-white">
      <ScreenHeader 
        title="Receber Ticket" 
        colorClass={COLORS.receive} 
        onLogout={() => dispatch({ type: 'LOGOUT' })} 
      />
      <View className="flex flex-1 justify-between items-center text-center">
        <div className="w-full max-w-sm">
            <Text className="text-2xl font-bold mb-4 block">Olá, {state.user.name.split(' ')[0]}</Text>
            
            <div className="mb-8 p-4 border border-teal-300 rounded-lg bg-teal-50 shadow-md">
                <Text className="text-lg font-semibold block text-teal-800">Status do Intervalo</Text>
                <Text className={`text-xl font-bold block ${isIntervalActive ? 'text-green-600' : 'text-teal-600'}`}>{intervalMessage}</Text>
            </div>


            <div className="mb-6">
                <Text className="text-xl font-semibold mb-2 block">Localização</Text>
                <Text className={`text-xl font-bold p-3 rounded-lg ${isInsideRegion ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {isInsideRegion ? '✅ Dentro da região permitida' : '❌ Fora da região permitida'}
                </Text>
            </div>
          
            <TouchableOpacity 
              onPress={handleReceiveTicket} 
              className={`${COLORS.yellowButton} mb-8 ${isLoadingLocation || !isReceiveWindowActive || hasReceivedToday || !isInsideRegion ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={!isReceiveWindowActive || hasReceivedToday || !isInsideRegion || isLoadingLocation}
            >
              {isLoadingLocation ? 'Verificando Localização...' : hasReceivedToday ? 'Ticket já Recebido Hoje' : 'Receber Ticket'}
            </TouchableOpacity>

            <div className="mt-8 p-4 border-t border-gray-200">
                <Text className="text-xl font-semibold mb-2 block">Status do Ticket Diário</Text>
                <Text className={`text-3xl font-extrabold ${hasReceivedToday ? (ticketInfo.status === 'USADO' ? 'text-red-500' : 'text-green-600') : 'text-gray-400'}`}>
                    {hasReceivedToday ? `Ticket ${ticketInfo.status}` : 'Nenhum Ticket Recebido'}
                </Text>
                {hasReceivedToday && (
                  <Text className="text-md mt-2 block text-gray-500">
                    Recebido às: {ticketInfo.receivedTime}
                  </Text>
                )}
            </div>

        </div>
      </View>
    </div>
  );
};

export default ReceiveTicketScreen;

