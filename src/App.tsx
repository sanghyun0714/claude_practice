import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import HomeFeed from './screens/HomeFeed';
import VideoPlayer from './screens/VideoPlayer';
import DeepDiveMode from './screens/DeepDiveMode';
import BottomNav from './components/BottomNav';

function AppContent() {
  const location = useLocation();
  const isDeepDive = location.pathname === '/deepdive';

  return (
    <div className="min-h-screen max-w-md mx-auto relative bg-background-light dark:bg-background-dark shadow-2xl overflow-x-hidden">
      <AnimatePresence mode="wait">
        <Routes location={location}>
          <Route path="/" element={<HomeFeed />} />
          <Route path="/watch/:id" element={<VideoPlayer />} />
          <Route path="/deepdive" element={<DeepDiveMode />} />
          <Route path="*" element={<HomeFeed />} />
        </Routes>
      </AnimatePresence>
      
      {!isDeepDive && <BottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
