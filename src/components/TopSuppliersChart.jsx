import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TopSuppliersChart = ({ data }) => {
  if (!data) return <div className="chart-loading">Chargement...</div>;

  return (
    <div className="chart-container">
      <h3 className="chart-title">Fournisseurs les plus fiables</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" unit="%" />
          <YAxis dataKey="name" type="category" width={120} />
          <Tooltip formatter={(value) => `${value} %`} />
          <Bar dataKey="reliability" fill="#8b5cf6" name="Fiabilité" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TopSuppliersChart;
