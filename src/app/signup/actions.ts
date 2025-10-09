'use server';

import { Auth } from '@/lib/api';

export async function signupAction(formData: FormData) {
  const email = String(formData.get('email') || '');
  const password = String(formData.get('password') || '');
  const first_name = String(formData.get('first-name') || '');
  const last_name = String(formData.get('last-name') || '');
  const payload = {
    email,
    password,
    password_confirm: password,
    first_name,
    last_name,
    username: email.split('@')[0],
  };
  return Auth.register(payload);
}




