import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Profile } from './pages/Profile';
import { Programs } from './pages/Programs';
import { Tracking } from './pages/Tracking';
import { Nutrition } from './pages/Nutrition';
import { Social } from './pages/Social';
import { Analytics } from './pages/Analytics';
import { AppProvider } from './context/AppProvider';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Profile />} />
            <Route path="programs" element={<Programs />} />
            <Route path="tracking" element={<Tracking />} />
            <Route path="nutrition" element={<Nutrition />} />
            <Route path="social" element={<Social />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;