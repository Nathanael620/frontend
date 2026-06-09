import { useState, useEffect } from 'react';

const formatFCFA = (val) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(val) + ' FCFA';

const SaleForm = ({ products, clients, boutiques, paymentMethods, onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    productId: '',
    boutiqueId: '',
    clientId: '',
    quantity: 1,
    prixUnitaire: 0,
    remise: 0,
    paymentMethod: '',
    dateSale: new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState({});
  const [calcul, setCalcul] = useState({ brut: 0, net: 0, benefice: 0 });

  useEffect(() => {
    const produit = products?.find(p => p.id === parseInt(formData.productId));
    const brut = formData.quantity * formData.prixUnitaire;
    const net = brut - (parseFloat(formData.remise) || 0);
    const benefice = produit
      ? net - formData.quantity * (produit.coutAchat || 0)
      : 0;
    setCalcul({ brut, net, benefice });
  }, [formData.quantity, formData.prixUnitaire, formData.remise, formData.productId, products]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'productId') {
        const produit = products?.find(p => p.id === parseInt(value));
        if (produit) updated.prixUnitaire = produit.price;
      }
      return updated;
    });
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!formData.productId) e.productId = 'Produit requis';
    if (!formData.boutiqueId) e.boutiqueId = 'Boutique requise';
    if (!formData.quantity || formData.quantity < 1) e.quantity = 'Quantité >= 1 requise';
    if (!formData.paymentMethod) e.paymentMethod = 'Mode de paiement requis';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        ...formData,
        montantBrut: calcul.brut,
        montantNet: calcul.net,
        benefice: calcul.benefice,
      });
    }
  };

  return (
    <form className="sale-form" onSubmit={handleSubmit}>
      <div className="sale-form__row">
        <div className="sale-form__group">
          <label htmlFor="productId">Produit *</label>
          <select id="productId" name="productId" value={formData.productId} onChange={handleChange}
            className={errors.productId ? 'error' : ''}>
            <option value="">Sélectionner un produit</option>
            {products?.map(p => (
              <option key={p.id} value={p.id}>{p.name} — {formatFCFA(p.price)}</option>
            ))}
          </select>
          {errors.productId && <span className="error-message">{errors.productId}</span>}
        </div>

        <div className="sale-form__group">
          <label htmlFor="boutiqueId">Boutique *</label>
          <select id="boutiqueId" name="boutiqueId" value={formData.boutiqueId} onChange={handleChange}
            className={errors.boutiqueId ? 'error' : ''}>
            <option value="">Sélectionner une boutique</option>
            {boutiques?.map(b => (
              <option key={b.id} value={b.id}>{b.nom} ({b.ville})</option>
            ))}
          </select>
          {errors.boutiqueId && <span className="error-message">{errors.boutiqueId}</span>}
        </div>
      </div>

      <div className="sale-form__row">
        <div className="sale-form__group">
          <label htmlFor="clientId">Client</label>
          <select id="clientId" name="clientId" value={formData.clientId} onChange={handleChange}>
            <option value="">Client anonyme</option>
            {clients?.map(c => (
              <option key={c.id} value={c.id}>{c.name} — {c.type}</option>
            ))}
          </select>
        </div>

        <div className="sale-form__group">
          <label htmlFor="paymentMethod">Mode de paiement *</label>
          <select id="paymentMethod" name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}
            className={errors.paymentMethod ? 'error' : ''}>
            <option value="">Sélectionner</option>
            {paymentMethods?.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          {errors.paymentMethod && <span className="error-message">{errors.paymentMethod}</span>}
        </div>
      </div>

      <div className="sale-form__row">
        <div className="sale-form__group">
          <label htmlFor="quantity">Quantité *</label>
          <input type="number" id="quantity" name="quantity" min="1"
            value={formData.quantity} onChange={handleChange}
            className={errors.quantity ? 'error' : ''} />
          {errors.quantity && <span className="error-message">{errors.quantity}</span>}
        </div>

        <div className="sale-form__group">
          <label htmlFor="prixUnitaire">Prix unitaire (FCFA) *</label>
          <input type="number" id="prixUnitaire" name="prixUnitaire" min="0"
            value={formData.prixUnitaire} onChange={handleChange} />
        </div>

        <div className="sale-form__group">
          <label htmlFor="remise">Remise (FCFA)</label>
          <input type="number" id="remise" name="remise" min="0"
            value={formData.remise} onChange={handleChange} />
        </div>

        <div className="sale-form__group">
          <label htmlFor="dateSale">Date de vente *</label>
          <input type="date" id="dateSale" name="dateSale"
            value={formData.dateSale} onChange={handleChange} />
        </div>
      </div>

      <div className="sale-form__calcul">
        <h3>Récapitulatif</h3>
        <div className="calcul-grid">
          <div className="calcul-item">
            <span>Montant brut</span>
            <strong>{formatFCFA(calcul.brut)}</strong>
          </div>
          <div className="calcul-item">
            <span>Montant net (après remise)</span>
            <strong>{formatFCFA(calcul.net)}</strong>
          </div>
          <div className={`calcul-item ${calcul.benefice >= 0 ? 'calcul-item--profit' : 'calcul-item--loss'}`}>
            <span>Bénéfice estimé</span>
            <strong>{formatFCFA(calcul.benefice)}</strong>
          </div>
        </div>
      </div>

      <button type="submit" className="btn btn--primary btn--full" disabled={loading}>
        {loading ? 'Enregistrement...' : '💾 Enregistrer la vente'}
      </button>
    </form>
  );
};

export default SaleForm;
