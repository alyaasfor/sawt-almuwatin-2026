// Chat assistant — floating button, greeting, and the chat window in the brand style

import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CalendarDays, MessageCircleQuestion, RotateCcw, SendHorizontal, Sparkles, X } from 'lucide-react'
import { MENU, QUICK, adminText, answerFor, citizenOpenText, officerText, questionOf, replyFor, say, trackText } from '../constants/botReplies'
import { getAdminSummary, getCitizenOpen, getOfficerSummary, trackComplaint } from '../services/botApi'
import { formatDate } from '../utils/formatDate'
import { StatusBadge } from './Badges'
import { PATTERN } from './styles'
import logoMark from '../assets/images/logo-mark.png'

// What the assistant offers each role, after the greeting; public = not logged in
const INTRO = {
  public: 'أساعدك تتابع شكواك، وأعرّفك بكل خطوة في المنصة. كيف أقدر أساعدك اليوم؟',
  citizen: 'أقدر أعرض لك شكاواك المفتوحة، أو أجاوبك عن التقديم والاعتراض وأي سؤال.',
  officer: 'أعرض لك شكاواك المسندة والمتأخرة منها، لتعرف من وين تبدأ.',
  admin: 'أعطيك ملخص النظام اليوم بضغطة، وأجاوبك عن الإسناد والاعتراضات وكل الصفحات.',
}
const HINT = {
  public: 'اسألني عن شكواك أو عن أي خطوة',
  citizen: 'اسألني عن شكاواك المفتوحة',
  officer: 'اسألني: شو عندي اليوم؟',
  admin: 'اسألني عن ملخص اليوم',
}
const OFFLINE = 'تعذّر الاتصال الآن 😕 حاول بعد قليل.'
const MENU_TEXT = 'هذه كل الأسئلة اللي بجاوب عنها ✨ اختار اللي بدك:'

// Good morning or evening by the hour, with the first name when logged in
function welcome(role, name) {
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'صباح الخير ☀️' : hour < 18 ? 'مساء الخير 🌤️' : 'مساء الخير 🌙'
  return `${greeting}${name ? ` يا ${name}` : ''}\nأنا مساعد صوت المواطن الذكي ✨\n${INTRO[role]}`
}

// Replies built from the logged-in user's data
const LOADERS = {
  'my-open': (user) => getCitizenOpen(user.id).then(citizenOpenText),
  'officer-today': (user) => getOfficerSummary(user.id).then(officerText),
  'admin-daily': () => getAdminSummary().then(adminText),
}

// A short pause before each reply, so the assistant feels like it is typing
const TYPING_MS = 700
// Length of the closing animation (animate-chat-out)
const CLOSE_MS = 160
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// The conversation is kept for this visit, so a page reload does not lose it
const MESSAGES_KEY = 'chatbot-messages'
const MAX_KEPT = 50
const now = () => new Date().toISOString()
const botMessage = (reply) => ({ from: 'bot', time: now(), ...reply })
const firstMessage = (role, name) => [botMessage({ text: welcome(role, name), quick: true })]
function savedMessages(role, name) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(`${MESSAGES_KEY}-${role}`))
    return Array.isArray(saved) && saved.length ? saved : firstMessage(role, name)
  } catch {
    return firstMessage(role, name)
  }
}

// The greeting beside the closed button: shown once per visit, a moment after the page opens
const HINT_KEY = 'chatbot-hint-seen'
const HINT_DELAY_MS = 1500
const hintSeen = () => {
  try {
    return sessionStorage.getItem(HINT_KEY) === '1'
  } catch {
    return false
  }
}

const CHIP =
  'rounded-full border border-wheat-400 bg-white px-3 py-1.5 text-label text-forest-700 transition hover:-translate-y-px hover:border-wheat-600 hover:glow-gold active:scale-95 disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none'
const MOTION = 'animate-msg-in motion-reduce:animate-none'
const BUBBLE = 'rounded-card rounded-ss-check bg-white px-3.5 py-2.5 text-body whitespace-pre-line text-ink shadow-auth ring-1 ring-line'

// A light that passes over special content now and then
function Shine() {
  return <span aria-hidden="true" className="pointer-events-none absolute inset-0 animate-shine shine-light opacity-60 motion-reduce:hidden" />
}

// The municipality mark in a gold-ringed circle; hidden keeps the space under a run of bot messages
function Avatar({ hidden = false }) {
  return (
    <span className={`flex size-8 shrink-0 items-center justify-center rounded-full bg-white ring-2 ring-wheat-200 ${hidden ? 'invisible' : ''}`}>
      <img src={logoMark} alt="" className="size-6" />
    </span>
  )
}

