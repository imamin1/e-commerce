import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { Bot, LoaderCircle, Send, Sparkles, X } from "lucide-react";
import {
  sendAssistantMessage,
  type AssistantMessage,
} from "../../services/assistantService";

interface AIChatPanelProps {
  open: boolean;
  onClose: () => void;
}

const GREETING: AssistantMessage = {
  id: "kompyar-welcome",
  role: "assistant",
  content: "سلام! چطور می‌تونم کمکتون کنم؟",
  createdAt: new Date(0).toISOString(),
};

function createMessage(role: AssistantMessage["role"], content: string): AssistantMessage {
  return {
    id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role,
    content,
    createdAt: new Date().toISOString(),
  };
}

export default function AIChatPanel({ open, onClose }: AIChatPanelProps) {
  const [messages, setMessages] = useState<AssistantMessage[]>([GREETING]);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryConversation, setRetryConversation] =
    useState<readonly AssistantMessage[] | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const sendingRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, open]);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [isSending, messages, open]);

  const requestAssistantReply = async (
    conversation: readonly AssistantMessage[],
  ) => {
    if (sendingRef.current) return;
    sendingRef.current = true;
    setIsSending(true);
    setError(null);

    const controller = new AbortController();
    try {
      const response = await sendAssistantMessage(conversation, controller.signal);
      setMessages((currentMessages) => [
        ...currentMessages,
        createMessage("assistant", response),
      ]);
      setRetryConversation(null);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "ارسال پیام با خطا روبه‌رو شد. دوباره تلاش کنید.",
      );
      setRetryConversation(conversation);
    } finally {
      sendingRef.current = false;
      setIsSending(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const content = draft.trim();
    if (!content || sendingRef.current) return;

    const userMessage = createMessage("user", content);
    const nextConversation = [...messages, userMessage];
    setMessages(nextConversation);
    setDraft("");
    void requestAssistantReply(nextConversation);
  };

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  };

  const handleRetry = () => {
    if (retryConversation) void requestAssistantReply(retryConversation);
  };

  return createPortal(
    <div
      className={`fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-sm transition-opacity duration-300 sm:items-center sm:p-5 ${
        open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
      }`}
      aria-hidden={!open}
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="kompyar-chat-title"
        className={`flex h-[min(88vh,720px)] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-slate-900 shadow-2xl shadow-black/50 transition-transform duration-300 sm:h-[min(82vh,720px)] sm:rounded-3xl ${
          open ? "translate-y-0 sm:scale-100" : "translate-y-8 sm:translate-y-2 sm:scale-[0.98]"
        }`}
        onClick={(event) => event.stopPropagation()}
        dir="rtl"
      >
        <header className="flex items-center justify-between border-b border-white/10 bg-slate-900/90 px-4 py-4 sm:px-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-200 to-amber-500 text-slate-950">
              <Bot aria-hidden="true" className="h-6 w-6" />
            </span>
            <div>
              <h2 id="kompyar-chat-title" className="font-semibold text-white">
                دستیار Kompyar
              </h2>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
                <Sparkles aria-hidden="true" className="h-3 w-3 text-primary" />
                همراه هوشمند شما
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن گفتگو"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-primary"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </header>

        <div
          className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5"
          aria-live="polite"
          aria-relevant="additions text"
        >
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-start" : "justify-end"}`}
            >
              <p
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-7 ${
                  message.role === "user"
                    ? "rounded-br-md bg-primary text-slate-950"
                    : "rounded-bl-md border border-white/10 bg-white/[0.06] text-slate-100"
                }`}
              >
                {message.content}
              </p>
            </div>
          ))}
          {isSending && (
            <div className="flex justify-end" aria-label="دستیار در حال پاسخ‌گویی">
              <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-slate-300">
                <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin text-primary" />
                در حال نوشتن…
              </div>
            </div>
          )}
          {error && (
            <div className="rounded-xl border border-rose-300/15 bg-rose-400/5 p-3 text-sm text-rose-100" role="alert">
              <p>{error}</p>
              {retryConversation && (
                <button
                  type="button"
                  onClick={handleRetry}
                  disabled={isSending}
                  className="mt-2 font-semibold text-primary underline-offset-4 hover:underline disabled:opacity-50"
                >
                  تلاش دوباره
                </button>
              )}
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <form
          className="flex items-center gap-2 border-t border-white/10 bg-slate-900/90 p-3 sm:p-4"
          onSubmit={handleSubmit}
        >
          <input
            ref={inputRef}
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="پیامتون رو بنویسید…"
            aria-label="پیام شما"
            disabled={isSending}
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-primary/60 focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
          />
          <button
            type="submit"
            aria-label="ارسال پیام"
            disabled={isSending || !draft.trim()}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-slate-950 transition hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send aria-hidden="true" className="h-4 w-4" />
          </button>
        </form>
      </section>
    </div>,
    document.body,
  );
}
