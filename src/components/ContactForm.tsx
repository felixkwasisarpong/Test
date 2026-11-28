import { useState, type FormEvent } from 'react';
import { sendInquiry } from '../platform/site';

export default function ContactForm({ booking }: { booking: boolean }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!String(form.get('email') ?? '').trim() && !String(form.get('phone') ?? '').trim()) {
      setError('Please provide an email address or phone number so we can reply.');
      return;
    }
    setStatus('sending');
    setError(null);
    try {
      await sendInquiry({
        name: String(form.get('name') ?? ''),
        email: String(form.get('email') ?? ''),
        phone: String(form.get('phone') ?? ''),
        message: String(form.get('message') ?? ''),
        preferredDate: booking ? String(form.get('date') ?? '') : undefined,
      });
      setStatus('sent');
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Something went wrong. Please try again.');
      setStatus('idle');
    }
  }

  if (status === 'sent') {
    return (
      <p role="status" className="mt-10 rounded-2xl bg-brand-50 p-6 text-brand-900">
        Thank you. We received your {booking ? 'request' : 'message'} and will reply soon.
      </p>
    );
  }
  const field = 'mt-2 w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-brand-600';
  return (
    <form onSubmit={submit} className="mt-10 grid gap-5">
      <label className="text-sm font-medium">
        Name
        <input name="name" required minLength={2} className={field} />
      </label>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="text-sm font-medium">
          Email
          <input name="email" type="email" className={field} />
        </label>
        <label className="text-sm font-medium">
          Phone
          <input name="phone" type="tel" className={field} />
        </label>
      </div>
      {booking ? (
        <label className="text-sm font-medium">
          Preferred date
          <input name="date" type="date" className={field} />
        </label>
      ) : null}
      <label className="text-sm font-medium">
        Message
        <textarea name="message" required minLength={5} rows={5} className={field} />
      </label>
      <label className="flex items-start gap-3 text-sm text-ink/70">
        <input type="checkbox" required className="mt-1" />I agree to be contacted about this request.
      </label>
      {error ? (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="justify-self-start rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : booking ? 'Send request' : 'Send message'}
      </button>
    </form>
  );
}
