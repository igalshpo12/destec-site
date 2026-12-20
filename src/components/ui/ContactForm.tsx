'use client';
import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { getAttribution, trackEvent, trackMeta } from '@/lib/analytics';

type Status = 'idle' | 'loading' | 'success' | 'error';

export type QuoteProduct = { itemNumber: string; name: string; id: string };

export default function ContactForm({ product = null }: { product?: QuoteProduct | null }) {
  const [status, setStatus] = useState<Status>('idle');
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    message: product ? `אשמח לקבל הצעת מחיר וזמינות עבור ${product.name}${product.itemNumber ? ` (מק״ט ${product.itemNumber})` : ''}.` : '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    // Shared id so the browser pixel + server-side CAPI Lead dedupe to one event.
    const eventId =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `lead_${Date.now()}`;
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, attribution: getAttribution(), eventId, source: product ? 'quote' : 'contact', product }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setFormData({ name: '', company: '', phone: '', email: '', message: '' });
      // Conversion signals (no-op until the visitor has opted into tracking).
      trackEvent('contact_form_submit', { form: 'contact' });
      trackMeta('Lead', { content_name: 'contact_form' }, eventId);
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div dir="rtl" className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
        <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-green-800 mb-2">הטופס נשלח בהצלחה!</h3>
        <p className="text-green-600 text-sm">נחזור אליך תוך יום עסקים.</p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-5 text-sm text-green-700 underline hover:no-underline"
        >
          שליחת פנייה נוספת
        </button>
      </div>
    );
  }

  return (
    <form
      dir="rtl"
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4"
      noValidate
    >
      <h2 className="text-xl font-bold text-[#1a2b4a] mb-2">שליחת פנייה</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            שם מלא <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="ישראל ישראלי"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e90ff] focus:border-transparent placeholder:text-gray-300"
          />
        </div>

        {/* Company */}
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
            מרפאה / מוסד
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={formData.company}
            onChange={handleChange}
            placeholder="שם הקליניקה"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e90ff] focus:border-transparent placeholder:text-gray-300"
          />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            טלפון <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="050-0000000"
            dir="ltr"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e90ff] focus:border-transparent placeholder:text-gray-300"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            אימייל
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="name@clinic.co.il"
            dir="ltr"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e90ff] focus:border-transparent placeholder:text-gray-300"
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          הודעה <span className="text-red-500">*</span>
        </label>
        {product && (
          <div className="flex items-center gap-2 text-sm rounded-xl px-4 py-3" style={{ background: '#fff7ed', border: '1px solid #fed7aa', color: '#9a3412' }} data-testid="quote-product">
            <span className="font-semibold">בקשת הצעת מחיר:</span>
            <span className="truncate">{product.name}</span>
            {product.itemNumber && <span className="text-xs font-mono" dir="ltr">{product.itemNumber}</span>}
          </div>
        )}
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="כתוב את פנייתך כאן..."
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e90ff] focus:border-transparent placeholder:text-gray-300 resize-none"
        />
      </div>

      {/* Error */}
      {status === 'error' && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-100 rounded-xl px-4 py-3">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>שגיאה בשליחה — נסה שוב בעוד כמה דקות</span>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full flex items-center justify-center gap-2 bg-[#1a2b4a] hover:bg-[#243d6b] disabled:opacity-60 text-white font-semibold px-6 py-3.5 rounded-xl transition-all"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>שולח...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>שליחת פנייה</span>
          </>
        )}
      </button>
    </form>
  );
}
