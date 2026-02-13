import { Order, Stage } from '../types';
import { Eye, FileText, ArrowRight, AlertCircle } from 'lucide-react';
import clsx from 'clsx';

interface OrderTableProps {
  orders: Order[];
  viewType: 'new' | 'assigned';
  onAction?: (action: string, orderId: string) => void;
}

const StageBadge = ({ stage }: { stage: Stage }) => {
  return (
    <div className="flex flex-col items-center min-w-[60px] relative group cursor-help">
       <div className={clsx(
         "w-2.5 h-2.5 rounded-full mb-1 border ring-2 ring-white",
         stage.status === 'Completed' ? "bg-green-500 border-green-600" :
         stage.status === 'InProgress' ? "bg-blue-500 border-blue-600 animate-pulse" :
         stage.status === 'Failed' ? "bg-red-500 border-red-600" : "bg-gray-200 border-gray-300"
       )} />
       <span className={clsx("text-[9px] font-medium text-center leading-tight max-w-[60px] truncate", 
         stage.status === 'InProgress' ? "text-blue-700" : 
         stage.status === 'Completed' ? "text-green-700" : "text-gray-400"
       )}>
         {stage.name}
       </span>
       
       {/* Tooltip */}
       <div className="absolute bottom-full mb-2 hidden group-hover:block bg-gray-800 text-white text-xs p-2 rounded whitespace-nowrap z-50">
         {stage.name}: {stage.status}
       </div>
    </div>
  );
};

const OrderTable = ({ orders, viewType, onAction }: OrderTableProps) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
            <tr>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Info</th>
              <th className="px-6 py-4">Qty</th>
              {viewType === 'assigned' && <th className="px-6 py-4">Stages</th>}
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{order.customerName}</div>
                  <div className="text-xs text-gray-500">{order.id}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={clsx(
                    "px-2.5 py-1 rounded-full text-xs font-medium border",
                    order.type === 'Standard' ? "bg-blue-50 text-blue-700 border-blue-100" :
                    order.type === 'TryBeforeBuy' ? "bg-purple-50 text-purple-700 border-purple-100" :
                    order.type === 'Customized' ? "bg-teal-50 text-teal-700 border-teal-100" :
                    "bg-orange-50 text-orange-700 border-orange-100"
                  )}>
                    {order.type}
                  </span>
                </td>
                 <td className="px-6 py-4">
                  <div className="text-gray-600">{order.schoolName || '-'}</div>
                  <div className="text-xs text-gray-400">{order.deliveryMethod}</div>
                </td>
                <td className="px-6 py-4 font-medium">{order.quantity}</td>
                
                {viewType === 'assigned' && (
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-0.5 overflow-x-auto max-w-[350px] pb-2">
                      {order.stages.map((stage, idx) => (
                        <div key={idx} className="flex items-start shrink-0">
                          <StageBadge stage={stage} />
                          {idx < order.stages.length - 1 && (
                            <div className={clsx(
                              "h-[1px] w-4 mt-1.5",
                              stage.status === 'Completed' ? "bg-green-500" : "bg-gray-200"
                            )} />
                          )}
                        </div>
                      ))}
                    </div>
                  </td>
                )}

                <td className="px-6 py-4">
                  {order.isEscalated ? (
                    <span className="flex items-center gap-1 text-red-600 font-medium bg-red-50 px-2 py-1 rounded-md border border-red-100 w-fit">
                      <AlertCircle size={14} /> Escalated
                    </span>
                  ) : (
                    <span className="text-gray-600 font-medium">{order.currentStage}</span>
                  )}
                </td>

                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => onAction?.('view', order.id)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Quick View">
                      <Eye size={18} />
                    </button>
                    <button onClick={() => onAction?.('details', order.id)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Details">
                      <FileText size={18} />
                    </button>
                    {viewType === 'assigned' && !order.isEscalated && (
                      <button onClick={() => onAction?.('next', order.id)} className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors" title="Move Next">
                        <ArrowRight size={18} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderTable;
