// Chat assistant — floating button and chat window

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, Send, X } from 'lucide-react'
import { QUICK, answerFor, replyFor, trackText } from '../constants/botReplies'
import { trackComplaint } from '../services/botApi'

const WELCOME = { from: 'bot', text: 'أهلًا بك في صوت المواطن، كيف أقدر أساعدك؟', quick: true }
const OFFLINE = 'تعذّر الاتصال الآن، حاول بعد قليل.'

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([WELCOME])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const listRef = useRef(null)

  // Keep the newest message in view
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, open])

  const add = (message) => setMessages((list) => [...list, message])

  async function respond(reply) {
    if (reply.intent !== 'track') {
      add({ from: 'bot', text: reply.text, link: reply.link, quick: reply.intent === 'fallback' })
      return
    }
    setBusy(true)
    try {
      add({ from: 'bot', ...trackText(reply.id, await trackComplaint(reply.id)) })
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
    add({ from: 'user', text: item.label })
    respond(answerFor(item.intent))
  }

  return (
    <div className="fixed end-4 bottom-4 z-40 flex flex-col items-end gap-3 md:end-6 md:bottom-6">
      {open && (
        <section
          aria-label="مساعد صوت المواطن"
          className="flex h-[30rem] max-h-[calc(100dvh-7rem)] w-[22rem] max-w-[calc(100vw-2rem)] animate-fade flex-col overflow-hidden rounded-modal bg-white shadow-modal ring-1 ring-line motion-reduce:animate-none"
        >
          <header className="flex items-center justify-between bg-forest-700 px-4 py-3 text-white">
            <b className="text-h4">مساعد صوت المواطن</b>
            <button type="button" onClick={() => setOpen(false)} aria-label="إغلاق" className="rounded-btn-sm p-1 hover:bg-white/10">
              <X size={18} />
            </button>
          </header>

          <div ref={listRef} aria-live="polite" className="flex flex-1 flex-col gap-2 overflow-y-auto bg-page p-3">
            {messages.map((message, index) => (
              <div key={index} className={`flex flex-col gap-2 ${message.from === 'user' ? 'items-end' : 'items-start'}`}>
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
                        className="rounded-full border border-wheat-400 bg-white px-3 py-1 text-label text-forest-700 hover:bg-wheat-50"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {busy && <p className="text-label text-placeholder">يكتب…</p>}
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
