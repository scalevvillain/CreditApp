import React, { useState } from 'react';
import HomePage from './pages/HomePage';
import CreditFormPage from './pages/CreditFormPage';

type Page = 'home' | 'credits';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  return (
    <>
      {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} />}
      {currentPage === 'credits' && <CreditFormPage onNavigate={setCurrentPage} />}
    </>
  );
};

export default App;
