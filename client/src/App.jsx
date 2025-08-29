import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Network from './pages/Network';
import ServiceablePincode from './pages/ServiceablePincode';
import Contact from './pages/Contact';
import Tracking from './pages/Tracking';
import ClientLoginPage from './pages/ClientLogin';
import EmployeeLoginPage from './pages/EmployeeLogin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <Layout>
            <Home />
          </Layout>
        } />
        <Route path="/network" element={<Network />} />
        <Route path="/serviceable-pincode" element={<ServiceablePincode />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/client-login" element={<ClientLoginPage />} />
        <Route path="/employee-login" element={<EmployeeLoginPage />} />
      </Routes>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1e293b',
            color: '#fff',
            border: '1px solid #334155'
          }
        }}
      />
    </Router>
  );
}

export default App;
