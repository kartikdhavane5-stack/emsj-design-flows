import { useState, useEffect } from 'react';
import { Order, Stage } from '../types';
import { Eye, FileText, ArrowRight, AlertCircle, User, Package, Calendar, Layers, Plus, Tag } from 'lucide-react';
import clsx from 'clsx';
import AddOnModal from './AddOnModal';

interface AssignedOrderCardProps {
  order: Order;
  onAction?: (action: string, orderId: string) => void;
}

const StageBadge = ({ stage, isEligibleForAddon, onAddOnClick }: { stage: Stage, isEligibleForAddon: boolean, onAddOnClick: () => void }) => {
  return (
    <div className="flex flex-col items-center min-w-[90px] relative group">
      <div className={clsx(
        "w-3 h-3 rounded-full mb-1 border ring-2 ring-white z-10",
        stage.status === 'Completed' ? "bg-green-500 border-green-600" :
          stage.status === 'InProgress' ? "bg-blue-500 border-blue-600 animate-pulse" :
            stage.status === 'Failed' ? "bg-red-500 border-red-600" : "bg-gray-200 border-gray-300"
      )} />

      <span className={clsx("text-[10px] font-medium text-center leading-tight w-full truncate px-1 mb-1",
        stage.status === 'InProgress' ? "text-blue-700" :
          stage.status === 'Completed' ? "text-green-700" : "text-gray-400"
      )}>
        {stage.name}
      </span>

      {/* Visual Indicator for Add-ons */}
      {stage.addons && stage.addons.length > 0 && (
        <div className="flex gap-0.5 mb-1" title={stage.addons.join(', ')}>
          <div className="bg-yellow-100 text-yellow-700 text-[8px] px-1 rounded-sm border border-yellow-200 flex items-center">
            <Tag size={8} className="mr-0.5" />
            {stage.addons.length}
          </div>
        </div>
      )}

      {/* Add-On Button */}
      {isEligibleForAddon && (
        <button
          onClick={(e) => { e.stopPropagation(); onAddOnClick(); }}
          className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-8 p-1 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-full shadow-sm z-20 transform translate-y-1"
          title="Manage Add-Ons"
        >
          <Plus size={10} />
        </button>
      )}

      {/* Tooltip */}
      <div className="absolute bottom-full mb-2 hidden group-hover:block bg-gray-800 text-white text-xs p-2 rounded whitespace-nowrap z-50 pointer-events-none">
        <div className="font-semibold mb-0.5">{stage.name}: {stage.status}</div>
        {stage.addons && stage.addons.length > 0 && (
          <div className="text-[10px] text-gray-300 border-t border-gray-600 pt-1 mt-1">
            Add-ons: {stage.addons.join(', ')}
          </div>
        )}
      </div>
    </div>
  );
};

