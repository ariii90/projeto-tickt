import React, { useState } from 'react';
// CORREÇÃO: Adicionando a extensão .jsx
import { useTickets, COLORS } from '../context/TicketContext.jsx'; 
// CORREÇÃO: Adicionando a extensão .jsx
import { ScreenHeader, View, Text, TextInput, TouchableOpacity } from '../components/UI.jsx';

const ValidateTicketScreen = () => {
  const { state, dispatch } = useTickets();
  const [inputReg, setInputReg] = useState('');
  const [verificationResult, setVerificationResult] = useState(null); // { student, ticketStatus }
  const [error, setError] = useState('');

  const student = verificationResult?.student;
  const ticketStatus = verificationResult?.ticketStatus;
  const ticketIsAvailable = ticketStatus === 'DISPONÍVEL';

  const handleVerify = () => {
    setError('');
    setVerificationResult(null);

    const targetStudent = state.students.find(s => s.role === 'student' && s.registration === inputReg);
    if (!targetStudent) {
      setError('Aluno não encontrado.');
      return;
    }

    const ticket = state.dailyTickets[targetStudent.id];
    const status = ticket ? ticket.status : 'NÃO RECEBIDO';

    setVerificationResult({ student: targetStudent, ticketStatus: status });
  };

  const handleUseTicket = () => {
    if (!ticketIsAvailable) {
      alert('Não é possível usar: O ticket está USADO ou NÃO RECEBIDO.');
      return;
    }
    
    dispatch({ type: 'VALIDATE_TICKET', payload: { studentId: student.id } });
    
    // Atualiza o estado da tela após o uso
    setVerificationResult(prev => ({ ...prev, ticketStatus: 'USADO' }));
    alert(`Ticket de ${student.name} marcado como USADO.`);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <ScreenHeader 
        title="Validação de Ticket" 
        colorClass={COLORS.validate} 
        onLogout={() => dispatch({ type: 'LOGOUT' })} 
      />
      <View className="flex flex-col flex-1 items-center">
        <div className="w-full max-w-sm p-6 bg-white rounded-xl">
          <Text className="text-xl font-semibold mb-4 text-center block">Verificar Ticket do Aluno</Text>
          
          <TextInput
            placeholder="Matrícula do Aluno (Ex: 1001)"
            value={inputReg}
            onChangeText={setInputReg}
            keyboardType="numeric"
          />
          
          <div className="p-4 mb-4 border border-gray-300 rounded-lg bg-gray-50">
            {verificationResult ? (
              <>
                <Text className="text-md font-medium block">Aluno: <span className="font-bold">{student.name}</span></Text>
                <Text className="text-md font-medium block">Matrícula: <span className="font-bold">{student.registration}</span></Text>
                <Text className="text-md mt-2 font-medium block">Status do Ticket:</Text>
                <Text className={`text-2xl font-extrabold block ${
                  ticketIsAvailable ? 'text-green-600' : (ticketStatus === 'USADO' ? 'text-red-500' : 'text-gray-500')
                }`}>
                  {ticketStatus}
                </Text>
                
                {ticketIsAvailable && (
                  <Text className="text-xs text-green-700 mt-1 block">Clique em USAR/VALIDAR TICKET para confirmar o uso.</Text>
                )}
              </>
            ) : (
              <Text className="text-gray-500 block">Use a Matrícula para verificar o status.</Text>
            )}
          </div>
          
          {error && <Text className="text-red-500 mb-4 text-center block">{error}</Text>}

          <TouchableOpacity 
            onPress={verificationResult && ticketIsAvailable ? handleUseTicket : handleVerify} 
            className={`${verificationResult && ticketIsAvailable ? 'bg-green-500' : COLORS.verifyButton}`}
          >
            {verificationResult && ticketIsAvailable ? 'USAR/VALIDAR TICKET' : 'Verificar'}
          </TouchableOpacity>
        </div>
      </View>
    </div>
  );
};

export default ValidateTicketScreen;
