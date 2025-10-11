import React from 'react';
import { Route, Routes } from 'react-router-dom';
import MainPage from './components/MainPage';
import Login from './components/Logix';
import PrivateRoute from './components/PrivateRoute';

const App: React.FC = () => (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/upload"
        element={
          <PrivateRoute>
            <MainPage />
          </PrivateRoute>
        }
      />
    </Routes>
);

export default App;
