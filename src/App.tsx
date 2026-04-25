import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const VoterLifecycle = React.lazy(() => import('./components/VoterLifecycle'));
const VoterAssistant = React.lazy(() => import('./components/VoterAssistant'));

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <header className="bg-blue-700 text-white p-4 shadow">
          <h1 className="text-xl font-bold text-center">VoterSahayak Platform</h1>
        </header>
        <div className="flex-1 p-4">
          <Suspense fallback={<div className="flex items-center justify-center h-full" aria-live="polite">Loading Interface...</div>}>
            <Routes>
              <Route path="/" element={
                <div className="space-y-8">
                  <VoterAssistant />
                  <hr className="border-gray-300" />
                  <VoterLifecycle />
                </div>
              } />
            </Routes>
          </Suspense>
        </div>
      </div>
    </Router>
  );
}

export default App;
