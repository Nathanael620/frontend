import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Login from '../pages/Login';

const mockLogin = vi.fn();

vi.mock('../context/AuthContext', async () => {
  const actual = await vi.importActual('../context/AuthContext');
  return {
    ...actual,
    useAuth: () => ({
      login: mockLogin,
    }),
  };
});

describe('Login', () => {
  beforeEach(() => {
    mockLogin.mockClear();
  });

  it('rend le formulaire de connexion', () => {
    render(<Login />);
    expect(screen.getByLabelText(/nom d'utilisateur/i)).toBeDefined();
    expect(screen.getByLabelText(/mot de passe/i)).toBeDefined();
    expect(screen.getByRole('button', { name: /se connecter/i })).toBeDefined();
  });

  it('affiche les comptes de test', () => {
    render(<Login />);
    expect(screen.getByText(/comptes de test/i)).toBeDefined();
    expect(screen.getByText(/admin\/admin123/i)).toBeDefined();
    expect(screen.getByText(/vendeur\/vendeur123/i)).toBeDefined();
    expect(screen.getByText(/proprietaire\/proprio123/i)).toBeDefined();
  });

  it('permet de saisir identifiants et mot de passe', () => {
    render(<Login />);
    const usernameInput = screen.getByLabelText(/nom d'utilisateur/i);
    const passwordInput = screen.getByLabelText(/mot de passe/i);

    fireEvent.change(usernameInput, { target: { value: 'admin' } });
    fireEvent.change(passwordInput, { target: { value: 'admin123' } });

    expect(usernameInput.value).toBe('admin');
    expect(passwordInput.value).toBe('admin123');
  });

  it('appelle login avec les credentials', async () => {
    mockLogin.mockResolvedValue({ success: false, error: 'OK' });

    render(<Login />);
    fireEvent.change(screen.getByLabelText(/nom d'utilisateur/i), { target: { value: 'admin' } });
    fireEvent.change(screen.getByLabelText(/mot de passe/i), { target: { value: 'admin123' } });
    fireEvent.click(screen.getByRole('button', { name: /se connecter/i }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({ username: 'admin', password: 'admin123' });
    });
  });

  it('affiche une erreur quand login echoue', async () => {
    mockLogin.mockResolvedValue({ success: false, error: 'Accès refusé' });

    render(<Login />);
    fireEvent.change(screen.getByLabelText(/nom d'utilisateur/i), { target: { value: 'bad' } });
    fireEvent.change(screen.getByLabelText(/mot de passe/i), { target: { value: 'bad' } });
    fireEvent.click(screen.getByRole('button', { name: /se connecter/i }));

    await waitFor(() => {
      expect(screen.getByText(/accès refusé/i)).toBeDefined();
    });
  });
});
