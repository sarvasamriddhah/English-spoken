import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from '@store/index';

// Pages
import Login from '@pages/auth/Login';
import Register from '@pages/auth/Register';
import Dashboard from '@pages/dashboard/Dashboard';
import CallInterface from '@pages/calling/CallInterface';
import VoiceClubs from '@pages/voiceClubs/VoiceClubs';
import Profile from '@pages/profile/Profile';
import AnalyticsPage from '@pages/analytics/AnalyticsPage';
import AIPractice from '@pages/aiPractice/AIPractice';

// Components
import PrivateRoute from '@components/PrivateRoute';
import Layout from '@components/Layout';

const App: React.FC = () => {
  useEffect(() => {
    // Initialize WebSocket connection
    // Initialize analytics
  }, []);

  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/*"
            element={
              <PrivateRoute>
                <Layout>
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/call" element={<CallInterface />} />
                    <Route path="/voice-clubs" element={<VoiceClubs />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/analytics" element={<AnalyticsPage />} />
                    <Route path="/ai-practice" element={<AIPractice />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Layout>
              </PrivateRoute>
            }
          />
        </Routes>
      </Router>
    </Provider>
  );
};

export default App;
