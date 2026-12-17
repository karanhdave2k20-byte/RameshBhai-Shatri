"use client";

import React, { useState } from "react";
import { KeyRound, RefreshCw, ShieldAlert } from "lucide-react";

interface AppointmentRow {
  id: string;
  referenceCode: string;
  fullName: string;
  mobileNumber: string;
  email: string | null;
  dateOfBirth: string;
  birthTime: string;
  birthPlace: string;
  consultationService: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  locale: string;
  status: string;
  createdAt: string;
}

interface ContactRow {
  id: string;
  referenceCode: string;
  fullName: string;
  mobileNumber: string;
  email: string | null;
  subject: string;
  message: string;
  locale: string;
  status: string;
  createdAt: string;
}

export function AdminDashboardClient() {
  const [adminKey, setAdminKey] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [appointments, setAppointments] = useState<AppointmentRow[]>([]);
  const [contacts, setContacts] = useState<ContactRow[]>([]);

  const fetchEnquiries = async (keyToUse: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/enquiries", {
        headers: { "x-admin-key": keyToUse },
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.message || "Unable to load enquiries.");
        setUnlocked(false);
        return;
      }
      setAppointments(data.appointments || []);
      setContacts(data.contacts || []);
      setUnlocked(true);
    } catch {
      setError("Network error while connecting to admin API.");
    } finally {
      setLoading(false);
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminKey.trim()) return;
    await fetchEnquiries(adminKey.trim());
  };

  const updateStatus = async (
    type: "appointment" | "contact",
    id: string,
    status: string
  ) => {
    setError(null);
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey.trim(),
        },
        body: JSON.stringify({ type, id, status }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.message || "Unable to update status.");
        return;
      }
      await fetchEnquiries(adminKey.trim());
    } catch {
      setError("Failed to update status.");
    }
  };

  return (
    <div className="celestial-backdrop py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-semibold text-[#F5EFE2]">
              Enquiries & Appointments (SQLite)
            </h1>
            <p className="mt-1 text-sm text-[#BFB5A1]">
              Protected practice view for reviewing stored consultation and contact requests.
            </p>
          </div>
          {unlocked && (
            <button
              type="button"
              onClick={() => fetchEnquiries(adminKey.trim())}
              disabled={loading}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D4AF37]/40 px-4 py-2 text-xs font-medium text-[#F2D57E] hover:bg-[#D4AF37]/10"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
          )}
        </div>

        {error && (
          <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-red-500/40 bg-red-950/35 p-4 text-sm text-red-200">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {!unlocked ? (
          <form
            onSubmit={handleUnlock}
            className="gold-card mx-auto mt-10 max-w-md rounded-2xl p-6 sm:p-8"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#080B14] text-[#D4AF37]">
              <KeyRound className="h-5 w-5" />
            </div>
            <label
              htmlFor="adminKey"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]"
            >
              Admin Access Key (ADMIN_ACCESS_KEY)
            </label>
            <input
              id="adminKey"
              type="password"
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              placeholder="Enter ADMIN_ACCESS_KEY from .env"
              className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full cursor-pointer rounded-lg bg-gradient-to-r from-[#E8C868] to-[#B08720] px-5 py-3 text-sm font-semibold text-[#06070B]"
            >
              {loading ? "Verifying..." : "Unlock Enquiries"}
            </button>
          </form>
        ) : (
          <div className="mt-10 space-y-10">
            {/* Appointments */}
            <section>
              <h2 className="font-display mb-4 text-2xl font-semibold text-[#F2D57E]">
                Appointments ({appointments.length})
              </h2>
              {appointments.length === 0 ? (
                <div className="gold-card rounded-2xl p-6 text-sm text-[#BFB5A1]">
                  No appointment records found in SQLite yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {appointments.map((apt) => (
                    <div key={apt.id} className="gold-card rounded-2xl p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="text-xs font-semibold text-[#D4AF37]">
                            {apt.referenceCode}
                          </span>
                          <h3 className="font-display text-xl font-semibold text-[#F5EFE2]">
                            {apt.fullName} · {apt.mobileNumber}
                          </h3>
                        </div>
                        <select
                          value={apt.status}
                          onChange={(e) =>
                            updateStatus("appointment", apt.id, e.target.value)
                          }
                          aria-label={`Status for ${apt.referenceCode}`}
                          className="dark-gold-input rounded-lg px-3 py-1.5 text-xs"
                        >
                          <option value="PENDING">PENDING</option>
                          <option value="CONFIRMED">CONFIRMED</option>
                          <option value="COMPLETED">COMPLETED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                      </div>
                      <div className="mt-3 grid grid-cols-1 gap-2 text-xs text-[#CFC5B1] sm:grid-cols-3">
                        <div>Service: {apt.consultationService}</div>
                        <div>
                          Birth: {apt.dateOfBirth} · {apt.birthTime} ({apt.birthPlace})
                        </div>
                        <div>
                          Preferred: {apt.preferredDate} ({apt.preferredTime})
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-[#DFD6C3]">{apt.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Contact Enquiries */}
            <section>
              <h2 className="font-display mb-4 text-2xl font-semibold text-[#F2D57E]">
                Contact Enquiries ({contacts.length})
              </h2>
              {contacts.length === 0 ? (
                <div className="gold-card rounded-2xl p-6 text-sm text-[#BFB5A1]">
                  No contact enquiries found in SQLite yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {contacts.map((c) => (
                    <div key={c.id} className="gold-card rounded-2xl p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="text-xs font-semibold text-[#D4AF37]">
                            {c.referenceCode}
                          </span>
                          <h3 className="font-display text-xl font-semibold text-[#F5EFE2]">
                            {c.fullName} · {c.mobileNumber}
                          </h3>
                        </div>
                        <select
                          value={c.status}
                          onChange={(e) => updateStatus("contact", c.id, e.target.value)}
                          aria-label={`Status for ${c.referenceCode}`}
                          className="dark-gold-input rounded-lg px-3 py-1.5 text-xs"
                        >
                          <option value="NEW">NEW</option>
                          <option value="REVIEWED">REVIEWED</option>
                          <option value="REPLIED">REPLIED</option>
                        </select>
                      </div>
                      <div className="mt-2 text-xs font-medium text-[#E5C76B]">
                        Subject: {c.subject}
                      </div>
                      <p className="mt-2 text-sm text-[#DFD6C3]">{c.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
