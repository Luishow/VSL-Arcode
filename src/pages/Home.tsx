import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/');
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#060C28] to-[#0a1235] text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Redirecionando...</h1>
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-[#00F961] border-r-2 mx-auto"></div>
      </div>
    </div>
  );
}

export default Home; 