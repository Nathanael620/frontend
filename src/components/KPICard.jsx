const KPICard = ({ title, value, icon, trend, trendValue, color = 'primary' }) => {
  const colorClasses = {
    primary: 'kpi-card--primary',
    success: 'kpi-card--success',
    warning: 'kpi-card--warning',
    danger: 'kpi-card--danger',
  };

  return (
    <div className={`kpi-card ${colorClasses[color]}`}>
      <div className="kpi-card__header">
        <span className="kpi-card__title">{title}</span>
        {icon && <span className="kpi-card__icon">{icon}</span>}
      </div>
      <div className="kpi-card__value">{value}</div>
      {trend && (
        <div className={`kpi-card__trend kpi-card__trend--${trend}`}>
          {trend === 'up' ? '↑' : '↓'} {trendValue}
        </div>
      )}
    </div>
  );
};

export default KPICard;