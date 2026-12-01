import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import About from './pages/About.jsx';
import CarDetails from './pages/CarDetails.jsx';
import CarEditor from './pages/CarEditor.jsx';
import Cars from './pages/Cars.jsx';
import Dashboard from './pages/Dashboard.jsx';

function NotFound() {
  return <main className="container page-container empty-state"><h1>Page not found</h1><p>The page you requested does not exist.</p><a className="button" href="/">Go to dashboard</a></main>;
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/cars/new" element={<CarEditor />} />
        <Route path="/cars/:id/edit" element={<CarEditor editing />} />
        <Route path="/cars/:id" element={<CarDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="site-footer"><div className="container"><span>CAR<span className="accent">COLLECTION</span></span><span>Built for the love of the drive.</span></div></footer>
    </>
  );
}
