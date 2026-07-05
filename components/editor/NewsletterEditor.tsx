"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TitleInput } from "./TitleInput";
import { BodyTextarea } from "./BodyTextarea";
import { SuggestSubjectsButton } from "./SuggestSubjectsButton";
import { ImproveToolbar } from "./ImproveToolbar";

type Selection = {
  start: number;
  end: number;
  text: string;
};

export function NewsletterEditor() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [selection, setSelection] = useState<Selection | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const shouldReduceMotion = useReducedMotion();

  function handleSelectionChange() {
    const el = textareaRef.current;
    if (!el) return;
    const { selectionStart, selectionEnd } = el;
    if (selectionStart === selectionEnd) {
      setSelection(null);
      return;
    }
    setSelection({
      start: selectionStart,
      end: selectionEnd,
      text: body.slice(selectionStart, selectionEnd),
    });
  }

  function handleApplyRewrite(rewrite: string) {
    if (!selection) return;
    const newBody =
      body.slice(0, selection.start) + rewrite + body.slice(selection.end);
    const cursor = selection.start + rewrite.length;
    setBody(newBody);
    setSelection(null);

    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(cursor, cursor);
    });
  }

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.24, ease: "easeOut" }}
      className="flex min-w-0 flex-1 flex-col gap-4 rounded-xl2 border border-border bg-surface p-6 shadow-card"
    >
      <TitleInput value={title} onChange={setTitle} />
      <SuggestSubjectsButton newsletterBody={body} onSelect={setTitle} />

      <div className="flex flex-col gap-2">
        <ImproveToolbar
          selectedText={selection?.text ?? null}
          onApply={handleApplyRewrite}
        />
        <BodyTextarea
          ref={textareaRef}
          value={body}
          onChange={setBody}
          onSelectionChange={handleSelectionChange}
        />
      </div>
    </motion.div>
  );
}
