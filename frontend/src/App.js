import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { LoadingProvider } from './context/LoadingContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import LearningPaths from './pages/LearningPaths';
import LearningPathDetail from './pages/LearningPaths/LearningPathDetail';
import CreateLearningPath from './pages/LearningPaths/CreateLearningPath';
import MyLearningPaths from './pages/LearningPaths/MyLearningPaths';
import Resources from './pages/Resources';
import CreateResource from './pages/Resources/CreateResource';
import Profile from './pages/Profile';
import Leaderboard from './pages/Gamification/Leaderboard';
import Challenges from './pages/Gamification/Challenges';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminRoute from './components/auth/AdminRoute';
import './styles/App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NotificationProvider>
        <AuthProvider>
          <LoadingProvider>
            <Router>
              <div className="App">
                <Layout>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    
                    {/* Protected Routes */}
                    <Route path="/dashboard" element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/learning-paths" element={
                      <ProtectedRoute>
                        <LearningPaths />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/learning-paths/create" element={
                      <ProtectedRoute>
                        <CreateLearningPath />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/learning-paths/my-paths" element={
                      <ProtectedRoute>
                        <MyLearningPaths />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/learning-paths/:id" element={
                      <ProtectedRoute>
                        <LearningPathDetail />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/resources" element={
                      <ProtectedRoute>
                        <Resources />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/resources/create" element={
                      <ProtectedRoute>
                        <CreateResource />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/profile" element={
                      <ProtectedRoute>
                        <Profile />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/leaderboard" element={
                      <ProtectedRoute>
                        <Leaderboard />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/challenges" element={
                      <ProtectedRoute>
                        <Challenges />
                      </ProtectedRoute>
                    } />
                    
                    {/* Admin Routes */}
                    <Route path="/admin" element={
                      <AdminRoute>
                        <Admin />
                      </AdminRoute>
                    } />
                    
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Layout>
                <Toaster 
                  position="top-right"
                  toastOptions={{
                    duration: 4000,
                    style: {
                      background: '#363636',
                      color: '#fff',
                    },
                    success: {
                      duration: 3000,
                      iconTheme: {
                        primary: '#4ade80',
                        secondary: '#fff',
                      },
                    },
                    error: {
                      duration: 5000,
                      iconTheme: {
                        primary: '#ef4444',
                        secondary: '#fff',
                      },
                    },
                  }}
                />
              </div>
            </Router>
          </LoadingProvider>
        </AuthProvider>
      </NotificationProvider>
    </QueryClientProvider>
  );
}

export default App;