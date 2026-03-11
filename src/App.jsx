import React, { useState, useEffect } from 'react';
import { Download, Plus, GraduationCap, Loader2, Search } from 'lucide-react';
import StudentTable from './components/StudentTable';
import StudentModal from './components/StudentModal';
import ConfirmModal from './components/ConfirmModal';
import { exportToExcel } from './utils/exportToExcel';

// Generate some initial dummy data
const initialData = [
  { id: 1, name: 'Alice Smith', email: 'alice@example.com', age: 20 },
  { id: 2, name: 'Bob Johnson', email: 'bob@example.com', age: 22 },
  { id: 3, name: 'Charlie Davis', email: 'charlie@example.com', age: 21 },
];

export default function App() {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal states
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);

  useEffect(() => {
    // Simulate initial data loading from an API
    const loadData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStudents(initialData);
      setIsLoading(false);
    };
    loadData();
  }, []);

  const handleAddStudent = () => {
    setSelectedStudent(null);
    setIsStudentModalOpen(true);
  };

  const handleEditStudent = (student) => {
    setSelectedStudent(student);
    setIsStudentModalOpen(true);
  };

  const handleDeleteRequest = (student) => {
    setStudentToDelete(student);
    setIsConfirmModalOpen(true);
  };

  const handleSaveStudent = async (studentData) => {
    setIsLoading(true);
    setIsStudentModalOpen(false);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (studentData.id) {
      // Edit existing
      setStudents(students.map(s => s.id === studentData.id ? studentData : s));
    } else {
      // Add new
      const newStudent = {
        ...studentData,
        id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1
      };
      setStudents([...students, newStudent]);
    }
    setIsLoading(false);
  };

  const handleConfirmDelete = async () => {
    if (studentToDelete) {
      setIsLoading(true);
      setIsConfirmModalOpen(false);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setStudents(students.filter(s => s.id !== studentToDelete.id));
      setStudentToDelete(null);
      setIsLoading(false);
    }
  };

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.age.toString().includes(searchTerm)
  );

  const handleExportExcel = () => {
    exportToExcel(filteredStudents, 'Students_List.xlsx');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-200">
              <GraduationCap className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Students Management</h1>
              <p className="text-sm text-slate-500 mt-1">Manage all your student records in one place.</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} className="text-slate-400" />
              </div>
              <input 
                type="text" 
                placeholder="Search students..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all text-sm"
              />
            </div>
            
            <button
              onClick={handleExportExcel}
              disabled={filteredStudents.length === 0 || isLoading}
              className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 hover:text-slate-900 transition-all focus:ring-4 focus:ring-slate-100 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm w-full sm:w-auto cursor-pointer"
            >
              <Download size={18} />
              <span className="font-medium">Export</span>
            </button>
            <button
              onClick={handleAddStudent}
              disabled={isLoading}
              className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all focus:ring-4 focus:ring-indigo-200 shadow-sm disabled:opacity-75 disabled:cursor-not-allowed w-full sm:w-auto cursor-pointer"
            >
              <Plus size={18} />
              <span className="font-medium">Add Student</span>
            </button>
          </div>
        </div>

        {/* Content Section */}
        <div className="relative">
          {isLoading && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-10 flex items-center justify-center rounded-xl border border-transparent">
              <div className="bg-white p-4 rounded-2xl shadow-xl flex items-center space-x-3">
                <Loader2 className="animate-spin text-indigo-600" size={24} />
                <span className="font-medium text-slate-700">Processing...</span>
              </div>
            </div>
          )}
          
          <StudentTable 
            students={filteredStudents} 
            onEdit={handleEditStudent} 
            onDelete={handleDeleteRequest} 
          />
        </div>

      </div>

      {/* Modals */}
      <StudentModal 
        isOpen={isStudentModalOpen}
        onClose={() => setIsStudentModalOpen(false)}
        onSave={handleSaveStudent}
        student={selectedStudent}
      />
      
      <ConfirmModal 
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Student"
        message={`Are you sure you want to delete ${studentToDelete?.name}? This action cannot be undone.`}
      />
    </div>
  );
}
