import React, { useState } from 'react';
import { Hand, Mic, MicOff, PhoneOff, Send, Video, VideoOff, Volume2 } from 'lucide-react';
import type { LiveSession } from '@/src/types';
import { playChord } from '@/src/utils/audio';

interface LiveSessionModalProps {
  session: LiveSession | null;
  participantName: string;
  onClose: () => void;
}

export function LiveSessionModal({ session, participantName, onClose }: LiveSessionModalProps) {
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [handRaised, setHandRaised] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      id: 'c1',
      author: session?.instructorName || 'Instructor',
      text: 'Welcome everyone! Take a moment to tune your instrument—we will start with the opening phrasing warm-up.',
      time: 'Now',
    },
  ]);

  if (!session) return null;

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, author: participantName, text: chatInput.trim(), time: 'Now' },
    ]);
    setChatInput('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Live Studio: ${session.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1E19]/80 p-4 backdrop-blur-sm"
    >
      <div className="flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#1A4238] bg-[#102D26] text-[#F8F5EF] shadow-2xl lg:flex-row">
        {/* Main Studio Video Stage */}
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <p className="text-xs font-medium text-[#C47B50]">
                Live Studio Room · {session.courseTitle}
              </p>
              <h2 className="font-serif text-xl font-medium text-[#F8F5EF] mt-0.5">
                {session.title}
              </h2>
            </div>
            <span className="font-mono text-xs text-[#DCE7DD]/80 tabular-nums shrink-0">
              {session.seatsBooked} participants
            </span>
          </div>

          <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden rounded-xl border border-[#DCE7DD]/15 bg-[#0A1E19] p-6">
            <div className="flex items-center justify-between text-xs text-[#DCE7DD]/80">
              <span>Host: {session.instructorName}</span>
              <span>Stereo Studio Audio · 48kHz</span>
            </div>

            <div className="my-auto text-center space-y-3">
              <p className="font-serif text-2xl text-[#F8F5EF]">
                Studio Audio & Camera Connected
              </p>
              <p className="mx-auto max-w-md text-sm text-[#DCE7DD]/75">
                Interactive demonstration room. Test the studio acoustic piano reference pitch or chat with your instructor.
              </p>
              <button
                type="button"
                onClick={() => playChord([261.63, 329.63, 392.0, 493.88])}
                className="inline-flex items-center gap-2 rounded-lg border border-[#C47B50] bg-[#C47B50]/15 px-4 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#C47B50]/30 transition-colors"
              >
                <Volume2 className="h-4 w-4" />
                Play Reference Pitch (Cmaj7)
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-[#DCE7DD]/70">
              <span>{participantName} {handRaised ? '· Hand raised' : ''}</span>
              <span>{camOn ? 'Camera Active' : 'Camera Paused'} · {micOn ? 'Mic Live' : 'Muted'}</span>
            </div>
          </div>

          {/* Studio Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setMicOn((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                micOn ? 'bg-[#1A4238] text-[#F8F5EF]' : 'bg-[#C47B50] text-[#F8F5EF]'
              }`}
            >
              {micOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
              {micOn ? 'Mute' : 'Unmute'}
            </button>

            <button
              type="button"
              onClick={() => setCamOn((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                camOn ? 'bg-[#1A4238] text-[#F8F5EF]' : 'bg-[#C47B50] text-[#F8F5EF]'
              }`}
            >
              {camOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
              {camOn ? 'Stop Video' : 'Start Video'}
            </button>

            <button
              type="button"
              onClick={() => setHandRaised((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                handRaised
                  ? 'bg-[#DCE7DD] text-[#102D26]'
                  : 'bg-[#1A4238] text-[#F8F5EF]'
              }`}
            >
              <Hand className="h-4 w-4" />
              {handRaised ? 'Lower Hand' : 'Raise Hand'}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-lg bg-[#9B3B2E] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#7D2E23] transition-colors"
            >
              <PhoneOff className="h-4 w-4" />
              Leave Studio
            </button>
          </div>
        </div>

        {/* Side Studio Chat */}
        <div className="flex w-full flex-col border-t border-[#1A4238] bg-[#0A1E19] lg:w-80 lg:border-l lg:border-t-0">
          <div className="border-b border-[#1A4238] px-4 py-3.5 text-sm font-medium text-[#F8F5EF]">
            Session Notes & Chat
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 max-h-60 lg:max-h-none">
            {chatMessages.map((msg) => (
              <div key={msg.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs text-[#DCE7DD]/65">
                  <span className="font-medium text-[#C47B50]">{msg.author}</span>
                  <span>{msg.time}</span>
                </div>
                <p className="text-sm text-[#F8F5EF]/90 leading-relaxed">{msg.text}</p>
              </div>
            ))}
          </div>
          <form onSubmit={handleSendChat} className="border-t border-[#1A4238] p-3 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 rounded-lg border border-[#1A4238] bg-[#102D26] px-3 py-2 text-sm text-[#F8F5EF] placeholder:text-[#DCE7DD]/45 focus:border-[#C47B50] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#C47B50] text-[#F8F5EF] hover:bg-[#A86239]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
