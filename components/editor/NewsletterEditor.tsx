"use client";

import { useRef, useState } from "react";
import { TitleInput } from "./TitleInput";
import { BodyTextarea } from "./BodyTextarea";
import { SuggestSubjectsButton } from "./SuggestSubjectsButton";
import { ImproveToolbar } from "./ImproveToolbar";
import styles from "./NewsletterEditor.module.css";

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
    <div className={styles.editor}>
      <TitleInput value={title} onChange={setTitle} />
      <SuggestSubjectsButton newsletterBody={body} onSelect={setTitle} />

      <div className={styles.bodySection}>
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
    </div>
  );
}
