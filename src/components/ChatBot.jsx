// Chat assistant — floating button, greeting, and the chat window in the brand style

import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, MessageCircleQuestion, RotateCcw, SendHorizontal, X } from 'lucide-react'
import { MENU, QUICK, adminText, answerFor, citizenOpenText, officerText, questionOf, replyFor, trackText } from '../constants/botReplies'
import { getAdminSummary, getCitizenOpen, getOfficerSummary, trackComplaint } from '../services/botApi'
import { formatDate } from '../utils/formatDate'
import { PATTERN } from './styles'
import logoMark from '../assets/images/logo-mark.png'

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
const OFFLINE = 'تعذّر الاتصال الآن، حاول بعد قليل.'
const MENU_TEXT = 'هذه كل الأسئلة التي أجيب عنها، اختر ما تريد:'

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
const firstMessage = (role) => [botMessage({ text: WELCOME[role], quick: true })]
function savedMessages(role) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(`${MESSAGES_KEY}-${role}`))
    return Array.isArray(saved) && saved.length ? saved : firstMessage(role)
  } catch {
    return firstMessage(role)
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
  'rounded-full border border-wheat-400 bg-white px-3 py-1.5 text-label text-forest-700 transition hover:border-forest-500 hover:bg-forest-50 active:scale-95 disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none'
const MOTION = 'animate-msg-in motion-reduce:animate-none'

// The municipality mark in a white circle; hidden keeps the space under a run of bot messages
function Avatar({ hidden = false }) {
  return (
    <span className={`flex size-8 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-line ${hidden ? 'invisible' : ''}`}>
      <img src={logoMark} alt="" className="size-6" />
    </span>
  )
}

function TypingDots() {
  return (
    <div role="status" aria-label="المساعد يكتب" className={`flex items-end gap-2 ${MOTION}`}>
      <Avatar />
      <div className="flex gap-1 rounded-card rounded-ss-check bg-white px-4 py-3.5 ring-1 ring-line">
        {[0, 160, 320].map((delay) => (
          <span key={delay} style={{ animationDelay: `${delay}ms` }} className="size-2 animate-typing rounded-full bg-forest-500 motion-reduce:animate-none" />
        ))}
      </div>
    </div>
  )
}

// One message; a bot message may carry a link, the quick buttons, or the full question menu
function Message({ message, role, busy, grouped, onChoose, onLink }) {
  const time = message.time && formatDate(message.time, { timeStyle: 'short' })

  if (message.from === 'user') {
    return (
      <div className={`flex flex-col items-end gap-1 ${MOTION}`}>
        <p className="max-w-[80%] rounded-card rounded-se-check bg-forest-700 px-3.5 py-2.5 text-body whitespace-pre-line text-white">{message.text}</p>
        {time && <span className="text-caption text-placeholder">{time}</span>}
      </div>
    )
  }

  return (
    <div className={`flex items-start gap-2 ${MOTION}`}>
      <Avatar hidden={grouped} />
      <div className={`flex min-w-0 flex-col gap-2 ${message.menu ? 'flex-1' : 'max-w-[85%]'}`}>
        <div className="rounded-card rounded-ss-check bg-white px-3.5 py-2.5 text-body whitespace-pre-line text-ink ring-1 ring-line">
          {message.text}
          {message.link && (
            <Link
              to={message.link.to}
              onClick={onLink}
              className="mt-2 flex w-fit items-center gap-1 rounded-btn-sm bg-forest-50 px-2.5 py-1 text-label font-medium text-forest-700 transition-colors hover:bg-forest-100 motion-reduce:transition-none"
            >
              {message.link.label}
              <ArrowLeft size={14} />
            </Link>
          )}
          {message.menu && (
            <div className="mt-3 flex flex-col gap-3">
              {MENU[role].map(({ title, intents }) => (
                <div key={title} className="flex flex-col gap-1.5">
                  <b className="text-label text-wheat-800">{title}</b>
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
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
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
        add(botMessage(reply.menu ? { text: MENU_TEXT, menu: true } : { text: reply.text, link: reply.link, quick: reply.quick }))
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
    setMessages(firstMessage(role))
    inputRef.current?.focus()
  }

  // In the dashboards the phone has a bottom menu, so the button sits above it
  const place = user ? 'bottom-20' : 'bottom-4'

  return (
    <div className={`fixed end-4 z-40 flex flex-col items-end gap-3 md:end-6 md:bottom-6 ${place}`}>
      {open && (
        <section
          aria-label="مساعد صوت المواطن الذكي"
          className={`flex h-[34rem] max-h-[calc(100dvh-11rem)] w-[23rem] max-w-[calc(100vw-2rem)] origin-bottom-left flex-col overflow-hidden rounded-modal bg-page shadow-modal ring-1 ring-line motion-reduce:animate-none md:max-h-[calc(100dvh-7rem)] ${
            closing ? 'animate-chat-out' : 'animate-chat-in'
          }`}
        >
          <header className="relative flex items-center justify-between overflow-hidden bg-forest-700 px-4 py-3.5 text-white">
            <span className={PATTERN} aria-hidden="true" />
            <div className="relative flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-white ring-2 ring-wheat-400">
                <img src={logoMark} alt="" className="size-8" />
              </span>
              <div>
                <b className="block text-h4">مساعد صوت المواطن الذكي</b>
                <span className="flex items-center gap-1.5 text-caption text-hero-text">
                  <span className="relative flex size-2">
                    <span className="absolute inset-0 animate-halo rounded-full bg-wheat-400 motion-reduce:hidden" />
                    <span className="relative size-2 rounded-full bg-wheat-400" />
                  </span>
                  متصل الآن · يرد فورًا
                </span>
              </div>
            </div>
            <div className="relative flex gap-1">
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

          <form onSubmit={send} className="flex flex-col gap-1.5 border-t border-line bg-white px-3 pt-2.5 pb-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => choose({ intent: 'menu', label: 'كل الأسئلة' })}
                disabled={busy}
                aria-label="كل الأسئلة"
                title="كل الأسئلة"
                className="flex size-10 shrink-0 items-center justify-center rounded-full text-forest-500 transition-colors hover:bg-forest-50 disabled:opacity-50 motion-reduce:transition-none"
              >
                <MessageCircleQuestion size={20} />
              </button>
              <input
                ref={inputRef}
                value={text}
                onChange={(event) => setText(event.target.value)}
                aria-label="رسالتك"
                placeholder="اكتب سؤالك أو رقم شكواك…"
                className="min-w-0 flex-1 rounded-full border border-field bg-page px-4 py-2.5 text-body outline-none transition-colors placeholder:text-placeholder focus:border-forest-500 focus:bg-white motion-reduce:transition-none"
              />
              <button
                type="submit"
                disabled={busy || !text.trim()}
                aria-label="إرسال"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest-700 text-white transition hover:bg-forest-900 active:scale-95 disabled:bg-disabled disabled:text-disabled-text motion-reduce:transition-none"
              >
                <SendHorizontal size={18} className="-scale-x-100" />
              </button>
            </div>
            <p className="text-center text-caption text-placeholder">إجابات آلية من بلدية تادف · للطوارئ: 113 · 110 · 112</p>
          </form>
        </section>
      )}

      <div className="flex items-center gap-3">
        {hint && !open && (
          <div className={`flex max-w-[15rem] items-start gap-1 rounded-card rounded-ee-check bg-white py-2.5 ps-3.5 pe-1 shadow-float ring-1 ring-line ${MOTION}`}>
            <button type="button" onClick={toggle} className="text-start text-label text-ink-2">
              <b className="block text-body text-forest-700">أهلًا 👋 أنا مساعدك الذكي</b>
              {HINT[role]}
            </button>
            <button type="button" onClick={hideHint} aria-label="إخفاء الترحيب" className="rounded-btn-sm p-1 text-placeholder transition-colors hover:text-ink motion-reduce:transition-none">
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
          className="relative flex size-15 shrink-0 items-center justify-center rounded-full bg-forest-700 text-white shadow-float ring-4 ring-white outline-none transition hover:scale-105 hover:bg-forest-900 focus-visible:shadow-focus active:scale-95 motion-reduce:transition-none"
        >
          {hint && !open && <span className="absolute inset-0 animate-halo rounded-full bg-forest-500 motion-reduce:hidden" />}
          {open ? (
            <X size={26} className="animate-fade motion-reduce:animate-none" />
          ) : (
            <span className="relative flex size-11 items-center justify-center rounded-full bg-white">
              <img src={logoMark} alt="" className="size-8" />
            </span>
          )}
          {!open && <span className="absolute -end-0.5 -top-0.5 size-4 rounded-full border-2 border-white bg-wheat-400" />}
        </button>
      </div>
    </div>
  )
}
