export const TokenStore = {
  get(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('auth_token');
  },
  set(token: string) {
    if (typeof window === 'undefined') return;
    localStorage.setItem('auth_token', token);
  },
  clear() {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('auth_token');
  },
};




