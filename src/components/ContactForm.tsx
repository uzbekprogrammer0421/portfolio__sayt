import { useState } from "react"

const TOKEN = import.meta.env.VITE_BOT_TOKEN
const CHAT_ID = import.meta.env.VITE_CHAT_ID

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const send = async () => {
    if (!form.name.trim() || !form.message.trim()) return
    setStatus("sending")

    const text =
      `📬 *Portfolio saytdan yangi xabar!*\n\n` +
      `👤 *Ism:* ${form.name}\n` +
      `📧 *Email:* ${form.email || "ko'rsatilmagan"}\n\n` +
      `💬 *Xabar:*\n${form.message}`

    try {
      const res = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: "Markdown" }),
      })
      const data = await res.json()
      if (data.ok) {
        setStatus("ok")
        setForm({ name: "", email: "", message: "" })
      } else {
        setStatus("err")
      }
    } catch {
      setStatus("err")
    }
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
      <h3 className="font-syne font-bold text-xl text-slate-100 mb-6">Xabar yuborish</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block font-syne font-semibold text-xs text-slate-500 tracking-widest mb-1.5">
            ISM *
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ismingiz"
          />
        </div>
        <div>
          <label className="block font-syne font-semibold text-xs text-slate-500 tracking-widest mb-1.5">
            EMAIL
          </label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="email@example.com"
          />
        </div>
      </div>

      <div className="mb-5">
        <label className="block font-syne font-semibold text-xs text-slate-500 tracking-widest mb-1.5">
          XABAR *
        </label>
        <textarea
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Loyiha haqida yozing..."
        />
      </div>

      {status === "ok" && (
        <div className="px-4 py-3 rounded-lg bg-teal-400/10 border border-teal-400/30 text-teal-400 text-sm mb-4">
          ✅ Xabaringiz Telegramga yuborildi! Tez orada javob beraman.
        </div>
      )}
      {status === "err" && (
        <div className="px-4 py-3 rounded-lg bg-orange-400/10 border border-orange-400/30 text-orange-400 text-sm mb-4">
          ❌ Xatolik yuz berdi. Bot token va Chat ID ni tekshiring.
        </div>
      )}

      <button
        onClick={send}
        disabled={status === "sending"}
        className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Yuborilmoqda..." : "Yuborish →"}
      </button>
    </div>
  )
}