function TypingDots() {
  return (
    <div role="status" aria-label="المساعد يكتب" className={`flex items-end gap-2 ${MOTION}`}>
      <Avatar />
      <div className={`flex gap-1 px-4 py-3.5 ${BUBBLE}`}>
        {[0, 160, 320].map((delay) => (
          <span key={delay} style={{ animationDelay: `${delay}ms` }} className="size-2 animate-typing rounded-full chat-leaf motion-reduce:animate-none" />
        ))}
      </div>
    </div>
  )
}

// A tracked complaint as a card with its status color
function ComplaintCard({ card }) {
  return (
    <div className="relative flex flex-col gap-1.5 overflow-hidden rounded-card bg-white p-3.5 glow-gold">
      <Shine />
      <div className="flex items-center justify-between gap-2">
        <span className="text-caption font-medium text-wheat-800">{card.id}</span>
        <StatusBadge status={card.status} />
      </div>
      <b className="text-h4 text-forest-700">{card.title}</b>
      <span className="flex items-center gap-1 text-caption text-ink-2">
        <CalendarDays size={13} />
        قُدّمت في {card.date}
      </span>
    </div>
  )
}

// Numbers in gold-lit tiles; a late count turns umber
function StatTiles({ stats }) {
  return (
    <div className="relative grid grid-cols-2 gap-2 overflow-hidden rounded-card bg-white p-2 glow-gold">
      <Shine />
      {stats.map(({ label, value, alert }) => (
        <div key={label} className={`flex flex-col items-center rounded-btn py-2 ${alert ? 'bg-umber-50 text-umber-500' : 'bg-forest-50 text-forest-700'}`}>
          <b className="text-h2">{value}</b>
          <span className="text-caption text-ink-2">{label}</span>
        </div>
      ))}
    </div>
  )
}

// Rows of complaints or departments
function ItemList({ title, items }) {
  return (
    <div className="flex flex-col gap-1.5">
      {title && <b className="text-label text-wheat-800">{title}</b>}
      {items.map((item) => (
        <div key={item.id ?? item.title} className="flex items-center justify-between gap-2 rounded-btn bg-white px-3 py-2 ring-1 ring-line">
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-table font-medium text-ink">{item.title}</span>
            {item.id && <span className="text-caption text-placeholder">{item.id}</span>}
          </div>
          {item.status ? (
            <StatusBadge status={item.status} />
          ) : (
            <span className={`shrink-0 text-caption font-medium ${item.alert ? 'text-umber-500' : 'text-forest-500'}`}>{item.note}</span>
          )}
        </div>
      ))}
    </div>
  )
}

