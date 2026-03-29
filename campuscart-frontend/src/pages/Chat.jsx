import React, { useState, useEffect, useRef } from 'react';
import { Send, User, ShoppingBag, ShieldAlert } from 'lucide-react';

const Chat = () => {
    const [messages, setMessages] = useState([
        { id: 1, sender: 'Alex Johnson', text: 'Hey! Is the Calculus textbook still available?', time: '2:15 PM' },
        { id: 2, sender: 'Me', text: 'Yes, it is! Are you interested?', time: '2:18 PM' },
        { id: 3, sender: 'Alex Johnson', text: 'Great! Can you do $40? I can meet today.', time: '2:20 PM' }
    ]);
    const [input, setInput] = useState('');
    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        setMessages([...messages, { id: Date.now(), sender: 'Me', text: input, time: '2:25 PM' }]);
        setInput('');
    };

    return (
        <div className="animate-fade-in flex flex-col h-[calc(100vh-140px)] max-w-4xl mx-auto py-4">
            <div className="glass-panel flex-grow flex flex-col overflow-hidden">
                {/* Chat Header */}
                <div className="p-4 border-b border-slate-200 bg-white/50 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 font-bold">AJ</div>
                         <div>
                             <p className="font-bold text-slate-900 leading-tight">Alex Johnson</p>
                             <div className="flex items-center text-xs text-brand-600 font-semibold gap-1">
                                 <ShoppingBag className="w-3 h-3" />
                                 Interested in: Calculus Textbook
                             </div>
                         </div>
                    </div>
                    <button className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50" title="Report User">
                        <ShieldAlert className="w-5 h-5" />
                    </button>
                </div>

                {/* Messages Area */}
                <div className="flex-grow overflow-y-auto p-6 space-y-4 bg-slate-50/30">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'Me' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[70%] rounded-2xl p-4 shadow-sm ${
                                msg.sender === 'Me' 
                                ? 'bg-brand-600 text-white rounded-br-none' 
                                : 'bg-white text-slate-900 border border-slate-200 rounded-bl-none'
                            }`}>
                                <p className="text-sm md:text-base leading-relaxed">{msg.text}</p>
                                <p className={`text-[10px] mt-2 font-medium uppercase tracking-wider ${
                                    msg.sender === 'Me' ? 'text-brand-100' : 'text-slate-400'
                                }`}>{msg.time}</p>
                            </div>
                        </div>
                    ))}
                    <div ref={chatEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSend} className="p-4 border-t border-slate-200 bg-white/50 shrink-0">
                    <div className="flex gap-2">
                        <input 
                            type="text" 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your message or offer..." 
                            className="input-field flex-grow"
                        />
                        <button type="submit" className="btn-primary px-6 flex items-center gap-2 font-bold shadow-lg shadow-brand-500/20 active:scale-95 transition-all">
                            <Send className="w-4 h-4" />
                            Send
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Chat;
