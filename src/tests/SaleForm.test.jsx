import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import SaleForm from '../components/SaleForm';

const mockOnSubmit = vi.fn();

const defaultProps = {
  products: [
    { id: 1, name: 'Produit A', price: 45.99 },
    { id: 2, name: 'Produit B', price: 29.99 },
  ],
  clients: [
    { id: 1, name: 'Client 1' },
    { id: 2, name: 'Client 2' },
  ],
  paymentMethods: ['CARTE_BANCAIRE', 'ESPECES'],
  onSubmit: mockOnSubmit,
  loading: false,
};

describe('SaleForm', () => {
  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  it('rend le formulaire avec tous les champs', () => {
    render(<SaleForm {...defaultProps} />);
    expect(screen.getByLabelText(/produit/i)).toBeDefined();
    expect(screen.getByLabelText(/quantité/i)).toBeDefined();
    expect(screen.getByLabelText(/client/i)).toBeDefined();
    expect(screen.getByLabelText(/mode de paiement/i)).toBeDefined();
    expect(screen.getByRole('button', { name: /enregistrer la vente/i })).toBeDefined();
  });

  it('affiche les erreurs quand tous les champs sont vides', async () => {
    render(<SaleForm {...defaultProps} />);
    const form = document.querySelector('.sale-form');
    fireEvent.submit(form);

    await waitFor(() => {
      expect(screen.getByText(/le produit est requis/i)).toBeDefined();
      expect(screen.getByText(/le client est requis/i)).toBeDefined();
      expect(screen.getByText(/le mode de paiement est requis/i)).toBeDefined();
    });
  });

  it('valide la quantite a 0', async () => {
    render(<SaleForm {...defaultProps} />);
    const qtyInput = screen.getByLabelText(/quantité/i);
    fireEvent.change(qtyInput, { target: { value: '0' } });
    const form = document.querySelector('.sale-form');
    fireEvent.submit(form);

    await waitFor(() => {
      expect(screen.getByText(/la quantité doit être >= 1/i)).toBeDefined();
    });
  });

  it('soumet avec des donnees valides', async () => {
    render(<SaleForm {...defaultProps} />);

    fireEvent.change(screen.getByLabelText(/produit/i), { target: { value: '1' } });
    fireEvent.change(screen.getByLabelText(/quantité/i), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText(/client/i), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText(/mode de paiement/i), { target: { value: 'CARTE_BANCAIRE' } });

    const form = document.querySelector('.sale-form');
    fireEvent.submit(form);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        productId: '1',
        quantity: '2',
        clientId: '2',
        paymentMethod: 'CARTE_BANCAIRE',
      });
    });
  });

  it('desactive le bouton en mode chargement', () => {
    render(<SaleForm {...defaultProps} loading={true} />);
    const button = screen.getByRole('button', { name: /enregistrement/i });
    expect(button.disabled).toBe(true);
  });
});
