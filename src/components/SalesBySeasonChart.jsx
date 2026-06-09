import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SalesBySeasonChart = ({ data }) => {
  if (!data) return <div className="chart-loading">Chargement...</div>;

  return (
    <div className="chart-container">
      <h3 className="chart-title">Ventes par saison</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="season" />
          <YAxis />
          <Tooltip formatter={(value) => `${value.toLocaleString('fr-FR')} FCFA`} />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#ec4899"
            strokeWidth={2}
            dot={{ r: 6 }}
            activeDot={{ r: 8 }}
            name="Ventes"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesBySeasonChart;