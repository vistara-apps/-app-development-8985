import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import UserOnboarding from './components/UserOnboarding';
import WeldingAnalysis from './components/WeldingAnalysis';
import ElectricalDiagnostics from './components/ElectricalDiagnostics';
import ARGuidedTraining from './components/ARGuidedTraining';
import PersonalizedCoaching from './components/PersonalizedCoaching';
import SubscriptionPlans from './components/SubscriptionPlans';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  const [user, setUser] = useState(null);
  const [hasSubscription, setHasSubscription] = useState(false);

  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar user={user} />
          <main>
            <Routes>
              <Route 
                path="/" 
                element={
                  user ? (
                    <Dashboard user={user} hasSubscription={hasSubscription} />
                  ) : (
                    <UserOnboarding setUser={setUser} />
                  )
                } 
              />
              <Route 
                path="/welding-analysis" 
                element={<WeldingAnalysis user={user} hasSubscription={hasSubscription} />} 
              />
              <Route 
                path="/electrical-diagnostics" 
                element={<ElectricalDiagnostics user={user} hasSubscription={hasSubscription} />} 
              />
              <Route 
                path="/ar-training" 
                element={<ARGuidedTraining user={user} hasSubscription={hasSubscription} />} 
              />
              <Route 
                path="/coaching" 
                element={<PersonalizedCoaching user={user} hasSubscription={hasSubscription} />} 
              />
              <Route 
                path="/subscribe" 
                element={<SubscriptionPlans setHasSubscription={setHasSubscription} />} 
              />
            </Routes>
          </main>
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
