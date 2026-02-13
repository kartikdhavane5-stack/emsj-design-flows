import React, { useState } from 'react';
import { Search, ShoppingBag, UserCheck, CheckCircle, AlertOctagon } from 'lucide-react';
import { PageHeader, KPICard, FilterBar, DataTable } from '../../components/SharedComponents';
import AnalyticsCharts from '../components/AnalyticsCharts';
import { mockOrders } from '../data/mockData';
import { Order, StageStatus } from '../types/index';

const CSRDashboard = () => {
  const [filter, setFilter] = useState<'all' | 'new' | 'assigned' | 'delivered' | 'escalated'>('all');

  // Calculate counts for KPIs
  const counts = {
    new: mockOrders.filter(o => o.currentStage === 'New Order').length,
    assigned: mockOrders.filter(o => o.currentStage !== 'New Order' && o.status === 'Active').length,
    delivered: mockOrders.filter(o => o.status === 'Completed').length,
    escalated: mockOrders.filter(o => o.isEscalated).length
  };

  const columns = [
    { key: 'id', label: 'Order ID' },
    { key: 'customerName', label: 'Customer' },
    { key: 'type', label: 'Type' },
    { key: 'currentStage', label: 'Stage' },
    {
      key: 'status',
      label: 'Status',
      render: (row: Order) => (
        <span className={`badge ${row.status === 'Completed' ? 'badge-dispatched' : row.status === 'Cancelled' ? 'badge-failed' : 'badge-pending'}`}>
          {row.status}
        </span>
      )
    },
    { key: 'createdAt', label: 'Created' },
    {
      key: 'actions',
      label: 'Actions',
      render: () => <button className="btn btn-ghost btn-sm">View Details</button>
    }
  ];

  return (
    <div className="page-container">
      <PageHeader
        title="CSR Dashboard"
        subtitle="Manage customer support, orders, and post-order operations"
        actions={
          <button className="btn btn-primary">
            <ShoppingBag size={18} />
            Create New Order
          </button>
        }
      />

      <div className="kpi-grid">
        <KPICard
          title="New Orders"
          value={counts.new.toString()}
          icon={ShoppingBag}
          color="blue"
          change="+4 vs yesterday"
          changeType="positive"
        />
        <KPICard
          title="Assigned Orders"
          value={counts.assigned.toString()}
          icon={UserCheck}
          color="purple"
          change="+12% this week"
          changeType="positive"
        />
        <KPICard
          title="Delivered Orders"
          value={counts.delivered.toString()}
          icon={CheckCircle}
          color="green"
          change="+8.5%"
          changeType="positive"
        />
        <KPICard
          title="Escalations"
          value={counts.escalated.toString()}
          icon={AlertOctagon}
          color="red"
          change="+2 urgent"
          changeType="negative"
        />
      </div>

      <div className="mb-8">
        <AnalyticsCharts />
      </div>

      <div className="card">
        <div className="card-header">
          <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>Recent Activity & Orders</h3>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => setFilter('all')} className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}>All</button>
            <button onClick={() => setFilter('new')} className={`btn btn-sm ${filter === 'new' ? 'btn-primary' : 'btn-secondary'}`}>New</button>
            <button onClick={() => setFilter('escalated')} className={`btn btn-sm ${filter === 'escalated' ? 'btn-primary' : 'btn-secondary'}`}>Escalations</button>
          </div>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <DataTable
            columns={columns}
            data={mockOrders.filter(o => {
              if (filter === 'all') return true;
              if (filter === 'new') return o.currentStage === 'New Order';
              if (filter === 'escalated') return o.isEscalated;
              return true;
            })}
            searchPlaceholder="Search by Customer or ID..."
            showFilters={false}
          />
        </div>
      </div>
    </div>
  );
};

export default CSRDashboard;
