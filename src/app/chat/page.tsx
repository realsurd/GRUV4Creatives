"use client";
import React, { useEffect, useMemo, useRef, useState } from 'react';
import PageMaxWidth from '@/components/page-max-width';
import { Chat } from '@/lib/api';

export default function ChatPage() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    Chat.rooms().then((r) => {
      setRooms(r);
      if (r.length) setActive(r[0].id);
    });
  }, []);

  useEffect(() => {
    if (!active) return;
    Chat.messages(active).then((res)=> setMessages(res as any []));
    // WebSocket join
    const base = process.env.NEXT_PUBLIC_WS_BASE || (process.env.NEXT_PUBLIC_API_BASE || '').replace(/^http/, 'ws');
    if (!base) return;
    const ws = new WebSocket(`${base}/ws/chat/`);
    wsRef.current = ws;
    ws.onopen = () => {
      ws.send(JSON.stringify({ type: 'join_room', room_id: active }));
    };
    ws.onmessage = (evt) => {
      const data = JSON.parse(evt.data);
      if (data.type === 'chat_message') {
        setMessages((prev) => [...prev, data.message]);
      }
    };
    return () => ws.close();
  }, [active]);

  const send = async () => {
    if (!input.trim() || !active) return;
    try {
      await Chat.send(active, input.trim());
      setInput('');
    } catch (e: any) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Failed to send', type: 'error' } }));
    }
  };

  return (
    <div className="text-white bg-[#010B16] min-h-screen">
      <PageMaxWidth>
        <div className="pt-10 pb-4 text-3xl font-extrabold">Messages</div>
        <div className="grid grid-cols-[320px_1fr] gap-6">
          <div className="bg-white/10 rounded-2xl p-2 space-y-1">
            {rooms.map((r) => (
              <button key={r.id} onClick={() => setActive(r.id)} className={`w-full text-left px-3 py-3 rounded ${active === r.id ? 'bg-[#132764]' : ''}`}>{r.name}</button>
            ))}
            {rooms.length === 0 && <div className="p-3 opacity-80">No rooms</div>}
          </div>
          <div className="bg-white/10 rounded-2xl flex flex-col">
            <div className="flex-1 overflow-auto p-4 space-y-2">
              {messages.map((m) => (
                <div key={m.id || Math.random()} className="bg-[#132764] p-3 rounded max-w-[70%]">
                  <div className="text-xs opacity-75 mb-1">{m.sender_name || m.sender}</div>
                  <div className="leading-6">{m.message}</div>
                </div>
              ))}
            </div>
            <div className="p-4 flex gap-2 border-t border-[#132764]">
              <input value={input} onChange={(e) => setInput(e.target.value)} className="flex-1 p-3 text-black rounded" placeholder="Type a message" />
              <button onClick={send} className="bg-[#FF01AA] text-white px-5 rounded-2xl">Send</button>
            </div>
          </div>
        </div>
      </PageMaxWidth>
    </div>
  );
}


