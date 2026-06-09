import { Link } from 'react-router-dom';
import './Unauthorized.css';

const Unauthorized = () => {
  return (
    <div className="unauthorized-page">
      <div className="unauthorized-container">
        <h1>403 - Accès non autorisé</h1>
        <p>Vous n'avez pas les permissions nécessaires pour accéder à cette page.</p>
        <Link to="/dashboard" className="btn btn--primary">
          Retour au tableau de bord
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;