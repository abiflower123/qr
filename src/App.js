import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminForm from './components/AdminForm';
import VerificationPage from './components/VerificationPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home page - verification with manual ID entry */}
        <Route path="/" element={<VerificationPage />} />
        
        {/* QR code scan route - automatically loads student data */}
        <Route path="/:studentId" element={<VerificationPage />} />
        
        {/* Admin registration form */}
        <Route path="/admin" element={<AdminForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;