import { ShoppingBag, UserCheck, CheckCircle, AlertOctagon } from 'lucide-react';

interface KPICardProps {
  title: string;
  count: number;
  subtitle: string;
  type: 'neutral' | 'info' | 'success' | 'warning' | 'error';
  onClick?: () => void;
}

const KPICard = ({ title, count, subtitle, type, onClick }: KPICardProps) => {
  const getIcon = () => {
    switch (title) {
      case 'New Orders': return <ShoppingBag className="text-blue-600" />;
      case 'Assigned Orders': return <UserCheck className="text-purple-600" />;
      case 'Delivered Orders': return <CheckCircle className="text-green-600" />;
      case 'Escalations': return <AlertOctagon className="text-red-600" />;
      default: return <ShoppingBag />;
    }
  };

  const getBgColor = () => {
     switch (type) {
      case 'info': return 'bg-blue-50 border-blue-100 hover:border-blue-300';
      case 'neutral': return 'bg-purple-50 border-purple-100 hover:border-purple-300';
      case 'success': return 'bg-green-50 border-green-100 hover:border-green-300';
      case 'error': return 'bg-red-50 border-red-100 hover:border-red-300';
      default: return 'bg-white border-gray-100';
    }
  }

  return (
    <div 
      onClick={onClick}
      className={`p-6 rounded-xl border transition-all cursor-pointer ${getBgColor()}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <h3 className="text-3xl font-bold mt-2 text-gray-900">{count}</h3>
        </div>
        <div className="p-3 bg-white rounded-lg shadow-sm">
          {getIcon()}
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-4">{subtitle}</p>
    </div>
  );
};

export default KPICard;
