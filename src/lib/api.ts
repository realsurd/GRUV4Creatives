export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000';

function prefix(path: string) {
  return `${API_BASE}${path.startsWith('/') ? path : `/${path}`}`;
}

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem('auth_token');
  } catch {
    return null;
  }
}

export type LoginPayload = { email: string; password: string };
export type RegisterPayload = {
  username?: string;
  email: string;
  password: string;
  password_confirm: string;
  first_name?: string;
  last_name?: string;
};

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getToken();
  const res = await fetch(prefix(path), {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Token ${token}` } : {}),
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return (await res.json()) as T;
}

export const Auth = {
  async login(payload: LoginPayload) {
    return api<{ token: string; user: any }>(`/api/auth/login/`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  async register(payload: RegisterPayload) {
    return api<{ token: string; user: any }>(`/api/auth/register/`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  async requestVerify(email: string) {
    return api<{ message: string }>(`/api/auth/verify/request/`, {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },
  async confirmVerify(email: string, code: string) {
    return api<{ message: string }>(`/api/auth/verify/confirm/`, {
      method: 'POST',
      body: JSON.stringify({ email, code }),
    });
  },
  async forgot(email: string) {
    return api<{ message: string }>(`/api/auth/password/forgot/`, {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },
  async reset(email: string, code: string, new_password: string) {
    return api<{ message: string }>(`/api/auth/password/forgot/confirm/`, {
      method: 'POST',
      body: JSON.stringify({ email, code, new_password }),
    });
  },
  async currentUser() {
    return api(`/api/auth/current-user/`);
  },
};

export const Dashboard = {
  async get() {
    return api(`/api/core/dashboard/`);
  },
};

export const Profile = {
  async get() {
    return api(`/api/auth/profile/`);
  },
  async update(payload: any) {
    return api(`/api/auth/profile/update/`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },
  async uploadPicture(file: File) {
    const form = new FormData();
    form.append('profile_picture', file);
    const res = await fetch(prefix('/api/auth/upload-profile-picture/'), {
      method: 'POST',
      body: form,
      // Let browser set multipart boundaries; don't set Content-Type here
      credentials: 'include',
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
};

export const Waitlist = {
  async join(email: string) {
    return api<{ message: string; email: string }>(`/api/core/waitlist/`, {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },
};

export const Chat = {
  async rooms() {
    const data = await api<any>(`/api/chat/rooms/`);
    return Array.isArray(data) ? data : (data?.results || []);
  },
  async messages(roomId: number) {
    const data = await api<any>(`/api/chat/rooms/${roomId}/messages/`);
    return Array.isArray(data) ? data : (data?.results || []);
  },
  async send(roomId: number, message: string) {
    return api(`/api/chat/rooms/${roomId}/messages/`, {
      method: 'POST',
      body: JSON.stringify({ message }),
    });
  },
};

export const Billing = {
  async plans() {
    const data = await api<any>(`/api/subscriptions/plans/`);
    return Array.isArray(data) ? data : (data?.results || []);
  },
  async subscribe(plan_id: number, payment_method_id?: string) {
    return api(`/api/subscriptions/subscriptions/`, {
      method: 'POST',
      body: JSON.stringify({ plan_id, payment_method_id }),
    });
  },
  async paymentIntent(amount: number, currency = 'USD', payment_method_id?: string) {
    return api(`/api/subscriptions/create-payment-intent/`, {
      method: 'POST',
      body: JSON.stringify({ amount, currency, payment_method_id }),
    });
  },
  async checkoutRedirect(plan_id: number, currency = 'USD') {
    return api<{ url: string }>(`/api/subscriptions/create-checkout-session/`, {
      method: 'POST',
      body: JSON.stringify({ plan_id, currency }),
    });
  },
};


