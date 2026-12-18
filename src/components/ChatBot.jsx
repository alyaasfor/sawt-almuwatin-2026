// Chat assistant — floating button and chat window

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bot, MessageCircle, Send, X } from 'lucide-react'
import { QUICK, answerFor, replyFor, trackText } from '../constants/botReplies'
import { trackComplaint } from '../services/botApi'

const WELCOME = {
  from: 'bot',
  text: 'أهلًا بك 👋 أنا مساعد صوت المواطن الذكي.\nأساعدك تتابع شكواك، وأعرّفك بخطوات التقديم والاعتراض. كيف أقدر أساعدك اليوم؟',
  quick: true,
}
const OFFLINE = 'تعذّر الاتصال الآن، حاول بعد قليل.'

// A short pause before each reply, so the assistant feels like it is typing
const TYPING_MS = 700
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([WELCOME])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const listRef = useRef(null)

  // Keep the newest message in view
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy, open])

  const add = (message) => setMessages((list) => [...list, message])

  async function respond(reply) {
    setBusy(true)
    try {
      if (reply.intent === 'track') {
        const [complaint] = await Promise.all([trackComplaint(reply.id), wait(TYPING_MS)])
        add({ from: 'bot', ...trackText(reply.id, complaint) })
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
    respond(replyFor(value))
  }

  function choose(item) {
    if (busy) return
    add({ from: 'user', text: item.label })
    respond(answerFor(item.intent))
  }

  return (
    <div className="fixed end-4 bottom-4 z-40 flex flex-col items-end gap-3 md:end-6 md:bottom-6">
      {open && (
        <section
          aria-label="مساعد صوت المواطن الذكي"
          className="flex h-[30rem] max-h-[calc(100dvh-7rem)] w-[22rem] max-w-[calc(100vw-2rem)] animate-fade flex-col overflow-hidden rounded-modal bg-white shadow-modal ring-1 ring-line motion-reduce:animate-none"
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
            <button type="button" onClick={() => setOpen(false)} aria-label="إغلاق" className="rounded-btn-sm p-1 hover:bg-white/10">
              <X size={18} />
            </button>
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
                    {QUICK.map((item) => (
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

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'إغلاق المساعد' : 'فتح المساعد'}
        aria-expanded={open}
        className="flex size-14 items-center justify-center rounded-full bg-forest-700 text-white shadow-float outline-none hover:bg-forest-900 focus-visible:shadow-focus"
      >
        {open ? <X size={24} /> : <MessageCircle size={26} />}
      </button>
    </div>
  )
}
