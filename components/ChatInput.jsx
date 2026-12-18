'use client';

import { useState } from 'react';

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
    </svg>
  );
}

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSubmit(e);
    }
  };

  const canSend = value.trim() && !disabled;

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 px-3 py-3">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Écris ton message..."
        disabled={disabled}
        className="min-w-0 flex-1 rounded-full px-4 py-2.5 text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none"
        style={{
          background: '#f4f8fe',
          color: '#1f2937',
          border: '1px solid #d7e3ed',
        }}
        onFocus={(e) => {
          e.target.style.borderColor = '#1686c5';
          e.target.style.boxShadow = '0 0 0 2px rgba(22,134,197,0.18)';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = '#d7e3ed';
          e.target.style.boxShadow = 'none';
        }}
        autoComplete="off"
      />
      <button
        type="submit"
        disabled={!canSend}
        className="shrink-0 w-10 h-10 text-white rounded-full flex items-center justify-center transition-colors shadow"
        style={{ background: canSend ? 'linear-gradient(135deg, #3679ed, #087eaf)' : '#b7c9dc', boxShadow: canSend ? '0 4px 12px #2563eb40' : 'none', cursor: canSend ? 'pointer' : 'not-allowed' }}
        aria-label="Envoyer"
      >
        <SendIcon />
      </button>
    </form>
  );
}
