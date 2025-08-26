import React from 'react';
import ActionButtons from './components/ActionButtons'

function LandingPage() {
//   const handleClick = async (apiUrl) => {
//     try {
//       const response = await fetch(apiUrl);
//       if (!response.ok) throw new Error('Action failed');
//       alert('Action completed successfully');
//     } catch (error) {
//       console.error('Error performing action', error);
//       alert(error.message);
//     }
//   };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-100 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8 space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-amber-800 mb-2">Sunshine Hotel - Staff Portal</h1>
        </div>

        <ActionButtons />
      </div>
    </div>
  );
}

export default LandingPage;