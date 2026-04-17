import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

import Login from './pages/Login';
import Register from './pages/Register';
import Unauthorized from './pages/Unauthorized';

import StateHeadDashboard from './pages/StateHead/Dashboard';
import ProjectDetails from './pages/StateHead/ProjectDetails';

import DistrictHeadDashboard from './pages/DistrictHead/Dashboard';
import Tasks from './pages/DistrictHead/Tasks';

import SalesDashboard from './pages/Sales/Dashboard';
import CreateProject from './pages/Sales/CreateProject';

import UserDashboard from './pages/User/Dashboard';
import TaskUpdate from './pages/User/TaskUpdate';

const roleDashboard = {
  state_head: '/state-head/dashboard',
  district_head: '/district-head/dashboard',
  sales: '/sales/dashboard',
  user: '/user/dashboard',
};

function RootRedirect() {
  const { user } = useAuth();
  if (user) {
    return <Navigate to={roleDashboard[user.role] || '/login'} replace />;
  }
  return <Navigate to="/login" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* State Head Routes */}
      <Route
        path="/state-head/dashboard"
        element={
          <ProtectedRoute roles={['state_head']}>
            <Layout><StateHeadDashboard /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/state-head/projects/:id"
        element={
          <ProtectedRoute roles={['state_head']}>
            <Layout><ProjectDetails /></Layout>
          </ProtectedRoute>
        }
      />

      {/* District Head Routes */}
      <Route
        path="/district-head/dashboard"
        element={
          <ProtectedRoute roles={['district_head']}>
            <Layout><DistrictHeadDashboard /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/district-head/tasks"
        element={
          <ProtectedRoute roles={['district_head']}>
            <Layout><Tasks /></Layout>
          </ProtectedRoute>
        }
      />

      {/* Sales Routes */}
      <Route
        path="/sales/dashboard"
        element={
          <ProtectedRoute roles={['sales']}>
            <Layout><SalesDashboard /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/sales/create-project"
        element={
          <ProtectedRoute roles={['sales']}>
            <Layout><CreateProject /></Layout>
          </ProtectedRoute>
        }
      />

      {/* User Routes */}
      <Route
        path="/user/dashboard"
        element={
          <ProtectedRoute roles={['user']}>
            <Layout><UserDashboard /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/user/tasks/:id"
        element={
          <ProtectedRoute roles={['user']}>
            <Layout><TaskUpdate /></Layout>
          </ProtectedRoute>
        }
      />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
