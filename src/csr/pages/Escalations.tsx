import React from 'react';
import { mockOrders } from '../data/mockData';
import { AlertTriangle, Clock, RotateCcw, CheckCircle } from 'lucide-react';
import { PageHeader } from '../../components/SharedComponents';

const Escalations = () => {
  const escalatedOrders = mockOrders.filter(o => o.isEscalated);

  return (
    <div className="page-container">
      <PageHeader
        title="Active Escalations"
        subtitle="Manage high-priority critical issues requiring immediate resolution"
      />

      <div className="grid grid-cols-1 gap-6">
        {escalatedOrders.map(order => (
          <div key={order.id} className="card" style={{ borderLeft: '4px solid #EF4444' }}>
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{order.customerName}</h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>({order.id})</span>
                <span className="badge badge-rush"><span className="badge-dot" />High Priority</span>
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#EF4444', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Clock size={16} /> SLA: 2h 15m remaining
              </div>
            </div>

            <div className="card-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', fontWeight: 700, marginBottom: '4px' }}>Escalation Reason</label>
                  <p style={{ color: '#EF4444', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <AlertTriangle size={16} />
                    {order.escalationReason || 'Unknown Issue'}
                  </p>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', fontWeight: 700, marginBottom: '4px' }}>Current Stage</label>
                  <p style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{order.currentStage}</p>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Responsible Unit: <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>QC Department</span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button className="btn btn-secondary btn-sm">
                    <RotateCcw size={16} /> Refund / Credit
                  </button>
                  <button className="btn btn-primary btn-sm" style={{ background: '#EF4444', borderColor: '#EF4444' }}>
                    <CheckCircle size={16} /> Resolve Issue
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {escalatedOrders.length === 0 && (
          <div className="card" style={{ padding: '60px 20px', textAlign: 'center', borderStyle: 'dashed' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🎉</div>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Zero Escalations</h3>
            <p style={{ color: 'var(--text-secondary)' }}>No active escalations. Everything is running smoothly!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Escalations;

