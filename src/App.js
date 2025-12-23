import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminForm from './components/AdminForm';
import VerificationPage from './components/VerificationPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<VerificationPage />} />
        <Route path="/:studentId" element={<VerificationPage />} />
        <Route path="/admin" element={<AdminForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;