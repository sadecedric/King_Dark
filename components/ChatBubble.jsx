'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const mdComponents = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
  ),
};

export default function ChatBubble({ sender, text, children }) {
  const isUser = sender === 'user';

  let content;
  if (isUser) {
    content = <p>{text ?? children}</p>;
  } else if (text) {
    content = (
      <div className="markdown">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
          {text}
        </ReactMarkdown>
      </div>
    );
  } else {
    content = children;
  }

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className="max-w-[80%] px-4 py-2.5 rounded-2xl text-sm shadow-sm leading-relaxed"
        style={isUser ? {
          background: 'linear-gradient(135deg, #dbeafe, #c9eafa)',
          color: '#153c64',
          border: '1px solid #b8d8f4',
          boxShadow: '0 4px 14px rgba(37,99,235,0.09)',
          borderBottomRightRadius: '4px',
        } : {
          background: 'linear-gradient(145deg, #ffffff, #f8fbff)',
          color: '#243447',
          border: '1px solid #d7e3ed',
          boxShadow: '0 3px 12px rgba(48,83,130,0.06)',
          borderBottomLeftRadius: '4px',
        }}
      >
        {content}
      </div>
    </div>
  );
}
