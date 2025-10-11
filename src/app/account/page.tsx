"use client";
import React, { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Profile } from '@/lib/api';

export default function AccountPage() {
  const [user, setUser] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Profile.get()
      .then(setUser)
      .catch((e) => setError(String(e?.message || e)));
  }, []);

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const data = new FormData(form);
    const payload = {
      first_name: String(data.get('first_name') || ''),
      last_name: String(data.get('last_name') || ''),
      display_name: String(data.get('display_name') || ''),
      department: String(data.get('department') || ''),
      gender: String(data.get('gender') || ''),
      location: String(data.get('location') || ''),
      phone_number: String(data.get('phone_number') || ''),
    };
    try {
      setSaving(true);
      const res = await Profile.update(payload);
      setUser(res);
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Profile updated successfully', type: 'success' } }));
    } catch (e: any) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Failed to update profile', type: 'error' } }));
    } finally {
      setSaving(false);
    }
  };

  const onUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const res = await Profile.uploadPicture(f);
      setUser(res.user);
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Profile photo updated', type: 'success' } }));
    } catch (e: any) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Upload failed', type: 'error' } }));
    }
  };

  return (
    <DashboardLayout title="Account Details">
        {error && <div className="text-red-600">{error}</div>}
        {!user && !error && <div>Loading...</div>}
        {user && (
          <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-10">
            {/* Avatar card */}
            <div className="rounded-2xl p-6 flex flex-col items-center shadow bg-white">
              <div className="w-[220px] h-[220px] rounded-2xl bg-gray-100 flex items-center justify-center overflow-hidden">
                <img
                  src={user.profile_picture_url || 'https://placehold.co/220x220?text=Avatar'}
                  className="w-full h-full object-cover"
                  alt="avatar"
                />
              </div>
              <div className="mt-4 text-sm text-gray-600">Click to change photo</div>
              <input type="file" accept="image/*" onChange={onUpload} className="mt-2 text-sm" />
            </div>

            {/* Form card */}
            <form onSubmit={onSave} className="rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-5 shadow bg-white">
              <div>
                <div className="text-sm text-gray-600 pb-1">Display Name</div>
                <input name="display_name" defaultValue={user.display_name || ''} className="w-full rounded border p-3" />
              </div>
              <div>
                <div className="text-sm text-gray-600 pb-1">Department / Role</div>
                <input name="department" defaultValue={user.department || ''} className="w-full rounded border p-3" />
              </div>
              <div>
                <div className="text-sm text-gray-600 pb-1">First Name</div>
                <input name="first_name" defaultValue={user.first_name || ''} className="w-full rounded border p-3" />
              </div>
              <div>
                <div className="text-sm text-gray-600 pb-1">Last Name</div>
                <input name="last_name" defaultValue={user.last_name || ''} className="w-full rounded border p-3" />
              </div>
              <div className="md:col-span-2">
                <div className="text-sm text-gray-600 pb-1">E-mail Address</div>
                <input disabled defaultValue={user.email} className="w-full rounded border p-3 bg-gray-100" />
              </div>
              <div>
                <div className="text-sm text-gray-600 pb-1">Gender</div>
                <select name="gender" defaultValue={user.gender || ''} className="w-full rounded border p-3 bg-white">
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer_not_to_say">Prefer not to say</option>
                </select>
              </div>
              <div>
                <div className="text-sm text-gray-600 pb-1">Location</div>
                <input name="location" defaultValue={user.location || ''} className="w-full rounded border p-3" />
              </div>
              <div className="md:col-span-2">
                <div className="text-sm text-gray-600 pb-1">Phone Number</div>
                <input name="phone_number" defaultValue={user.phone_number || ''} className="w-full rounded border p-3" />
              </div>
              <div className="md:col-span-2 flex justify-end">
                <button disabled={saving} className="bg-[#FF01AA] text-white px-6 py-3 rounded-2xl">{saving ? 'Saving...' : 'Save Changes'}</button>
              </div>
            </form>
          </div>
        )}
    </DashboardLayout>
  );
}


