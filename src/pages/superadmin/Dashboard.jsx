import React from 'react';
import { ShoppingCart, Activity, ClipboardCheck, Truck, RotateCcw, Zap, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { KPICard, WorkflowStepper, PageHeader } from '../../components/SharedComponents';
import { orderStatusDistribution, ordersByDepartment, refundTrends, weeklyThroughput } from '../../data/dummyData';

export default function SuperAdminDashboard() {
    return (
        <>
            <PageHeader title="Enterprise Overview" subtitle="Real-time system performance and order analytics" />

            <WorkflowStepper currentStep="Production" />

            <div className="kpi-grid">
                <KPICard title="Total Orders" value="1,284" icon={ShoppingCart} color="indigo" change="+12.5% vs last month" changeType="positive" />
                <KPICard title="Active Orders" value="412" icon={Activity} color="blue" change="+8.2%" changeType="positive" />
                <KPICard title="Pending QC" value="76" icon={ClipboardCheck} color="orange" change="-3.1%" changeType="positive" />
                <KPICard title="Dispatch Today" value="54" icon={Truck} color="green" change="+15.4%" changeType="positive" />
                <KPICard title="Refund Requests" value="12" icon={RotateCcw} color="red" change="+2 new" changeType="negative" />
                <KPICard title="Rush Orders" value="34" icon={Zap} color="red" change="6 overdue" changeType="negative" />
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Order Status Distribution</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                            <Pie data={orderStatusDistribution} cx="50%" cy="50%" innerRadius={65} outerRadius={100} paddingAngle={3} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                                {orderStatusDistribution.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Orders by Department</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={ordersByDepartment}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                            <YAxis tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-white)', borderColor: 'var(--border)', color: 'var(--text-primary)' }} />
                            <Legend />
                            <Bar dataKey="completed" fill="#22C55E" radius={[4, 4, 0, 0]} name="Completed" />
                            <Bar dataKey="pending" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Pending" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Refund Trends</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <LineChart data={refundTrends}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                            <YAxis tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-white)', borderColor: 'var(--border)', color: 'var(--text-primary)' }} />
                            <Legend />
                            <Line type="monotone" dataKey="refunds" stroke="#EF4444" strokeWidth={2} dot={{ r: 4 }} name="Refunds" />
                            <Line type="monotone" dataKey="amount" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 4 }} name="Amount ($)" yAxisId={0} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Weekly Throughput</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={weeklyThroughput}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis dataKey="week" tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                            <YAxis tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-white)', borderColor: 'var(--border)', color: 'var(--text-primary)' }} />
                            <Legend />
                            <Area type="monotone" dataKey="orders" fill="#818CF8" fillOpacity={0.2} stroke="#4F46E5" strokeWidth={2} name="Orders" />
                            <Area type="monotone" dataKey="completed" fill="#34D399" fillOpacity={0.2} stroke="#22C55E" strokeWidth={2} name="Completed" />
                            <Area type="monotone" dataKey="returned" fill="#FCA5A5" fillOpacity={0.3} stroke="#EF4444" strokeWidth={2} name="Returned" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Role Difference Card */}
            <div className="card" style={{ marginTop: 'var(--space-6)' }}>
                <div className="card-header"><h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>🔐 Visual Role Access Overview</h3></div>
                <div className="card-body">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                        {[
                            { role: 'Super Admin', access: 'Full Control', color: '#EF4444' },
                            { role: 'Admin', access: 'Operational Control', color: '#3B82F6' },
                            { role: 'Managers', access: 'Department Control', color: '#F59E0B' },
                            { role: 'Production Staff', access: 'Manufacturing Execution', color: '#22C55E' },
                            { role: 'Warehouse Staff', access: 'Warehouse Execution', color: '#8B5CF6' },
                        ].map((r, i) => (
                            <div key={i} style={{ padding: '16px', borderRadius: '10px', background: 'var(--bg)', border: `1px solid var(--border)`, textAlign: 'center' }}>
                                <div style={{ width: 40, height: 40, borderRadius: '50%', background: r.color, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', fontWeight: 700, fontSize: '0.85rem' }}>{r.role[0]}</div>
                                <div style={{ fontWeight: 600, fontSize: '0.88rem', color: r.color }}>{r.role}</div>
                                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>{r.access}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
