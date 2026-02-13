import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { PageHeader } from '../../components/SharedComponents';
import AssignedOrderCard from '../components/AssignedOrderCard';
import { mockOrders } from '../data/mockData';

const AssignedOrders = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const assignedOrders = mockOrders.filter(o => {
    const isAssigned = o.currentStage !== 'New Order' && o.status === 'Active' && !o.isEscalated;
    const matchesSearch = o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    return isAssigned && matchesSearch;
  });

  return (
    <div className="page-container">
      <PageHeader
        title="Assigned Orders"
        subtitle="Track and manage ongoing customer orders through fulfillment stages"
        actions={
          <div className="search-input" style={{ minWidth: '300px' }}>
            <Search size={18} />
            <input
              placeholder="Search by Order ID or Customer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        }
      />

      <div className="flex flex-col gap-6">
        {assignedOrders.length > 0 ? (
          assignedOrders.map(order => (
            <AssignedOrderCard key={order.id} order={order} />
          ))
        ) : (
          <div className="card" style={{ padding: '60px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>📋</div>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>No Assigned Orders Found</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Try adjusting your search query or check the New Orders section.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssignedOrders;

