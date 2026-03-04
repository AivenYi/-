import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import Navigation from './sections/Navigation';
import Footer from './sections/Footer';
import Home from './pages/Home';
import MembershipPage from './pages/MembershipPage';
import TasksPage from './pages/TasksPage';
import RewardsPage from './pages/RewardsPage';
import GameplayPage from './pages/GameplayPage';
import CreatePage from './pages/CreatePage';
import CustomCursor from './components/CustomCursor';
import { UserProvider } from './context/UserContext';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/membership" element={<MembershipPage />} />
      <Route path="/tasks" element={<TasksPage />} />
      <Route path="/rewards" element={<RewardsPage />} />
      <Route path="/gameplay" element={<GameplayPage />} />
      <Route path="/create" element={<CreatePage />} />
    </Routes>
  );
};

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-cream overflow-x-hidden cursor-none">
          <CustomCursor />
          <Navigation />
          <main>
            <AppRoutes />
          </main>
          <Footer />
          <Toaster position="top-center" richColors closeButton />
        </div>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
