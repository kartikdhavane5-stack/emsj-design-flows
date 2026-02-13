import React from 'react';
import { Scissors, ClipboardCheck, Users, Package } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { KPICard, PageHeader, DataTable, StatusBadge } from '../../components/SharedComponents';
import { digitizationLoad, operatorPerformance, embroideryOrders } from '../../data/dummyData';

export default function EmbroideryManagerDashboard() {
    return (
        <>
            <PageHeader title="Embroidery Operations" subtitle="Digitization and machine load monitoring" />

            <div className="kpi-grid">
                <KPICard title="Digitization Pending" value="8" icon={Scissors} color="orange" />
                <KPICard title="In Embroidery" value="24" icon={Scissors} color="purple" />
                <KPICard title="QC Pending" value="15" icon={ClipboardCheck} color="blue" />
                <KPICard title="Packaging Pending" value="10" icon={Package} color="green" />
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Digitization Load</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={digitizationLoad}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="day" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="pending" fill="#F59E0B" name="Pending" />
                            <Bar dataKey="completed" fill="#22C55E" name="Completed" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Operator Performance</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <LineChart data={operatorPerformance}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="completed" stroke="#8B5CF6" strokeWidth={2} />
                            <Line type="monotone" dataKey="quality" stroke="#14B8A6" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </>
    );
}

export function EmbroideryOrdersScreen() {
    const columns = [
        { key: 'id', label: 'Order #' },
        { key: 'customer', label: 'Customer' },
        { key: 'type', label: 'Type' },
        { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
        { key: 'deadline', label: 'Deadline' },
        { label: 'Actions', render: r => <button className="btn btn-secondary btn-sm">View</button> }
    ];
    return (
        <>
            <PageHeader title="Embroidery Orders" subtitle="Manage department-specific embroidery queue" />
            <DataTable columns={columns} data={embroideryOrders} />
        </>
    );
}
