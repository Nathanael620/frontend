import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const StorePerformanceChart = ({ data }) => {
  if (!data) return <div className="chart-loading">Chargement...</div>;

  return (
    <div className="chart-container">
      <h3 className="chart-title">Performance des boutiques</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="store" />
          <YAxis />
          <Tooltip formatter={(value) => `${value.toLocaleString('fr-FR')} FCFA`} />
          <Legend />
          <Bar dataKey="revenue" fill="#8b5cf6" name="Chiffre d'affaires" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StorePerformanceChart;