// One message; a bot message may carry a card, numbers, a list, a link, the quick buttons, or the full question menu
function Message({ message, role, busy, grouped, onChoose, onLink }) {
  const time = message.time && formatDate(message.time, { timeStyle: 'short' })

  if (message.from === 'user') {
    return (
      <div className={`flex flex-col items-end gap-1 ${MOTION}`}>
        <p className="max-w-[80%] rounded-card rounded-se-check chat-leaf px-3.5 py-2.5 text-body whitespace-pre-line text-white shadow-float">{message.text}</p>
        {time && <span className="text-caption text-placeholder">{time}</span>}
      </div>
    )
  }

  const wide = message.menu || message.card || message.stats || message.items
  const alert = message.tone === 'alert'

  return (
    <div className={`flex items-start gap-2 ${MOTION}`}>
      <Avatar hidden={grouped} />
      <div className={`flex min-w-0 flex-col gap-2 ${wide ? 'flex-1' : 'max-w-[85%]'}`}>
        <div className={alert ? 'relative overflow-hidden rounded-card rounded-ss-check border-s-4 border-umber-500 bg-umber-50 px-3.5 py-2.5 text-body whitespace-pre-line text-umber-700 glow-umber' : BUBBLE}>
          {message.text}
          {message.menu && (
            <div className="mt-3 flex flex-col gap-3">
              {MENU[role].map(({ title, intents }) => (
                <div key={title} className="flex flex-col gap-1.5">
                  <b className="flex items-center gap-1 text-label text-wheat-800">
                    <Sparkles size={12} className="text-wheat-400" />
                    {title}
                  </b>
                  <div className="flex flex-wrap gap-1.5">
                    {intents.map((intent) => (
                      <button key={intent} type="button" disabled={busy} onClick={() => onChoose({ intent, label: questionOf(intent, role) })} className={CHIP}>
                        {questionOf(intent, role)}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {message.card && <ComplaintCard card={message.card} />}
        {message.stats && <StatTiles stats={message.stats} />}
        {message.items && <ItemList title={message.title} items={message.items} />}
        {message.link && (
          <Link
            to={message.link.to}
            onClick={onLink}
            className="flex w-fit items-center gap-1.5 rounded-full chat-leaf px-3.5 py-1.5 text-label font-medium text-white shadow-float transition hover:-translate-y-px hover:glow-gold motion-reduce:transition-none"
          >
            {message.link.label}
            <ArrowLeft size={14} />
          </Link>
        )}
        {message.quick && (
          <div className="flex flex-wrap gap-1.5">
            {QUICK[role].map((item) => (
              <button key={item.intent} type="button" disabled={busy} onClick={() => onChoose(item)} className={CHIP}>
                {item.label}
              </button>
            ))}
          </div>
        )}
        {time && <span className="text-caption text-placeholder">{time}</span>}
      </div>
    </div>
  )
}

// user = the logged-in account in the dashboards; none on the public pages
export default function ChatBot({ user = null }) {
  const role = user?.role ?? 'public'
  const name = user?.firstName
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const [messages, setMessages] = useState(() => savedMessages(role, name))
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

  // Closing plays a short animation before the window leaves the page
  function close() {
    if (!open || closing) return
    setClosing(true)
    setTimeout(() => {
      setOpen(false)
      setClosing(false)
      buttonRef.current?.focus()
    }, CLOSE_MS)
  }

  function toggle() {
    hideHint()
    if (open) close()
    else setOpen(true)
  }

  // On larger screens the cursor waits in the message box
  useEffect(() => {
    if (open && window.matchMedia('(min-width: 768px)').matches) inputRef.current?.focus()
  }, [open])

  // Esc closes the window
  const onEscape = useEffectEvent((event) => event.key === 'Escape' && close())
  useEffect(() => {
    if (!open) return
    const onKey = (event) => onEscape(event)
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
        add(botMessage(answer))
      } else {
        await wait(TYPING_MS)
        add(botMessage(reply.menu ? { text: MENU_TEXT, menu: true } : { text: say(reply), link: reply.link, quick: reply.quick, tone: reply.tone }))
      }
    } catch {
      add(botMessage({ text: OFFLINE }))
    } finally {
      setBusy(false)
    }
  }

  function send(event) {
    event.preventDefault()
    const value = text.trim()
    if (!value || busy) return
    add({ from: 'user', text: value, time: now() })
    setText('')
    respond(replyFor(value, role))
  }

  function choose(item) {
    if (busy) return
    add({ from: 'user', text: item.label, time: now() })
    respond(answerFor(item.intent, role))
  }

  function restart() {
    if (busy) return
    setMessages(firstMessage(role, name))
    inputRef.current?.focus()
  }

  // In the dashboards the phone has a bottom menu, so the button sits above it
  const place = user ? 'bottom-20' : 'bottom-4'

  return (
    <div className={`fixed end-4 z-40 flex flex-col items-end gap-3 md:end-6 md:bottom-6 ${place}`}>
      {open && (
        <section
          aria-label="مساعد صوت المواطن الذكي"
          className={`flex h-[36rem] max-h-[calc(100dvh-11rem)] w-[24rem] max-w-[calc(100vw-2rem)] origin-bottom-left flex-col overflow-hidden rounded-modal chat-day shadow-modal glow-gold motion-reduce:animate-none md:max-h-[calc(100dvh-7rem)] ${
            closing ? 'animate-chat-out' : 'animate-chat-in'
          }`}
        >
          <header className="relative overflow-hidden chat-night px-4 pt-4 pb-3.5 text-white">
            <span className={PATTERN} aria-hidden="true" />
            <Shine />
            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="relative flex size-12 items-center justify-center">
                  <span aria-hidden="true" className="absolute inset-0 animate-glow-spin rounded-full light-ring motion-reduce:animate-none" />
                  <span className="relative flex size-11 items-center justify-center rounded-full bg-white">
                    <img src={logoMark} alt="" className="size-8" />
                  </span>
                </span>
                <div>
                  <b className="flex items-center gap-1.5 text-h4">
                    مساعد صوت المواطن الذكي
                    <Sparkles size={14} className="animate-twinkle text-wheat-400 motion-reduce:animate-none" />
                  </b>
                  <span className="flex items-center gap-1.5 text-caption text-hero-text">
                    <span className="relative flex size-2">
                      <span className="absolute inset-0 animate-halo rounded-full bg-wheat-400 motion-reduce:hidden" />
                      <span className="relative size-2 rounded-full bg-wheat-400" />
                    </span>
                    متصل الآن · يرد فورًا
                  </span>
                </div>
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={restart}
                  disabled={busy}
                  aria-label="محادثة جديدة"
                  title="محادثة جديدة"
                  className="rounded-btn-sm p-1.5 transition-colors hover:bg-white/10 disabled:opacity-50 motion-reduce:transition-none"
                >
                  <RotateCcw size={16} />
                </button>
                <button type="button" onClick={close} aria-label="إغلاق" title="إغلاق (Esc)" className="rounded-btn-sm p-1.5 transition-colors hover:bg-white/10 motion-reduce:transition-none">
                  <X size={18} />
                </button>
              </div>
            </div>
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-l from-transparent via-wheat-400 to-transparent" />
          </header>

          <div ref={listRef} aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto px-3 py-4">
            {messages.map((message, index) => (
              <Message
                key={index}
                message={message}
                role={role}
                busy={busy}
                grouped={messages[index - 1]?.from === 'bot'}
                onChoose={choose}
                onLink={close}
              />
            ))}
            {busy && <TypingDots />}
          </div>

          <form onSubmit={send} className="flex flex-col gap-1.5 border-t border-line bg-white/90 px-3 pt-2.5 pb-2 backdrop-blur">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => choose({ intent: 'menu', label: 'كل الأسئلة' })}
                disabled={busy}
                aria-label="كل الأسئلة"
                title="كل الأسئلة"
                className="flex size-10 shrink-0 items-center justify-center rounded-full text-wheat-600 transition hover:bg-wheat-50 hover:text-forest-700 disabled:opacity-50 motion-reduce:transition-none"
              >
                <MessageCircleQuestion size={21} />
              </button>
              <input
                ref={inputRef}
                value={text}
                onChange={(event) => setText(event.target.value)}
                aria-label="رسالتك"
                placeholder="اكتب سؤالك أو رقم شكواك…"
                className="min-w-0 flex-1 rounded-full border border-field bg-page px-4 py-2.5 text-body outline-none transition placeholder:text-placeholder focus:border-wheat-400 focus:bg-white focus:glow-gold motion-reduce:transition-none"
              />
              <button
                type="submit"
                disabled={busy || !text.trim()}
                aria-label="إرسال"
                className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full chat-night text-white shadow-float transition hover:glow-gold active:scale-95 disabled:bg-none disabled:bg-disabled disabled:text-disabled-text disabled:shadow-none motion-reduce:transition-none"
              >
                <SendHorizontal size={18} className="-scale-x-100" />
              </button>
            </div>
            <p className="text-center text-caption text-placeholder">إجابات آلية من بلدية تادف · للطوارئ: 113 · 110 · 112</p>
          </form>
        </section>
      )}

      <div className="flex flex-col items-end gap-2">
        {hint && !open && (
          <div className={`relative flex max-w-[16rem] items-start gap-1 overflow-hidden rounded-card rounded-ee-check bg-white py-2.5 ps-3.5 pe-1 glow-gold ${MOTION}`}>
            <Shine />
            <button type="button" onClick={toggle} className="relative text-start text-label text-ink-2">
              <b className="flex items-center gap-1 text-body text-forest-700">
                أهلًا 👋 أنا مساعدك الذكي
                <Sparkles size={13} className="animate-twinkle text-wheat-400 motion-reduce:animate-none" />
              </b>
              {HINT[role]}
            </button>
            <button type="button" onClick={hideHint} aria-label="إخفاء الترحيب" className="relative rounded-btn-sm p-1 text-placeholder transition-colors hover:text-ink motion-reduce:transition-none">
              <X size={14} />
            </button>
          </div>
        )}

        {open ? (
          <button
            ref={buttonRef}
            type="button"
            onClick={toggle}
            aria-label="إغلاق المساعد"
            aria-expanded="true"
            className="flex size-13 animate-fade items-center justify-center rounded-full chat-night text-white shadow-float outline-none transition hover:scale-105 hover:glow-gold focus-visible:shadow-focus active:scale-95 motion-reduce:animate-none motion-reduce:transition-none"
          >
            <X size={24} />
          </button>
        ) : (
          <button
            ref={buttonRef}
            type="button"
            onClick={toggle}
            aria-label="فتح مساعد صوت المواطن الذكي"
            aria-expanded="false"
            className="relative flex animate-fade items-center gap-2.5 overflow-hidden rounded-full chat-night py-2 ps-2 pe-5 text-white shadow-float glow-gold outline-none transition hover:-translate-y-0.5 focus-visible:shadow-focus active:scale-95 motion-reduce:animate-none motion-reduce:transition-none"
          >
            <Shine />
            <span className="relative flex size-11 shrink-0 items-center justify-center">
              <span aria-hidden="true" className="absolute inset-0 animate-glow-spin rounded-full light-ring motion-reduce:animate-none" />
              <span className="relative flex size-10 items-center justify-center rounded-full bg-white">
                <img src={logoMark} alt="" className="size-7" />
              </span>
            </span>
            <span className="relative flex flex-col text-start leading-tight">
              <b className="text-body">اسألني</b>
              <span className="text-caption text-hero-text">مساعدك الذكي</span>
            </span>
            <Sparkles size={16} className="relative animate-twinkle text-wheat-400 motion-reduce:animate-none" />
          </button>
        )}
      </div>
    </div>
  )
}
