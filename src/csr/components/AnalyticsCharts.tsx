import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Mock Data
const monthlyData = [
  { name: 'Jan', orders: 400, refunds: 24 },
  { name: 'Feb', orders: 300, refunds: 13 },
  { name: 'Mar', orders: 200, refunds: 58 },
  { name: 'Apr', orders: 278, refunds: 39 },
  { name: 'May', orders: 189, refunds: 48 },
  { name: 'Jun', orders: 239, refunds: 38 },
];

const mixData = [
  { name: 'Jan', Direct: 400, TBB: 240, Custom: 240, Bulk: 100 },
  { name: 'Feb', Direct: 300, TBB: 139, Custom: 221, Bulk: 50 },
  { name: 'Mar', Direct: 200, TBB: 580, Custom: 229, Bulk: 150 },
  { name: 'Apr', Direct: 278, TBB: 390, Custom: 200, Bulk: 80 },
  { name: 'May', Direct: 189, TBB: 480, Custom: 218, Bulk: 90 },
];

const AnalyticsCharts = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <h3 className="text-lg font-bold mb-5 text-gray-900 px-2">Monthly Performance</h3>
        <div className="h-64 p-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', padding: 10 }}
                wrapperStyle={{ pointerEvents: 'none' }}
                offset={12}
              />
              <Legend wrapperStyle={{ paddingTop: 8 }} />
              <Bar dataKey="orders" fill="#3B82F6" name="Total Orders" radius={[4, 4, 0, 0]} />
              <Bar dataKey="refunds" fill="#EF4444" name="Refunds" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <h3 className="text-lg font-bold mb-5 text-gray-900 px-2">Order Mix</h3>
        <div className="h-64 p-4">
           <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mixData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', padding: 10 }}
                wrapperStyle={{ pointerEvents: 'none' }}
                offset={12}
              />
              <Legend wrapperStyle={{ paddingTop: 8 }} />
              <Bar dataKey="Direct" stackId="a" fill="#3B82F6" name="Direct" />
              <Bar dataKey="TBB" stackId="a" fill="#8B5CF6" name="Try Before Buy" />
              <Bar dataKey="Custom" stackId="a" fill="#10B981" name="Customized" />
              <Bar dataKey="Bulk" stackId="a" fill="#F59E0B" name="Bulk" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
