'use client';

import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarDays,
  Check,
  Clock3,
  Eye,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  RefreshCw,
  X,
} from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

type BookingStatus = 'pending' | 'confirmed' | 'declined';
type DashboardView = 'bookings' | 'contacts';
type StatusFilter = 'all' | BookingStatus;

interface BookingRequest {
  id: string;
  consultationType: string;
  date: string;
  time: string;
  timezone: string;
  name: string;
  email: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

const statusOrder: BookingStatus[] = ['pending', 'confirmed', 'declined'];

function isBookingStatus(value: unknown): value is BookingStatus {
  return typeof value === 'string' && statusOrder.includes(value as BookingStatus);
}

function formatDate(value: string, language: string) {
  const locale = language === 'ar' ? 'ar-DZ' : language === 'fr' ? 'fr-FR' : 'en-GB';
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(date);
}

function formatDateTime(value: string, language: string) {
  const locale = language === 'ar' ? 'ar-DZ' : language === 'fr' ? 'fr-FR' : 'en-GB';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}

export default function AdminDashboard() {
  const { language } = useLanguage();
  const locale = language === 'ar' ? 'ar' : language === 'fr' ? 'fr' : 'en';
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [view, setView] = useState<DashboardView>('bookings');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [expandedBooking, setExpandedBooking] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [dataError, setDataError] = useState('');

  const labels = {
    title: { en: 'Admin Dashboard', fr: 'Tableau de bord', ar: 'لوحة الإدارة' }[locale],
    subtitle: { en: 'Booking and contact operations', fr: 'Gestion des réservations et messages', ar: 'إدارة الحجوزات والرسائل' }[locale],
    password: { en: 'Admin password', fr: 'Mot de passe admin', ar: 'كلمة مرور الإدارة' }[locale],
    login: { en: 'Sign in', fr: 'Se connecter', ar: 'تسجيل الدخول' }[locale],
    signingIn: { en: 'Signing in…', fr: 'Connexion…', ar: 'جارٍ تسجيل الدخول…' }[locale],
    wrongPassword: { en: 'The password was not accepted.', fr: 'Le mot de passe est incorrect.', ar: 'كلمة المرور غير صحيحة.' }[locale],
    serverError: { en: 'The admin service is unavailable. Check the server configuration.', fr: 'Le service admin est indisponible. Vérifiez la configuration du serveur.', ar: 'خدمة الإدارة غير متاحة. تحقق من إعدادات الخادم.' }[locale],
    bookings: { en: 'Bookings', fr: 'Réservations', ar: 'الحجوزات' }[locale],
    messages: { en: 'Messages', fr: 'Messages', ar: 'الرسائل' }[locale],
    refresh: { en: 'Refresh', fr: 'Actualiser', ar: 'تحديث' }[locale],
    logout: { en: 'Log out', fr: 'Déconnexion', ar: 'تسجيل الخروج' }[locale],
    total: { en: 'Total requests', fr: 'Demandes totales', ar: 'إجمالي الطلبات' }[locale],
    pending: { en: 'Pending', fr: 'En attente', ar: 'قيد الانتظار' }[locale],
    confirmed: { en: 'Confirmed', fr: 'Confirmées', ar: 'مؤكدة' }[locale],
    declined: { en: 'Declined', fr: 'Refusées', ar: 'مرفوضة' }[locale],
    all: { en: 'All', fr: 'Toutes', ar: 'الكل' }[locale],
    noBookings: { en: 'No booking requests match this filter.', fr: 'Aucune réservation ne correspond à ce filtre.', ar: 'لا توجد حجوزات تطابق هذا الفلتر.' }[locale],
    noMessages: { en: 'No contact messages yet.', fr: 'Aucun message pour le moment.', ar: 'لا توجد رسائل بعد.' }[locale],
    confirm: { en: 'Confirm', fr: 'Confirmer', ar: 'تأكيد' }[locale],
    decline: { en: 'Decline', fr: 'Refuse', ar: 'رفض' }[locale],
    reopen: { en: 'Reopen', fr: 'Rouvrir', ar: 'إعادة الفتح' }[locale],
    details: { en: 'View details', fr: 'Voir les détails', ar: 'عرض التفاصيل' }[locale],
    requested: { en: 'Requested', fr: 'Demandée', ar: 'تاريخ الطلب' }[locale],
    timezone: { en: 'Timezone', fr: 'Fuseau horaire', ar: 'المنطقة الزمنية' }[locale],
    contact: { en: 'Contact', fr: 'Contact', ar: 'التواصل' }[locale],
    subject: { en: 'Subject', fr: 'Sujet', ar: 'الموضوع' }[locale],
    date: { en: 'Date', fr: 'Date', ar: 'التاريخ' }[locale],
    name: { en: 'Name', fr: 'Nom', ar: 'الاسم' }[locale],
    email: { en: 'Email', fr: 'Email', ar: 'البريد الإلكتروني' }[locale],
    statusUpdateFailed: { en: 'The status could not be updated.', fr: 'Le statut n’a pas pu être mis à jour.', ar: 'تعذر تحديث الحالة.' }[locale],
    loading: { en: 'Loading…', fr: 'Chargement…', ar: 'جارٍ التحميل…' }[locale],
  };

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setDataError('');

    const [bookingResult, submissionResult] = await Promise.allSettled([
      fetch('/api/admin/bookings?status=all', { cache: 'no-store' }),
      fetch('/api/admin/submissions', { cache: 'no-store' }),
    ]);

    let failed = false;

    if (bookingResult.status === 'fulfilled') {
      const response = bookingResult.value;
      const body = (await response.json().catch(() => null)) as BookingRequest[] | { error?: string } | null;
      if (response.ok && Array.isArray(body)) {
        setBookings(body.filter((booking) => isBookingStatus(booking.status)));
      } else {
        failed = true;
      }
    } else {
      failed = true;
    }

    if (submissionResult.status === 'fulfilled') {
      const response = submissionResult.value;
      const body = (await response.json().catch(() => null)) as ContactSubmission[] | null;
      if (response.ok && Array.isArray(body)) {
        setSubmissions(body);
      } else {
        failed = true;
      }
    } else {
      failed = true;
    }

    if (failed) setDataError(labels.serverError);
    setLoading(false);
  }, [labels.serverError]);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth', { cache: 'no-store' })
      .then((response) => response.json())
      .then((body: { authenticated?: boolean }) => {
        if (active) setIsAuthenticated(body.authenticated === true);
      })
      .catch(() => {
        if (active) setLoginError(labels.serverError);
      })
      .finally(() => {
        if (active) setIsCheckingSession(false);
      });

    return () => {
      active = false;
    };
  }, [labels.serverError]);

  useEffect(() => {
    if (isAuthenticated) fetchDashboardData();
  }, [fetchDashboardData, isAuthenticated]);

  const bookingCounts = useMemo(
    () => ({
      total: bookings.length,
      pending: bookings.filter((booking) => booking.status === 'pending').length,
      confirmed: bookings.filter((booking) => booking.status === 'confirmed').length,
      declined: bookings.filter((booking) => booking.status === 'declined').length,
    }),
    [bookings]
  );

  const filteredBookings = useMemo(
    () => statusFilter === 'all' ? bookings : bookings.filter((booking) => booking.status === statusFilter),
    [bookings, statusFilter]
  );

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthBusy(true);
    setLoginError('');

    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        setLoginError(response.status === 401 ? labels.wrongPassword : labels.serverError);
        setPassword('');
        return;
      }

      setPassword('');
      setIsAuthenticated(true);
    } catch {
      setLoginError(labels.serverError);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' }).catch(() => undefined);
    setIsAuthenticated(false);
    setBookings([]);
    setSubmissions([]);
  };

  const updateBookingStatus = async (id: string, status: BookingStatus) => {
    setUpdatingId(id);
    setDataError('');

    try {
      const response = await fetch(`/api/admin/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const body = (await response.json().catch(() => null)) as BookingRequest | { error?: string } | null;

      if (!response.ok || !body || !('id' in body)) {
        setDataError(labels.statusUpdateFailed);
        return;
      }

      setBookings((current) => current.map((booking) => booking.id === id ? { ...booking, status: body.status } : booking));
    } catch {
      setDataError(labels.statusUpdateFailed);
    } finally {
      setUpdatingId(null);
    }
  };

  if (isCheckingSession) {
    return <div className="min-h-[70vh] flex items-center justify-center text-sm text-gray-400">{labels.loading}</div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-8 w-full max-w-sm text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-amber-500/20 flex items-center justify-center mx-auto mb-6 border border-cyan-500/30">
            <Lock size={28} className="text-cyan-400" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-extrabold text-white mb-2">{labels.title}</h1>
          <p className="text-sm text-gray-400 mb-6">{labels.subtitle}</p>
          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <label htmlFor="admin-password" className="sr-only">{labels.password}</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={labels.password}
              autoComplete="current-password"
              required
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-gray-500 focus:border-cyan-500/50 focus:outline-none"
            />
            {loginError && <p role="alert" className="text-sm text-rose-300">{loginError}</p>}
            <button type="submit" disabled={authBusy} className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold hover:from-cyan-400 hover:to-cyan-500 disabled:opacity-60 transition-all">
              {authBusy ? labels.signingIn : labels.login}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  const statusLabel = (status: BookingStatus) => labels[status];
  const statusClass = (status: BookingStatus) => status === 'confirmed'
    ? 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20'
    : status === 'declined'
      ? 'bg-rose-400/10 text-rose-300 border-rose-400/20'
      : 'bg-amber-400/10 text-amber-300 border-amber-400/20';

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-cyan-400 mb-2">Owner workspace</p>
          <h1 className="text-3xl font-extrabold dark:text-white text-gray-900">{labels.title}</h1>
          <p className="dark:text-gray-400 text-gray-500 text-sm mt-1">{labels.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={fetchDashboardData} disabled={loading} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm font-medium hover:bg-white/10 disabled:opacity-60 transition-all">
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} aria-hidden="true" />
            {labels.refresh}
          </button>
          <button type="button" onClick={handleLogout} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm font-medium hover:bg-white/10 transition-all">
            <LogOut size={15} aria-hidden="true" />
            {labels.logout}
          </button>
        </div>
      </header>

      {dataError && <div role="alert" className="mb-6 rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">{dataError}</div>}

      <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Admin sections">
        {([['bookings', labels.bookings, CalendarDays], ['contacts', labels.messages, MessageSquare]] as const).map(([key, label, Icon]) => (
          <button key={key} type="button" role="tab" aria-selected={view === key} onClick={() => setView(key)} className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${view === key ? 'bg-cyan-400 text-slate-950' : 'bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10'}`}>
            <Icon size={15} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {view === 'bookings' ? (
        <>
          <section aria-label="Booking summary" className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {([['total', labels.total, bookingCounts.total, 'text-cyan-300'], ['pending', labels.pending, bookingCounts.pending, 'text-amber-300'], ['confirmed', labels.confirmed, bookingCounts.confirmed, 'text-emerald-300'], ['declined', labels.declined, bookingCounts.declined, 'text-rose-300']] as const).map(([key, label, count, color]) => (
              <div key={key} className="glass-card rounded-2xl p-5">
                <p className="text-xs text-gray-400 mb-2">{label}</p>
                <p className={`text-3xl font-extrabold ${color}`}>{count}</p>
              </div>
            ))}
          </section>

          <section className="glass-card rounded-2xl overflow-hidden" aria-labelledby="booking-requests-heading">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div>
                <h2 id="booking-requests-heading" className="text-white font-bold">{labels.bookings}</h2>
                <p className="text-xs text-gray-500 mt-1">Review requests and keep the status current.</p>
              </div>
              <div className="flex flex-wrap gap-2" aria-label="Booking status filter">
                {(['all', ...statusOrder] as StatusFilter[]).map((status) => (
                  <button key={status} type="button" onClick={() => setStatusFilter(status)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${statusFilter === status ? 'bg-white/15 text-white' : 'text-gray-500 hover:text-gray-300'}`}>
                    {status === 'all' ? labels.all : statusLabel(status)}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="p-10 text-center text-gray-400">{labels.loading}</div>
            ) : filteredBookings.length === 0 ? (
              <div className="p-10 text-center text-gray-400">{labels.noBookings}</div>
            ) : (
              <div className="divide-y divide-white/5">
                {filteredBookings.map((booking) => {
                  const expanded = expandedBooking === booking.id;
                  return (
                    <motion.article key={booking.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-5 hover:bg-white/[0.02] transition-colors">
                      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                        <button type="button" onClick={() => setExpandedBooking(expanded ? null : booking.id)} aria-expanded={expanded} className="flex-1 min-w-0 text-left focus:outline-none">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className={`px-2 py-1 rounded-md border text-[11px] font-semibold uppercase tracking-wide ${statusClass(booking.status)}`}>{statusLabel(booking.status)}</span>
                            <span className="text-xs text-gray-500 capitalize">{booking.consultationType} consultation</span>
                          </div>
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
                            <p className="text-white font-semibold">{booking.name}</p>
                            <p className="text-sm text-gray-400">{booking.email}</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-gray-500">
                            <span className="inline-flex items-center gap-1.5"><CalendarDays size={13} aria-hidden="true" />{formatDate(booking.date, language)}</span>
                            <span className="inline-flex items-center gap-1.5"><Clock3 size={13} aria-hidden="true" />{booking.time} · {booking.timezone}</span>
                          </div>
                        </button>

                        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                          {booking.status !== 'confirmed' && <button type="button" onClick={() => updateBookingStatus(booking.id, 'confirmed')} disabled={updatingId === booking.id} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 text-xs font-semibold hover:bg-emerald-400/20 disabled:opacity-50"><Check size={13} aria-hidden="true" />{labels.confirm}</button>}
                          {booking.status !== 'declined' && <button type="button" onClick={() => updateBookingStatus(booking.id, 'declined')} disabled={updatingId === booking.id} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-rose-400/10 border border-rose-400/20 text-rose-300 text-xs font-semibold hover:bg-rose-400/20 disabled:opacity-50"><X size={13} aria-hidden="true" />{labels.decline}</button>}
                          <button type="button" onClick={() => setExpandedBooking(expanded ? null : booking.id)} aria-label={`${labels.details}: ${booking.name}`} className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-colors"><Eye size={15} aria-hidden="true" /></button>
                        </div>
                      </div>

                      {expanded && (
                        <div className="mt-4 rounded-xl bg-black/10 border border-white/5 p-4 grid sm:grid-cols-2 gap-3 text-sm">
                          <p className="text-gray-400"><span className="text-gray-500">{labels.requested}: </span>{formatDateTime(booking.createdAt, language)}</p>
                          <p className="text-gray-400"><span className="text-gray-500">{labels.timezone}: </span>{booking.timezone}</p>
                          <a href={`mailto:${booking.email}`} className="inline-flex items-center gap-2 text-cyan-300 hover:text-cyan-200"><Mail size={14} aria-hidden="true" />{labels.contact}: {booking.email}</a>
                        </div>
                      )}
                    </motion.article>
                  );
                })}
              </div>
            )}
          </section>
        </>
      ) : (
        <section className="glass-card rounded-2xl overflow-hidden" aria-labelledby="contact-messages-heading">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 id="contact-messages-heading" className="text-white font-bold">{labels.messages}</h2>
          </div>
          {loading ? (
            <div className="p-10 text-center text-gray-400">{labels.loading}</div>
          ) : submissions.length === 0 ? (
            <div className="p-10 text-center text-gray-400">{labels.noMessages}</div>
          ) : (
            <div className="divide-y divide-white/5">
              {submissions.map((submission) => (
                <article key={submission.id} className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <h3 className="text-white font-semibold">{submission.name}</h3>
                      <a href={`mailto:${submission.email}`} className="text-sm text-cyan-300 hover:text-cyan-200">{submission.email}</a>
                    </div>
                    <time className="text-xs text-gray-500">{formatDateTime(submission.createdAt, language)}</time>
                  </div>
                  <p className="text-xs uppercase tracking-wide text-gray-500 mt-4 mb-2">{labels.subject}: {submission.subject}</p>
                  <p className="text-sm leading-relaxed text-gray-300 whitespace-pre-wrap">{submission.message}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
