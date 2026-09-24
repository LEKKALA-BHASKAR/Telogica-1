"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useUi } from "@/content/ui";
import { fill } from "@/content/format";
import { apiPatch, toApiError } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { updateProfile } from "@/store/authSlice";
import { useAppDispatch, useAuth } from "@/store/hooks";
import { ErrorNote, Field, Panel, SubmitButton, inputClass } from "@/components/commerce/Bits";

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const { user, submitting, error } = useAuth();
  const t = useUi().account.profile;

  const [profile, setProfile] = useState({ name: "", phone: "", company: "" });
  const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "" });
  const [pwBusy, setPwBusy] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setProfile({ name: user.name, phone: user.phone ?? "", company: user.company ?? "" });
    }
  }, [user]);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    const result = await dispatch(updateProfile(profile));
    if (updateProfile.fulfilled.match(result)) toast.success(t.savedToast);
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwBusy(true);
    setPwError(null);
    try {
      await apiPatch("/auth/me/password", passwords);
      setPasswords({ currentPassword: "", newPassword: "" });
      toast.success(t.passwordChangedToast);
    } catch (err) {
      setPwError(toApiError(err).message);
    } finally {
      setPwBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-xl font-bold text-white">{t.title}</h2>
        <p className="mt-1 text-sm text-fog">
          {fill(t.memberSince, { date: formatDate(user?.createdAt) })}
          {user?.role === "admin" && (
            <span className="ml-2 rounded-full bg-teal/10 px-2 py-0.5 text-xs font-semibold text-teal ring-1 ring-teal/25">
              {t.adminBadge}
            </span>
          )}
        </p>
      </div>

      <Panel>
        <form onSubmit={saveProfile} className="space-y-4">
          {error && <ErrorNote message={error} />}

          <Field label={t.nameLabel} htmlFor="name">
            <input
              id="name"
              required
              minLength={2}
              value={profile.name}
              onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
              className={inputClass}
            />
          </Field>

          <Field label={t.emailLabel} htmlFor="email" hint={t.emailHelp}>
            <input id="email" value={user?.email ?? ""} disabled className={inputClass} />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t.phoneLabel} htmlFor="phone">
              <input
                id="phone"
                value={profile.phone}
                onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                className={inputClass}
              />
            </Field>
            <Field label={t.companyLabel} htmlFor="company">
              <input
                id="company"
                value={profile.company}
                onChange={(e) => setProfile((p) => ({ ...p, company: e.target.value }))}
                className={inputClass}
              />
            </Field>
          </div>

          <SubmitButton loading={submitting}>{t.save}</SubmitButton>
        </form>
      </Panel>

      <Panel>
        <h3 className="font-display text-base font-bold text-white">{t.changePasswordTitle}</h3>
        <form onSubmit={changePassword} className="mt-5 space-y-4">
          {pwError && <ErrorNote message={pwError} />}

          <Field label={t.currentPasswordLabel} htmlFor="currentPassword">
            <input
              id="currentPassword"
              type="password"
              required
              autoComplete="current-password"
              value={passwords.currentPassword}
              onChange={(e) =>
                setPasswords((p) => ({ ...p, currentPassword: e.target.value }))
              }
              className={inputClass}
            />
          </Field>

          <Field
            label={t.newPasswordLabel}
            htmlFor="newPassword"
            hint={t.passwordRules}
          >
            <input
              id="newPassword"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={passwords.newPassword}
              onChange={(e) => setPasswords((p) => ({ ...p, newPassword: e.target.value }))}
              className={inputClass}
            />
          </Field>

          <SubmitButton loading={pwBusy}>{t.updatePassword}</SubmitButton>
        </form>
      </Panel>
    </div>
  );
}
