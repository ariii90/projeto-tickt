import React, { useState, useMemo } from 'react';
// CORREÇÃO: Adicionando a extensão .jsx
import { useTickets, COLORS } from '../context/TicketContext.jsx'; 
// CORREÇÃO: Adicionando a extensão .jsx
import { ScreenHeader, View, Text, TextInput, TouchableOpacity } from '../components/UI.jsx';

const AdminScreen = () => {
  const { state, dispatch } = useTickets();
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentReg, setNewStudentReg] = useState('');
  const [addStudentError, setAddStudentError] = useState('');
  const [tab, setTab] = useState('status'); // 'status' ou 'cadastro'

  const handleAddStudent = () => {
    setAddStudentError('');
    if (!newStudentName || !newStudentReg) {
      setAddStudentError('Preencha nome e matrícula.');
      return;
    }
    if (state.students.some(s => s.registration === newStudentReg)) {
      setAddStudentError('Matrícula já existe.');
      return;
    }

    const newStudent = { 
      id: newStudentReg, // Usamos a matrícula como ID
      name: newStudentName, 
      registration: newStudentReg, 
      role: 'student' 
    };
    dispatch({ type: 'ADD_STUDENT', payload: { newStudent } });
    setNewStudentName('');
    setNewStudentReg('');
    alert(`Aluno ${newStudentName} cadastrado com sucesso!`);
  };

  const handleResetTickets = () => {
    // Usamos window.confirm como fallback, mas em um app real seria um modal customizado.
    if (window.confirm('Tem certeza que deseja RESETAR os tickets de TODOS os alunos para o novo dia?')) {
      dispatch({ type: 'RESET_TICKETS' });
      alert('Tickets diários resetados com sucesso!');
    }
  };

  const studentsWithTickets = useMemo(() => {
    const students = state.students.filter(s => s.role === 'student');
    return students.map(student => ({
      ...student,
      ticketStatus: state.dailyTickets[student.id]?.status || 'NÃO RECEBIDO',
      receivedTime: state.dailyTickets[student.id]?.receivedTime,
    }));
  }, [state.students, state.dailyTickets]);

  const studentsWhoReceived = studentsWithTickets.filter(s => s.ticketStatus !== 'NÃO RECEBIDO');

  const renderStatusTab = () => (
    <>
      <Text className="text-xl font-semibold mb-4 block">Status Diário de Tickets - {state.currentDate}</Text>
      
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="p-3 bg-blue-100 rounded-lg text-center">
            <Text className="text-sm font-medium block text-blue-800">Total de Alunos</Text>
            <Text className="text-3xl font-bold block text-blue-600">{studentsWithTickets.length}</Text>
        </div>
        <div className="p-3 bg-teal-100 rounded-lg text-center">
            <Text className="text-sm font-medium block text-teal-800">Tickets Recebidos</Text>
            <Text className="text-3xl font-bold block text-teal-600">{studentsWhoReceived.length}</Text>
        </div>
      </div>
      
      <div className="p-4 border border-gray-200 rounded-lg max-h-64 overflow-y-auto mb-4">
        <Text className="font-bold text-lg mb-2 block">Lista de Alunos ({studentsWhoReceived.length} receberam)</Text>
        {studentsWithTickets.length > 0 ? (
          studentsWithTickets
            .sort((a, b) => a.name.localeCompare(b.name))
            .map(student => (
            <div key={student.id} className={`p-2 mb-1 rounded-md ${student.ticketStatus === 'USADO' ? 'bg-red-50' : student.ticketStatus === 'DISPONÍVEL' ? 'bg-green-50' : 'bg-gray-50'}`}>
              <Text className="font-medium text-sm block">{student.name} ({student.registration})</Text>
              <Text className={`text-xs font-bold ${student.ticketStatus === 'USADO' ? 'text-red-600' : student.ticketStatus === 'DISPONÍVEL' ? 'text-green-600' : 'text-gray-500'}`}>
                - Ticket: {student.ticketStatus} {student.receivedTime ? `(às ${student.receivedTime})` : ''}
              </Text>
            </div>
          ))
        ) : (
          <Text className="text-gray-500">Nenhum aluno cadastrado (além do ADM).</Text>
        )}
      </div>

      <TouchableOpacity onPress={handleResetTickets} className={COLORS.resetButton}>
        Resetar Tickets Diários
      </TouchableOpacity>
    </>
  );

  const renderCadastroTab = () => (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <Text className="text-xl font-semibold mb-4 block">Cadastrar Novo Aluno</Text>
      
      <TextInput
        placeholder="Nome do Aluno"
        value={newStudentName}
        onChangeText={setNewStudentName}
      />
      <TextInput
        placeholder="Matrícula/ID Único"
        value={newStudentReg}
        onChangeText={setNewStudentReg}
        keyboardType="numeric"
      />
      
      {addStudentError && <Text className="text-red-500 mb-4 block">{addStudentError}</Text>}

      <TouchableOpacity onPress={handleAddStudent} className={COLORS.admin}>
        Cadastrar Aluno
      </TouchableOpacity>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <ScreenHeader 
        title="Tela ADM" 
        colorClass={COLORS.admin} 
        onLogout={() => dispatch({ type: 'LOGOUT' })} 
      />
      <View className="flex-1">
        
        {/* Navegação entre abas */}
        <div className="flex justify-around mb-4 border-b border-gray-200">
          <button 
            onClick={() => setTab('status')}
            className={`p-3 font-semibold ${tab === 'status' ? 'border-b-4 border-orange-500 text-orange-600' : 'text-gray-500'}`}
          >
            Status
          </button>
          <button 
            onClick={() => setTab('cadastro')}
            className={`p-3 font-semibold ${tab === 'cadastro' ? 'border-b-4 border-orange-500 text-orange-600' : 'text-gray-500'}`}
          >
            Cadastro
          </button>
        </div>

        <div className="w-full max-w-sm mx-auto">
          {tab === 'status' && renderStatusTab()}
          {tab === 'cadastro' && renderCadastroTab()}
        </div>

      </View>
    </div>
  );
};

export default AdminScreen;
