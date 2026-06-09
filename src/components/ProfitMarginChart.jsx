import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const ProfitMarginChart = ({ data }) => {
  if (!data) return <div className="chart-loading">Chargement...</div>;

  return (
    <div className="chart-container">
      <h3 className="chart-title">Marge bénéficiaire mensuelle</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis unit="%" />
          <Tooltip formatter={(value) => `${value} %`} />
          <Legend />
          <Bar dataKey="profitMargin" fill="#f59e0b" name="Marge bénéficiaire" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProfitMarginChart;
