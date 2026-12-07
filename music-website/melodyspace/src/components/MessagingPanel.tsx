import React, { useMemo, useState } from 'react';
import { Send } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { SafeImage } from '@/src/components/SafeImage';

export function MessagingPanel() {
  const { currentUser, users, messages, sendMessage } = useApp();

  const contacts = useMemo(() => {
    const targetRole = currentUser.role === 'teacher' ? 'student' : 'teacher';
    return users.filter((u) => u.role === targetRole);
  }, [users, currentUser.role]);

  const [selectedContactId, setSelectedContactId] = useState<string>(contacts[0]?.id || '');
  const [draft, setDraft] = useState('');

  const selectedContact = contacts.find((c) => c.id === selectedContactId) || contacts[0];

  const threadMessages = useMemo(() => {
    if (!selectedContact) return [];
    return messages.filter(
      (m) =>
        (m.senderId === currentUser.id && m.recipientId === selectedContact.id) ||
        (m.senderId === selectedContact.id && m.recipientId === currentUser.id)
    );
  }, [messages, currentUser.id, selectedContact]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedContact || !draft.trim()) return;
    sendMessage(selectedContact.id, selectedContact.name, draft);
    setDraft('');
  };

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#E5E0D6] bg-white lg:grid-cols-12 min-h-[460px]">
      {/* Contact List */}
      <div className="border-b border-[#EFEAE0] lg:col-span-4 lg:border-b-0 lg:border-r">
        <div className="border-b border-[#EFEAE0] px-4 py-3 text-xs font-semibold text-[#102D26]">
          Conversations ({contacts.length})
        </div>
        <ul className="divide-y divide-[#EFEAE0] max-h-64 lg:max-h-[420px] overflow-y-auto">
          {contacts.map((contact) => {
            const active = selectedContact?.id === contact.id;
            return (
              <li key={contact.id}>
                <button
                  type="button"
                  onClick={() => setSelectedContactId(contact.id)}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                    active ? 'bg-[#102D26] text-[#F8F5EF]' : 'hover:bg-[#F8F5EF]'
                  }`}
                >
                  <SafeImage
                    src={contact.avatar}
                    alt={contact.name}
                    className="h-9 w-9 rounded-full object-cover shrink-0 border border-current/15"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{contact.name}</p>
                    <p
                      className={`text-xs truncate ${
                        active ? 'text-[#DCE7DD]/75' : 'text-[#555E58]'
                      }`}
                    >
                      {contact.instrumentFocus} · {contact.location}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Active Thread */}
      <div className="flex flex-col lg:col-span-8">
        {selectedContact ? (
          <>
            <div className="border-b border-[#EFEAE0] px-5 py-3.5 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#102D26]">{selectedContact.name}</p>
                <p className="text-xs text-[#555E58]">{selectedContact.title}</p>
              </div>
              <span className="text-xs text-[#555E58]">{selectedContact.instrumentFocus}</span>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto bg-[#F8F5EF]/50 p-5 max-h-80 lg:max-h-[340px]">
              {threadMessages.length === 0 ? (
                <p className="py-12 text-center text-xs text-[#555E58]">
                  Start a conversation with {selectedContact.name} about lessons, repertoire, or practice goals.
                </p>
              ) : (
                threadMessages.map((msg) => {
                  const mine = msg.senderId === currentUser.id;
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-md rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                          mine
                            ? 'bg-[#102D26] text-[#F8F5EF]'
                            : 'border border-[#E5E0D6] bg-white text-[#202722]'
                        }`}
                      >
                        <p>{msg.content}</p>
                      </div>
                      <span className="mt-1 text-[11px] text-[#555E58]">
                        {msg.senderName} · {msg.timestamp}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            <form onSubmit={handleSend} className="border-t border-[#EFEAE0] p-4 flex gap-2.5">
              <label htmlFor="chat-reply" className="sr-only">
                Write a message
              </label>
              <input
                id="chat-reply"
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Write a message to ${selectedContact.name}...`}
                className="flex-1 rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2 text-sm focus:border-[#102D26] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#102D26] px-4 py-2 text-sm font-medium text-[#F8F5EF] hover:bg-[#1A4238] whitespace-nowrap"
              >
                <Send className="h-4 w-4" />
                Send
              </button>
            </form>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center p-8 text-sm text-[#555E58]">
            Select a contact to view messages.
          </div>
        )}
      </div>
    </div>
  );
}
