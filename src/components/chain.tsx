"use client"
import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Logo from '../../public/assets/Logo.png';

type Message = {
  id: string;
  role: 'user' | 'agent' | 'system';
  text: string;
  time?: string;
};

export default function ChainlitSimpleUI() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 'm1', role: 'agent', text: 'Hello — I am your agent. Ask me anything!', time: 'Now' },
    { id: 'm2', role: 'user', text: 'Hi! Show me a sample UI like Chainlit.', time: 'Now' },
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // scroll to bottom on messages change
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  function sendMessage() {
    if (!input.trim()) return;
    const userMsg: Message = {
      id: String(Date.now()),
      role: 'user',
      text: input.trim(),
      time: new Date().toLocaleTimeString(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput('');

    // Simulate calling agent (replace with real API call)
    setIsThinking(true);
    setTimeout(() => {
      const agentMsg: Message = {
        id: String(Date.now() + 1),
        role: 'agent',
        text: `Simulated response to: "${userMsg.text}"`,
        time: new Date().toLocaleTimeString(),
      };
      setMessages((m) => [...m, agentMsg]);
      setIsThinking(false);
    }, 900);
  }

  function handleKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') sendMessage();
  }

  return (
    
    <div className="min-h-screen bg-gradient-to-br from-gray-800 to-gray-600 text-gray-900">
      <div className="w-full h-full mx-auto p-6">     
<header className="flex flex-wrap items-center justify-between gap-3 mb-3">
  <div className="flex items-center gap-2">
    <Image
      src={Logo}
      alt="Logo"
      width={100}
      height={100}
      className=""
    />
    <div>
      <h2 className="text-white font-semibold text-sm sm:text-base md:text-lg">
        Conversation
      </h2>
      <p className="text-[10px] sm:text-xs text-white/80">
        Chat with your agent
      </p>
    </div>
  </div>

  <div className="text-[10px] sm:text-xs md:text-sm text-white/80">
    Status: {isThinking ? 'Thinking...' : 'Ready'}
  </div>
</header>


          {/* Chat area */}
          <main className="bg-white/10 backdrop-blur-md rounded-2xl p-4 flex flex-col min-h-[85svh] max-h-[85dvh] sm:h-[85vh] max-w-2xl mx-auto">
            <header className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-white font-semibold">Conversation</h2>
                <p className="text-xs text-white/80">Chat with your agent</p>
              </div>
              <div className="text-xs text-white/80">Status: {isThinking ? 'Thinking...' : 'Ready'}</div>
            </header>

            <div ref={scrollRef} className="flex-1 overflow-auto space-y-3 pb-4">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`${m.role === 'user' ? 'bg-white/90 text-black' : 'bg-white/10 text-white'} p-3 rounded-lg max-w-[78%]`}> 
                    <div className="text-sm whitespace-pre-wrap">{m.text}</div>
                    <div className="text-[10px] mt-1 text-white/60">{m.time}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Type your message..."
                  className="flex-1 rounded-xl py-2 px-3 text-sm outline-none bg-white/5 placeholder-white/60 text-white"
                />
                <button onClick={sendMessage} className="px-4 py-2 rounded-xl bg-white/20 text-white font-medium">Send</button>
              </div>
            </div>
          </main>     
      </div>
    </div>
  );
}
