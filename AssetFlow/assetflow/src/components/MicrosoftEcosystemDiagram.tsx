import { useState } from 'react';
import {
  CheckSquare,
  FileCheck2,
  FolderKanban,
  Landmark,
  Mail,
  MessageSquare,
  Sparkles,
  Workflow,
} from 'lucide-react';

interface EcosystemNode {
  id: string;
  name: string;
  role: string;
  detail: string;
}

const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'outlook',
    name: 'Microsoft Outlook',
    role: 'Email & Attachment Intake',
    detail:
      'Monitors shared broker and direct applicant inboxes to route incoming finance quotes and PDF statements into the triage pipeline.',
  },
  {
    id: 'sharepoint',
    name: 'SharePoint',
    role: 'Structured Deal Folders',
    detail:
      'Organizes identity checks, bank statements, and supplier invoices inside standardized application folders with version tracking.',
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    role: 'Exception Alerts & Review',
    detail:
      'Sends concise review prompts to credit analysts when a deal is ready for sign-off or when mandatory documents are missing.',
  },
  {
    id: 'power-automate',
    name: 'Power Automate',
    role: 'Orchestration & Follow-Ups',
    detail:
      'Triggers checklist checks, prepares polite missing-document reminder drafts, and logs every workflow transition for audit visibility.',
  },
];

export function MicrosoftEcosystemDiagram() {
  const [selectedId, setSelectedId] = useState<string>('outlook');
  const selected = ECOSYSTEM_NODES.find((n) => n.id === selectedId) || ECOSYSTEM_NODES[0];

  const getIcon = (id: string) => {
    switch (id) {
      case 'outlook':
        return Mail;
      case 'sharepoint':
        return FolderKanban;
      case 'teams':
        return MessageSquare;
      default:
        return Workflow;
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-[#F4F8FF] to-white p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-slate-200/80">
        <div>
          <p className="text-xs font-medium text-blue-700">Conceptual Architecture</p>
          <h3 className="text-base font-bold text-[#0B1E3D]">
            Microsoft 365 + Copilot Integration Flow
          </h3>
        </div>
        <span className="text-xs text-slate-500">Click any service to inspect</span>
      </div>

      {/* Top Layer: Microsoft 365 Services */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {ECOSYSTEM_NODES.map((node) => {
          const Icon = getIcon(node.id);
          const active = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={`flex flex-col items-center text-center rounded-xl border p-3.5 transition-colors cursor-pointer ${
                active
                  ? 'border-[#1D63ED] bg-white shadow-sm ring-1 ring-[#1D63ED]/20'
                  : 'border-slate-200 bg-white/80 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  active ? 'bg-[#1D63ED] text-white' : 'bg-blue-50 text-[#1D63ED]'
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="mt-2.5 text-xs font-semibold text-slate-900">
                {node.name.replace('Microsoft ', '')}
              </span>
              <span className="mt-0.5 text-[11px] text-slate-500 leading-tight">
                {node.role}
              </span>
            </button>
          );
        })}
      </div>

      {/* Connector arrows */}
      <div className="my-3 flex justify-center">
        <div className="flex flex-col items-center">
          <div className="h-4 w-px bg-blue-300" />
          <div className="rounded-xl border border-blue-200 bg-white px-5 py-3 shadow-sm flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#1D63ED] to-[#0EA5E9] text-white">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0B1E3D]">Copilot Workflow Layer</p>
              <p className="text-xs text-slate-500">
                Extracts deal context, checks policy rules & drafts structured notes
              </p>
            </div>
          </div>
          <div className="h-4 w-px bg-blue-300" />
        </div>
      </div>

      {/* Output Layer */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          { icon: Mail, label: 'Follow-Up Drafts' },
          { icon: FileCheck2, label: 'Doc Checklists' },
          { icon: Landmark, label: 'Lender Fit Notes' },
          { icon: CheckSquare, label: 'Staff Sign-Off' },
        ].map((out) => (
          <div
            key={out.label}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5"
          >
            <out.icon className="h-4 w-4 text-[#1D63ED] shrink-0" aria-hidden="true" />
            <span className="text-xs font-medium text-slate-700 truncate">{out.label}</span>
          </div>
        ))}
      </div>

      {/* Selected Inspector */}
      <div className="mt-5 rounded-xl bg-[#0B1E3D] p-4 text-white">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-sky-300">{selected.name}</span>
          <span className="text-[11px] text-slate-300">{selected.role}</span>
        </div>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
          {selected.detail}
        </p>
      </div>
    </div>
  );
}
