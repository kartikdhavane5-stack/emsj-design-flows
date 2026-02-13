import React, { useState } from 'react';
import { Truck, MapPin, CheckCircle, Package } from 'lucide-react';
import { PageHeader, Tabs, DataTable } from '../../components/SharedComponents';
import { mockOrders } from '../data/mockData';
import { Order } from '../types/index';

const Shipment = () => {
  const [activeTab, setActiveTab] = useState<'Ready' | 'In Transit' | 'Delivered' | 'Failed'>('Ready');

  const tabs = [
    { key: 'Ready', label: 'Ready to Dispatch', count: mockOrders.filter(o => o.currentStage === 'Warehouse' || o.currentStage === 'Packaging').length },
    { key: 'In Transit', label: 'In Transit', count: mockOrders.filter(o => o.currentStage === 'Dispatch').length },
    { key: 'Delivered', label: 'Delivered', count: mockOrders.filter(o => o.currentStage === 'Delivered').length },
    { key: 'Failed', label: 'Failed/Hold', count: mockOrders.filter(o => o.status === 'Hold').length },
  ];

  const getFilteredData = () => {
    switch (activeTab) {
      case 'Ready': return mockOrders.filter(o => o.currentStage === 'Warehouse' || o.currentStage === 'Packaging');
      case 'In Transit': return mockOrders.filter(o => o.currentStage === 'Dispatch');
      case 'Delivered': return mockOrders.filter(o => o.currentStage === 'Delivered');
      case 'Failed': return mockOrders.filter(o => o.status === 'Hold');
      default: return [];
    }
  };

  const columns = [
    { key: 'id', label: 'Order ID' },
    { key: 'customerName', label: 'Customer' },
    {
      key: 'deliveryMethod',
      label: 'Method',
      render: (row: Order) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {row.deliveryMethod === 'Driver' && <Truck size={16} style={{ color: '#3B82F6' }} />}
          {row.deliveryMethod === 'Store Pickup' && <MapPin size={16} style={{ color: '#8B5CF6' }} />}
          {row.deliveryMethod === 'Mail' && <Package size={16} style={{ color: '#10B981' }} />}
          <span>{row.deliveryMethod}</span>
        </div>
      )
    },
    {
      key: 'trackingId',
      label: 'Tracking ID',
      render: (row: Order) => <span style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>TRK-{row.id.split('-')[1]}992</span>
    },
    {
      key: 'status',
      label: 'Status',
      render: () => (
        <span className={`badge ${activeTab === 'Delivered' ? 'badge-delivered' : activeTab === 'Failed' ? 'badge-failed' : 'badge-dispatched'}`}>
          {activeTab}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: () => <button className="btn btn-ghost btn-sm" style={{ color: '#3B82F6' }}>Track Detail</button>
    }
  ];

  return (
    <div className="page-container">
      <PageHeader
        title="Shipment Management"
        subtitle="Monitor order dispatches, delivery statuses, and logistics performance"
      />

      <Tabs
        tabs={tabs}
        active={activeTab}
        onChange={(key: any) => setActiveTab(key)}
      />

      <div className="card" style={{ marginTop: 'var(--space-4)' }}>
        <div className="card-body" style={{ padding: 0 }}>
          <DataTable
            columns={columns}
            data={getFilteredData()}
            searchPlaceholder="Search Shipments..."
            showFilters={false}
          />
        </div>
      </div>
    </div>
  );
};

export default Shipment;
