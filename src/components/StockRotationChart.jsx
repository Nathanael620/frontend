import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const StockRotationChart = ({ data }) => {
  if (!data) return <div className="chart-loading">Chargement...</div>;

  return (
    <div className="chart-container">
      <h3 className="chart-title">Rotation des stocks</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="product" />
          <YAxis unit="x/an" />
          <Tooltip formatter={(value) => `${value} fois/an`} />
          <Legend />
          <Bar dataKey="rotation" fill="#3b82f6" name="Rotation" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StockRotationChart;
