import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TimerProvider } from './contexts/TimerContext';
import { GroupProvider } from './contexts/GroupContext';
import { UserProvider } from './contexts/UserContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import StatsPage from './pages/StatsPage';
import SettingsPage from './pages/SettingsPage';
import AboutPage from './pages/AboutPage';
import './App.css';

function App() {
  return (
    <UserProvider>
      <TimerProvider>
        <GroupProvider>
          <Router>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/stats" element={<StatsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/about" element={<AboutPage />} />
              </Routes>
            </Layout>
          </Router>
        </GroupProvider>
      </TimerProvider>
    </UserProvider>
  );
}

export default App;