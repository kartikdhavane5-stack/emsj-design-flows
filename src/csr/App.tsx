import { Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Dashboard from './pages/Dashboard';
import AssignedOrders from './pages/AssignedOrders';
import Escalations from './pages/Escalations';
import Shipment from './pages/Shipment';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="assigned" element={<AssignedOrders />} />
        <Route path="escalation" element={<Escalations />} />
        <Route path="shipment" element={<Shipment />} />
      </Route>
    </Routes>
  );
}

export default App;