const AssignedOrderCard = ({ order, onAction }: AssignedOrderCardProps) => {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [isAddOnModalOpen, setIsAddOnModalOpen] = useState(false);

  const [localItems, setLocalItems] = useState(order.items);

  useEffect(() => {
    setLocalItems(order.items);
    if (order.items && order.items.length > 0) {
      setSelectedItemId(order.items[0].id);
    }
  }, [order.id, order.items]);

  const selectedItem = localItems?.find(i => i.id === selectedItemId);
  const stagesToRender = selectedItem ? selectedItem.stages : [];

  const openAddOnsForItem = (id: string) => {
    setSelectedItemId(id);
    setIsAddOnModalOpen(true);
  };

  const handleSaveAddOns = (updatedStages: Stage[]) => {
    if (!selectedItemId) return;

    setLocalItems(prev => prev.map(item => {
      if (item.id === selectedItemId) {
        const aggregatedAddons = Array.from(
          new Set(
            (updatedStages || [])
              .flatMap(s => s.addons || [])
          )
        );
        return { ...item, stages: updatedStages, addons: aggregatedAddons };
      }
      return item;
    }));
  };

  return (
    <>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {/* Top Section: Info & Actions */}
        <div style={{ padding: '16px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)' }}>
          {/* 1. Customer Info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: '220px' }}>
            <div style={{ padding: '8px', background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary)', borderRadius: '8px' }}>
              <User size={20} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ fontWeight: 700, color: 'var(--text-primary)', margin: 0, fontSize: '1rem' }}>{order.customerName}</h3>
                <span className={`badge ${order.type === 'Standard' ? 'badge-production' : 'badge-rush'}`} style={{ fontSize: '0.7rem' }}>
                  {order.type}
                </span>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '2px 0 0 0', fontFamily: 'monospace' }}>{order.id}</p>
            </div>
          </div>

          {/* 2. Details */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', fontSize: '0.85rem', color: 'var(--text-secondary)', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Package size={14} opacity={0.6} />
              <span>Items: <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{order.items.length}</span></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={14} opacity={0.6} />
              <span>{order.createdAt}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Layers size={14} opacity={0.6} />
              <span>{order.schoolName || order.deliveryMethod}</span>
            </div>
          </div>

          {/* 4. Actions */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => onAction?.('view', order.id)} className="btn btn-ghost btn-sm" title="Quick View">
              <Eye size={18} />
            </button>
            <button onClick={() => onAction?.('details', order.id)} className="btn btn-ghost btn-sm" title="Details">
              <FileText size={18} />
            </button>
            {!order.isEscalated && (
              <button onClick={() => onAction?.('next', order.id)} className="btn btn-primary btn-sm" title="Move Next">
                <ArrowRight size={18} />
              </button>
            )}
            {selectedItem && (
              <button onClick={() => setIsAddOnModalOpen(true)} className="btn btn-secondary btn-sm" title="Manage Add-Ons">
                <Plus size={18} />
                <span>Add-Ons</span>
              </button>
            )}
            {order.isEscalated && (
              <div style={{ padding: '6px 12px', background: '#FEE2E2', color: '#EF4444', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <AlertCircle size={14} /> ESCALATED
              </div>
            )}
          </div>
        </div>

        {/* Product List Section */}
        <div style={{ padding: '12px 16px', background: 'var(--bg-light)' }}>
          <div style={{ display: 'flex', itemsCenter: 'center', gap: '6px', marginBottom: '8px' }}>
            <Tag size={12} style={{ color: 'var(--text-secondary)' }} />
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Fulfillment Progress per Item</span>
          </div>
          <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '4px' }}>
            {localItems?.map(item => (
              <div
                key={item.id}
                onClick={() => setSelectedItemId(item.id)}
                style={{
                  minWidth: '180px',
                  padding: '12px',
                  borderRadius: '10px',
                  border: selectedItemId === item.id ? '2px solid var(--primary)' : '1px solid var(--border)',
                  background: selectedItemId === item.id ? 'rgba(79, 70, 229, 0.05)' : 'var(--bg-white)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, opacity: 0.6 }}>x{item.quantity}</span>
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  {item.type} {item.addons && ` • ${item.addons.length} Add-ons`}
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); openAddOnsForItem(item.id); }}
                  className="btn btn-ghost btn-sm"
                  style={{ position: 'absolute', top: 8, right: 8 }}
                  title="Add-Ons"
                >
                  <Plus size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Section: Progress Tracker */}
        <div style={{ padding: '16px', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              STAGE STATUS: <span style={{ color: 'var(--primary)', marginLeft: '4px' }}>{selectedItem?.name}</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              {stagesToRender.filter(s => s.status === 'Completed').length} / {stagesToRender.length} Stages Cleared
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0', overflowX: 'auto', paddingBottom: '10px' }}>
            {stagesToRender.map((stage, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', flex: 1, minWidth: '120px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', position: 'relative' }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: stage.status === 'Completed' ? '#22C55E' : stage.status === 'InProgress' ? 'var(--primary)' : 'var(--border)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    zIndex: 2
                  }}>
                    {stage.status === 'Completed' ? '✓' : idx + 1}
                  </div>
                  <span style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: stage.status === 'Completed' || stage.status === 'InProgress' ? 'var(--text-primary)' : 'var(--text-secondary)',
                    textAlign: 'center',
                    whiteSpace: 'nowrap'
                  }}>
                    {stage.name}
                  </span>
                </div>
                {idx < stagesToRender.length - 1 && (
                  <div style={{
                    flex: 1,
                    height: '2px',
                    background: stage.status === 'Completed' ? '#22C55E' : 'var(--border)',
                    margin: '0 -10px',
                    marginTop: '-18px',
                    zIndex: 1,
                    minWidth: '40px'
                  }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedItem && (
        <AddOnModal
          isOpen={isAddOnModalOpen}
          onClose={() => setIsAddOnModalOpen(false)}
          productName={selectedItem.name}
          currentStage={selectedItem.currentStage}
          stages={selectedItem.stages}
          onSave={handleSaveAddOns}
        />
      )}
    </>
  );
};

export default AssignedOrderCard;
