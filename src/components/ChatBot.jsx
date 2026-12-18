// Chat assistant — floating button and chat window

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bot, RotateCcw, Send, X } from 'lucide-react'
import { QUICK, adminText, answerFor, citizenOpenText, officerText, replyFor, trackText } from '../constants/botReplies'
import { getAdminSummary, getCitizenOpen, getOfficerSummary, trackComplaint } from '../services/botApi'

// First message and the greeting beside the closed button, per role; public = not logged in
const WELCOME = {
  public: 'أهلًا بك 👋 أنا مساعد صوت المواطن الذكي.\nأساعدك تتابع شكواك، وأعرّفك بخطوات التقديم والاعتراض. كيف أقدر أساعدك اليوم؟',
  citizen: 'أهلًا بك 👋 أنا مساعد صوت المواطن الذكي.\nأقدر أعرض لك شكاواك المفتوحة، أو أجاوبك عن التقديم والاعتراض.',
  officer: 'أهلًا بك 👋 أنا مساعد صوت المواطن الذكي.\nأعرض لك شكاواك المسندة والمتأخرة منها، لتعرف من وين تبدأ.',
  admin: 'أهلًا بك 👋 أنا مساعد صوت المواطن الذكي.\nأعطيك ملخص اليوم عن النظام كله بضغطة.',
}
const HINT = {
  public: 'اسألني عن شكواك أو عن أي خطوة',
  citizen: 'اسألني عن شكاواك المفتوحة',
  officer: 'اسألني: شو عندي اليوم؟',
  admin: 'اسألني عن ملخص اليوم',
}

// Replies built from the logged-in user's data
const LOADERS = {
  'my-open': (user) => getCitizenOpen(user.id).then(citizenOpenText),
  'officer-today': (user) => getOfficerSummary(user.id).then(officerText),
  'admin-daily': () => getAdminSummary().then(adminText),
}
const OFFLINE = 'تعذّر الاتصال الآن، حاول بعد قليل.'

// A short pause before each reply, so the assistant feels like it is typing
const TYPING_MS = 700
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// The greeting beside the closed button: shown once per visit, a moment after the page opens
const HINT_KEY = 'chatbot-hint-seen'
const HINT_DELAY_MS = 1500
// The conversation is kept for this visit, so a page reload does not lose it
const MESSAGES_KEY = 'chatbot-messages'
const MAX_KEPT = 50
const firstMessage = (role) => [{ from: 'bot', text: WELCOME[role], quick: true }]
function savedMessages(role) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(`${MESSAGES_KEY}-${role}`))
    return Array.isArray(saved) && saved.length ? saved : firstMessage(role)
  } catch {
    return firstMessage(role)
  }
}

const hintSeen = () => {
  try {
    return sessionStorage.getItem(HINT_KEY) === '1'
  } catch {
    return false
  }
}

