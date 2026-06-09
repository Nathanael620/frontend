import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const CLVChart = ({ data }) => {
  if (!data) return <div className="chart-loading">Chargement...</div>;

  return (
    <div className="chart-container">
      <h3 className="chart-title">Valeur vie client (CLV)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="client" />
          <YAxis />
          <Tooltip formatter={(value) => `${value.toLocaleString('fr-FR')} FCFA`} />
          <Legend />
          <Bar dataKey="clv" fill="#ec4899" name="CLV" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CLVChart;
