import { useState } from "react";

import { submitLead } from "@/lib/api/leads.functions";

export function LeadForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await submitLead({ data: { name, email, phone, message } });
      setDone(true);
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <p className="text-[color:var(--success)] text-center py-4">شكراً! سنتواصل معك قريباً.</p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-3 max-w-md mx-auto text-start">
      <input
        required
        placeholder="الاسم"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
      />
      <input
        required
        type="email"
        placeholder="البريد"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
      />
      <input
        placeholder="الهاتف"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
      />
      <textarea
        placeholder="رسالة (اختياري)"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm resize-none"
      />
      <button
        type="submit"
        disabled={loading}
        className="rounded-xl bg-[color:var(--primary)] py-3 font-semibold text-sm disabled:opacity-50"
      >
        {loading ? "جاري الإرسال..." : "إرسال الطلب"}
      </button>
    </form>
  );
}
