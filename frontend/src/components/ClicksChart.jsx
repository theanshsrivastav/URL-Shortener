import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function ClicksChart({ data }) {
    // Transform data for the chart
    const chartData = data.map(item => ({
        date: new Date(item.date).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
        }),
        clicks: item.clicks
    }));

    return (
        <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                stroke="#6b7280"
            />
            <YAxis 
                tick={{ fontSize: 12 }}
                stroke="#6b7280"
            />
            <Tooltip 
                contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb',
                borderRadius: '0.5rem',
                padding: '8px'
                }}
            />
            <Line 
                type="monotone" 
                dataKey="clicks" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
            />
            </LineChart>
        </ResponsiveContainer>
        </div>
    );
}

export default ClicksChart;