// user = the logged-in account in the dashboards; none on the public pages
export default function ChatBot({ user = null }) {
  const role = user?.role ?? 'public'
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(() => savedMessages(role))
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [hint, setHint] = useState(false)
  const listRef = useRef(null)
  const inputRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    if (hintSeen()) return
    const timer = setTimeout(() => setHint(true), HINT_DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  function hideHint() {
    setHint(false)
    try {
      sessionStorage.setItem(HINT_KEY, '1')
    } catch {
      // Private browsing may block storage; the greeting then shows again next visit
    }
  }

  function toggle() {
    hideHint()
    setOpen(!open)
  }

  function close() {
    setOpen(false)
    buttonRef.current?.focus()
  }

  // Esc closes the window; on larger screens the cursor waits in the message box
  useEffect(() => {
    if (!open) return
    if (window.matchMedia('(min-width: 768px)').matches) inputRef.current?.focus()
    const onKey = (event) => event.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    try {
      sessionStorage.setItem(`${MESSAGES_KEY}-${role}`, JSON.stringify(messages.slice(-MAX_KEPT)))
    } catch {
      // Storage may be blocked; the conversation then lasts until the page reloads
    }
  }, [messages, role])

  function restart() {
    if (busy) return
    setMessages(firstMessage(role))
    inputRef.current?.focus()
  }

  // Keep the newest message in view
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy, open])

  const add = (message) => setMessages((list) => [...list, message])

  async function respond(reply) {
    const load =
      reply.intent === 'track'
        ? () => trackComplaint(reply.id).then((complaint) => trackText(reply.id, complaint, role))
        : LOADERS[reply.intent] && (() => LOADERS[reply.intent](user))
    setBusy(true)
    try {
      if (load) {
        const [answer] = await Promise.all([load(), wait(TYPING_MS)])
        add({ from: 'bot', ...answer })
      } else {
        await wait(TYPING_MS)
        add({ from: 'bot', text: reply.text, link: reply.link, quick: reply.intent === 'fallback' })
      }
    } catch {
      add({ from: 'bot', text: OFFLINE })
    } finally {
      setBusy(false)
    }
  }

  function send(event) {
    event.preventDefault()
    const value = text.trim()
    if (!value || busy) return
    add({ from: 'user', text: value })
    setText('')
    respond(replyFor(value, role))
  }

  function choose(item) {
    if (busy) return
    add({ from: 'user', text: item.label })
    respond(answerFor(item.intent, role))
  }

  // In the dashboards the phone has a bottom menu, so the button sits above it
  const place = user ? 'bottom-20' : 'bottom-4'

  return (
    <div className={`fixed end-4 z-40 flex flex-col items-end gap-3 md:end-6 md:bottom-6 ${place}`}>
      {open && (
        <section
          aria-label="مساعد صوت المواطن الذكي"
          className="flex h-[30rem] max-h-[calc(100dvh-11rem)] md:max-h-[calc(100dvh-7rem)] w-[22rem] max-w-[calc(100vw-2rem)] animate-fade flex-col overflow-hidden rounded-modal bg-white shadow-modal ring-1 ring-line motion-reduce:animate-none"
        >
          <header className="flex items-center justify-between bg-forest-700 px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-wheat-400 text-forest-900">
                <Bot size={22} />
              </span>
              <div>
                <b className="block text-h4">مساعد صوت المواطن الذكي</b>
                <span className="flex items-center gap-1.5 text-caption text-white/80">
                  <span className="size-2 rounded-full bg-wheat-400" />
                  جاهز لمساعدتك
                </span>
              </div>
            </div>
            <div className="flex gap-1">
              <button type="button" onClick={restart} disabled={busy} aria-label="محادثة جديدة" title="محادثة جديدة" className="rounded-btn-sm p-1.5 hover:bg-white/10 disabled:opacity-50">
                <RotateCcw size={16} />
              </button>
              <button type="button" onClick={close} aria-label="إغلاق" title="إغلاق (Esc)" className="rounded-btn-sm p-1.5 hover:bg-white/10">
                <X size={18} />
              </button>
            </div>
          </header>

          <div ref={listRef} aria-live="polite" className="flex flex-1 flex-col gap-2 overflow-y-auto bg-page p-3">
            {messages.map((message, index) => (
              <div key={index} className={`flex animate-fade flex-col gap-2 motion-reduce:animate-none ${message.from === 'user' ? 'items-end' : 'items-start'}`}>
                <p
                  className={`max-w-[85%] rounded-card px-3 py-2 text-body whitespace-pre-line ${
                    message.from === 'user' ? 'bg-forest-500 text-white' : 'bg-white text-ink ring-1 ring-line'
                  }`}
                >
                  {message.text}
                  {message.link && (
                    <Link to={message.link.to} onClick={() => setOpen(false)} className="mt-1 block font-medium text-forest-500 underline hover:text-forest-700">
                      {message.link.label}
                    </Link>
                  )}
                </p>
                {message.quick && (
                  <div className="flex flex-wrap gap-2">
                    {QUICK[role].map((item) => (
                      <button
                        key={item.intent}
                        type="button"
                        onClick={() => choose(item)}
                        disabled={busy}
                        className="rounded-full border border-wheat-400 bg-white px-3 py-1 text-label text-forest-700 transition-colors hover:bg-wheat-50 disabled:opacity-50"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {busy && (
              <div role="status" aria-label="المساعد يكتب" className="flex w-fit animate-fade gap-1 rounded-card bg-white px-4 py-3 ring-1 ring-line">
                {[0, 150, 300].map((delay) => (
                  <span key={delay} style={{ animationDelay: `${delay}ms` }} className="size-1.5 animate-bounce rounded-full bg-forest-500 motion-reduce:animate-none" />
                ))}
              </div>
            )}
          </div>

          <form onSubmit={send} className="flex gap-2 border-t border-line p-2">
            <input
              ref={inputRef}
              value={text}
              onChange={(event) => setText(event.target.value)}
              aria-label="رسالتك"
              placeholder="اكتب سؤالك أو رقم شكواك…"
              className="min-w-0 flex-1 rounded-btn border border-field px-3 py-2 text-body outline-none placeholder:text-placeholder focus:border-forest-500"
            />
            <button
              type="submit"
              disabled={busy}
              aria-label="إرسال"
              className="rounded-btn bg-forest-700 px-3 text-white hover:bg-forest-900 disabled:bg-disabled disabled:text-disabled-text"
            >
              <Send size={18} className="-scale-x-100" />
            </button>
          </form>
        </section>
      )}

      <div className="flex items-center gap-3">
        {hint && !open && (
          <div className="flex max-w-[15rem] animate-fade items-start gap-1 rounded-card bg-white py-2 ps-3 pe-1 shadow-float ring-1 ring-line motion-reduce:animate-none">
            <button type="button" onClick={toggle} className="text-start text-label text-ink-2">
              <b className="block text-body text-forest-700">أهلًا 👋 أنا مساعدك الذكي</b>
              {HINT[role]}
            </button>
            <button type="button" onClick={hideHint} aria-label="إخفاء الترحيب" className="rounded-btn-sm p-1 text-placeholder hover:text-ink">
              <X size={14} />
            </button>
          </div>
        )}

        <button
          ref={buttonRef}
          type="button"
          onClick={toggle}
          aria-label={open ? 'إغلاق المساعد' : 'فتح مساعد صوت المواطن الذكي'}
          aria-expanded={open}
          className="relative flex size-14 shrink-0 items-center justify-center rounded-full bg-forest-700 text-white shadow-float outline-none hover:bg-forest-900 focus-visible:shadow-focus"
        >
          {hint && !open && <span className="absolute inset-0 animate-ping rounded-full bg-forest-500 opacity-30 motion-reduce:hidden" />}
          {open ? <X size={24} /> : <Bot size={28} />}
          {!open && <span className="absolute -top-0.5 -end-0.5 size-3.5 rounded-full border-2 border-white bg-wheat-400" />}
        </button>
      </div>
    </div>
  )
}
