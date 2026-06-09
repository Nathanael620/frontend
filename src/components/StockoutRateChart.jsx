import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const StockoutRateChart = ({ data }) => {
  if (!data) return <div className="chart-loading">Chargement...</div>;

  return (
    <div className="chart-container">
      <h3 className="chart-title">Taux de rupture de stock</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis unit="%" />
          <Tooltip formatter={(value) => `${value} %`} />
          <Legend />
          <Bar dataKey="stockoutRate" fill="#ef4444" name="Taux rupture" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StockoutRateChart;
