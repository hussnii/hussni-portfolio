import { useCallback, useEffect, useRef, useState } from "react";
import AssistantLauncher from "./AssistantLauncher";
import AssistantPanel from "./AssistantPanel";
import { WELCOME_MESSAGE } from "../../lib/assistant/knowledge";
import {
  FALLBACK_NOTICES,
  askAssistant,
  askGuide,
  fetchAssistantStatus,
} from "../../lib/assistant/client";

const WELCOME = { id: "welcome", role: "assistant", content: WELCOME_MESSAGE, links: [] };

/**
 * Phase 8 — assistant widget.
 *
 * Owns the conversation. Mounted once in App so it survives navigation, but it
 * only ever renders the launcher and the panel — no portfolio section is touched.
 */
export default function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [pending, setPending] = useState(false);
  const [mode, setMode] = useState("demo");
  const [notice, setNotice] = useState(null);

  const launcherRef = useRef(null);
  const wasOpen = useRef(false);
  const counter = useRef(0);

  const nextId = () => {
    counter.current += 1;
    return `m${counter.current}`;
  };

  useEffect(() => {
    let active = true;
    fetchAssistantStatus().then((status) => {
      if (active) setMode(status);
    });
    return () => {
      active = false;
    };
  }, []);

  // Hand focus back to the launcher when the panel closes, as the drawer does.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      return undefined;
    }
    if (!wasOpen.current) return undefined;
    const timer = window.setTimeout(() => launcherRef.current?.focus(), 30);
    return () => window.clearTimeout(timer);
  }, [open]);

  const handleOpen = useCallback(() => setOpen(true), []);

  const handleMinimize = useCallback(() => setOpen(false), []);

  const handleReset = useCallback(() => {
    setMessages([WELCOME]);
    setNotice(null);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
    setMessages([WELCOME]);
    setNotice(null);
  }, []);

  const handleSend = useCallback(
    async (question) => {
      if (!question || pending) return;

      const userMessage = { id: nextId(), role: "user", content: question };
      const history = [...messages, userMessage];

      setMessages(history);
      setPending(true);
      setNotice(null);

      const result = await askAssistant(history);
      let reply;

      if (result.status === "live") {
        reply = result.reply;
        setMode("live");
      } else {
        reply = askGuide(question).reply;
        if (result.reason && result.reason !== "not_configured") {
          setNotice(FALLBACK_NOTICES[result.reason] ?? FALLBACK_NOTICES.default);
        }
      }

      setMessages((previous) => [
        ...previous,
        {
          id: nextId(),
          role: "assistant",
          content: reply.text,
          links: reply.links ?? [],
        },
      ]);
      setPending(false);
    },
    [messages, pending],
  );

  return (
    <>
      {!open && (
        <AssistantLauncher
          onOpen={handleOpen}
          hasThread={messages.length > 1}
          buttonRef={launcherRef}
        />
      )}

      {open && (
        <AssistantPanel
          mode={mode}
          messages={messages}
          pending={pending}
          notice={notice}
          onSend={handleSend}
          onReset={handleReset}
          onMinimize={handleMinimize}
          onClose={handleClose}
        />
      )}
    </>
  );
}
