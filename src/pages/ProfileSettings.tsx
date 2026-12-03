import React, { FormEvent, useState } from 'react';
import { KeyRound, Mail, UserRound, ShieldCheck } from 'lucide-react';
import { User } from '../types/types';
import { supabase } from '../lib/supabase';
import { saveProfileName } from '../lib/profile';

interface ProfileSettingsProps {
  user: User;
  onNameUpdated: (name: string) => void;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ user, onNameUpdated }) => {
  const [name, setName] = useState(user.name);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [profileMessage, setProfileMessage] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [error, setError] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const updateName = async (event: FormEvent) => {
    event.preventDefault();
    setProfileMessage('');
    setError('');
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Name cannot be empty.');
      return;
    }

    setSavingProfile(true);
    const { data, error: updateError } = await supabase.auth.updateUser({
      data: { full_name: trimmedName },
    });
    if (updateError) {
      setSavingProfile(false);
      setError(updateError.message);
      return;
    }

    const profileError = await saveProfileName(data.user.id, trimmedName);
    setSavingProfile(false);
    if (profileError) {
      setError(`Your name was updated in authentication, but the profile table could not be updated: ${profileError.message}`);
      return;
    }
    onNameUpdated(trimmedName);
    setProfileMessage('Your name has been updated.');
  };

  const changePassword = async (event: FormEvent) => {
    event.preventDefault();
    setPasswordMessage('');
    setError('');

    if (newPassword.length < 8) {
      setError('Your new password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('The new passwords do not match.');
      return;
    }
    if (!user.email) {
      setError('Your account does not have an email address for password verification.');
      return;
    }

    setSavingPassword(true);
    const { data: verifiedSession, error: verificationError } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: currentPassword,
    });

    if (verificationError) {
      setSavingPassword(false);
      setError('Your current password is incorrect.');
      return;
    }

    if (!verifiedSession.user) {
      setSavingPassword(false);
      setError('Could not verify the current account. Please sign in again.');
      return;
    }

    const { error: updateError } = await supabase.auth.updateUser({ password: newPassword });
    setSavingPassword(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordMessage('Your password has been updated.');
  };

  return (
    <div className="min-h-screen bg-[#fafafa] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Account</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Profile settings</h1>
          <p className="mt-2 text-slate-600">Manage your account details and sign-in security.</p>
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3"><UserRound className="h-5 w-5 text-indigo-600" /></div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Account details</h2>
              <p className="text-sm text-slate-500">Update your profile name and view your email.</p>
            </div>
          </div>
          <form onSubmit={updateName} className="max-w-xl space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Name</span>
              <input type="text" required maxLength={80} value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
            </label>
            <div className="rounded-xl bg-slate-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm text-slate-500"><Mail className="h-4 w-4" /> Email</div>
              <p className="font-medium text-slate-900">{user.email}</p>
            </div>
            {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            {profileMessage && <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">{profileMessage}</p>}
            <button type="submit" disabled={savingProfile} className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
              {savingProfile ? 'Saving…' : 'Save name'}
            </button>
          </form>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3"><ShieldCheck className="h-5 w-5 text-indigo-600" /></div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Change password</h2>
              <p className="text-sm text-slate-500">Verify your current password, then choose a new one with at least 8 characters.</p>
            </div>
          </div>

          <form onSubmit={changePassword} className="max-w-xl space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Current password</span>
              <span className="relative block">
                <KeyRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input type="password" autoComplete="current-password" required value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
              </span>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">New password</span>
              <input type="password" autoComplete="new-password" required minLength={8} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Confirm new password</span>
              <input type="password" autoComplete="new-password" required minLength={8} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
            </label>
            {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            {passwordMessage && <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">{passwordMessage}</p>}
            <button type="submit" disabled={savingPassword} className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
              {savingPassword ? 'Updating…' : 'Update password'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default ProfileSettings;
