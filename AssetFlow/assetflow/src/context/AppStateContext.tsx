import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_APPLICATIONS } from '../data/applications';
import { INITIAL_AUTOMATION_HISTORY } from '../data/automation';
import { DEFAULT_ELIGIBILITY_RULES, SAMPLE_LENDERS } from '../data/lenders';
import {
  ApplicationDocument,
  ApplicationStatus,
  AutomationHistoryEntry,
  AutomationStepType,
  ConnectorSettings,
  DocumentCategory,
  DocumentStatus,
  EligibilityRulesConfig,
  FinanceApplication,
  SampleLender,
  ToastMessage,
} from '../types';

const STORAGE_KEY = 'assetflow_demo_state_v1';

interface PersistedState {
  applications: FinanceApplication[];
  automationHistory: AutomationHistoryEntry[];
  eligibilityRules: EligibilityRulesConfig;
  connectors: ConnectorSettings;
}

const DEFAULT_CONNECTORS: ConnectorSettings = {
  outlookIntake: true,
  sharePointArchive: true,
  teamsAlerts: true,
  powerAutomateReminders: true,
  copilotDraftNotes: true,
};

interface AppStateContextValue {
  applications: FinanceApplication[];
  lenders: SampleLender[];
  automationHistory: AutomationHistoryEntry[];
  eligibilityRules: EligibilityRulesConfig;
  connectors: ConnectorSettings;
  toasts: ToastMessage[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  addToast: (title: string, description?: string, variant?: ToastMessage['variant']) => void;
  dismissToast: (id: string) => void;
  updateApplicationStatus: (id: string, status: ApplicationStatus, reason?: string) => void;
  updateApplicationNotes: (id: string, notes: string) => void;
  regenerateApplicationNotes: (id: string) => string;
  updateDocumentStatus: (
    appId: string,
    docId: string,
    status: DocumentStatus,
    note?: string
  ) => void;
  simulateDocumentUpload: (
    appId: string,
    docName: string,
    category: DocumentCategory,
    fileName: string,
    targetDocId?: string
  ) => void;
  addDemoApplication: (app: FinanceApplication) => void;
  updateEligibilityRules: (rules: EligibilityRulesConfig) => void;
  updateConnectors: (connectors: ConnectorSettings) => void;
  logOutlookDraftSent: (appId: string, subject: string, recipient: string) => void;
  resetDemoData: () => void;
}

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

function loadPersistedState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        applications: INITIAL_APPLICATIONS,
        automationHistory: INITIAL_AUTOMATION_HISTORY,
        eligibilityRules: DEFAULT_ELIGIBILITY_RULES,
        connectors: DEFAULT_CONNECTORS,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      applications: Array.isArray(parsed.applications) && parsed.applications.length > 0
        ? parsed.applications
        : INITIAL_APPLICATIONS,
      automationHistory: Array.isArray(parsed.automationHistory)
        ? parsed.automationHistory
        : INITIAL_AUTOMATION_HISTORY,
      eligibilityRules: parsed.eligibilityRules || DEFAULT_ELIGIBILITY_RULES,
      connectors: parsed.connectors || DEFAULT_CONNECTORS,
    };
  } catch {
    return {
      applications: INITIAL_APPLICATIONS,
      automationHistory: INITIAL_AUTOMATION_HISTORY,
      eligibilityRules: DEFAULT_ELIGIBILITY_RULES,
      connectors: DEFAULT_CONNECTORS,
    };
  }
}

function nowTimestamp(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const initial = loadPersistedState();
  const [applications, setApplications] = useState<FinanceApplication[]>(initial.applications);
  const [automationHistory, setAutomationHistory] = useState<AutomationHistoryEntry[]>(
    initial.automationHistory
  );
  const [eligibilityRules, setEligibilityRules] = useState<EligibilityRulesConfig>(
    initial.eligibilityRules
  );
  const [connectors, setConnectors] = useState<ConnectorSettings>(initial.connectors);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      const payload: PersistedState = {
        applications,
        automationHistory,
        eligibilityRules,
        connectors,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in restricted preview modes
    }
  }, [applications, automationHistory, eligibilityRules, connectors]);

  const addToast = (
    title: string,
    description?: string,
    variant: ToastMessage['variant'] = 'success'
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, description, variant }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const updateApplicationStatus = (
    id: string,
    status: ApplicationStatus,
    reason?: string
  ) => {
    const timestamp = nowTimestamp();
    let targetBusiness = '';

    setApplications((prev) =>
      prev.map((app) => {
        if (app.id !== id) return app;
        targetBusiness = app.businessName;
        const actionTitle =
          status === ApplicationStatus.Approved
            ? 'Application approved'
            : status === ApplicationStatus.MissingDocuments
            ? 'Missing documents requested'
            : `Status updated to ${status}`;

        return {
          ...app,
          status,
          activity: [
            {
              id: `ACT-${Date.now()}`,
              timestamp,
              actor: 'John Doe',
              actorType: 'staff',
              title: actionTitle,
              detail: reason || `Workflow status changed to ${status} in AssetFlow demo console.`,
            },
            ...app.activity,
          ],
        };
      })
    );

    if (status === ApplicationStatus.MissingDocuments) {
      setAutomationHistory((prev) => [
        {
          id: `AUTO-${Date.now()}`,
          timestamp,
          applicationId: id,
          businessName: targetBusiness || id,
          step: AutomationStepType.ReminderPrepared,
          channel: 'Outlook',
          status: 'Action Required',
          summary: `Document follow-up email prepared for ${id}`,
          details: reason || 'Generated missing document checklist email via Power Automate demo trigger.',
        },
        ...prev,
      ]);
    } else if (status === ApplicationStatus.Approved) {
      setAutomationHistory((prev) => [
        {
          id: `AUTO-${Date.now()}`,
          timestamp,
          applicationId: id,
          businessName: targetBusiness || id,
          step: AutomationStepType.ApprovalPending,
          channel: 'Teams',
          status: 'Completed',
          summary: `${id} approved by operations lead`,
          details: reason || 'Staff sign-off recorded in local demonstration workflow.',
        },
        ...prev,
      ]);
    }
  };

  const updateApplicationNotes = (id: string, notes: string) => {
    const timestamp = nowTimestamp();
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id
          ? {
              ...app,
              notes,
              activity: [
                {
                  id: `ACT-${Date.now()}`,
                  timestamp,
                  actor: 'John Doe',
                  actorType: 'staff',
                  title: 'Application notes updated',
                  detail: 'Saved manual edits to structured application notes.',
                },
                ...app.activity,
              ],
            }
          : app
      )
    );
    addToast('Application notes saved', `Updated notes for ${id}.`, 'success');
  };

  const regenerateApplicationNotes = (id: string): string => {
    const app = applications.find((item) => item.id === id);
    if (!app) return '';

    const missingDocs = app.documents
      .filter((d) => d.required && d.status === DocumentStatus.Missing)
      .map((d) => d.name);

    const generated = [
      `Applicant: ${app.businessName} (${app.applicantName})`,
      `Registration: ${app.registrationNumber} · Industry: ${app.industry} (${app.yearsTrading} yrs trading)`,
      `Facility Request: $${app.requestedAmount.toLocaleString()} over ${app.termMonths} months (${app.depositPercent}% deposit)`,
      `Asset: ${app.assetYear} ${app.assetDescription} via ${app.supplierName}`,
      `Purpose: ${app.financePurpose}`,
      '',
      'Document Checklist Summary (Demo):',
      `- Verified/Received: ${app.documents.filter((d) => d.status === DocumentStatus.Verified || d.status === DocumentStatus.Received).length} of ${app.documents.length} items`,
      missingDocs.length > 0
        ? `- Outstanding Required Docs: ${missingDocs.join(', ')}`
        : '- All mandatory checklist items supplied.',
      '',
      'Note: Generated locally from demonstration application fields.',
    ].join('\n');

    updateApplicationNotes(id, generated);
    addToast('Draft notes regenerated', 'Built structured summary from application fields.', 'info');
    return generated;
  };

  const updateDocumentStatus = (
    appId: string,
    docId: string,
    status: DocumentStatus,
    note?: string
  ) => {
    const timestamp = nowTimestamp();
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id !== appId) return app;
        let docName = 'Document';
        const updatedDocs = app.documents.map((doc) => {
          if (doc.id !== docId) return doc;
          docName = doc.name;
          return {
            ...doc,
            status,
            simulatedCheckNote: note || `Demo status updated to ${status} by John Doe.`,
          };
        });
        return {
          ...app,
          documents: updatedDocs,
          activity: [
            {
              id: `ACT-${Date.now()}`,
              timestamp,
              actor: 'John Doe',
              actorType: 'staff',
              title: `${docName} marked ${status}`,
              detail: note || `Simulated verification state set to ${status}.`,
            },
            ...app.activity,
          ],
        };
      })
    );
  };

  const simulateDocumentUpload = (
    appId: string,
    docName: string,
    category: DocumentCategory,
    fileName: string,
    targetDocId?: string
  ) => {
    const timestamp = nowTimestamp();
    let businessName = '';

    setApplications((prev) =>
      prev.map((app) => {
        if (app.id !== appId) return app;
        businessName = app.businessName;
        let updatedDocs: ApplicationDocument[];

        if (targetDocId) {
          updatedDocs = app.documents.map((doc) =>
            doc.id === targetDocId
              ? {
                  ...doc,
                  status: DocumentStatus.Received,
                  fileName,
                  uploadedAt: timestamp,
                  simulatedCheckNote: 'Demo upload received — ready for staff verification.',
                }
              : doc
          );
        } else {
          updatedDocs = [
            ...app.documents,
            {
              id: `DOC-${Date.now()}`,
              name: docName,
              category,
              required: true,
              status: DocumentStatus.Received,
              fileName,
              uploadedAt: timestamp,
              simulatedCheckNote: 'Demo upload received — ready for staff verification.',
            },
          ];
        }

        return {
          ...app,
          documents: updatedDocs,
          activity: [
            {
              id: `ACT-${Date.now()}`,
              timestamp,
              actor: 'John Doe',
              actorType: 'staff',
              title: `Simulated upload: ${docName}`,
              detail: `Attached ${fileName} to SharePoint demo checklist.`,
            },
            ...app.activity,
          ],
        };
      })
    );

    setAutomationHistory((prev) => [
      {
        id: `AUTO-${Date.now()}`,
        timestamp,
        applicationId: appId,
        businessName: businessName || appId,
        step: AutomationStepType.DocumentsChecked,
        channel: 'SharePoint',
        status: 'Completed',
        summary: `Simulated upload indexed (${fileName})`,
        details: `Matched uploaded file against ${docName} checklist slot.`,
      },
      ...prev,
    ]);

    addToast('Document upload simulated', `${fileName} added to ${appId}.`, 'success');
  };

  const addDemoApplication = (app: FinanceApplication) => {
    const timestamp = nowTimestamp();
    setApplications((prev) => [app, ...prev]);
    setAutomationHistory((prev) => [
      {
        id: `AUTO-${Date.now()}`,
        timestamp,
        applicationId: app.id,
        businessName: app.businessName,
        step: AutomationStepType.EmailReceived,
        channel: 'Outlook',
        status: 'Completed',
        summary: `New demo application ${app.id} created`,
        details: `Simulated intake for ${app.businessName} ($${app.requestedAmount.toLocaleString()}).`,
      },
      ...prev,
    ]);
    addToast('Demo application added', `${app.id} — ${app.businessName}`, 'success');
  };

  const updateEligibilityRules = (rules: EligibilityRulesConfig) => {
    setEligibilityRules(rules);
    addToast('Eligibility rules updated', 'Lender matching criteria recalculated.', 'info');
  };

  const updateConnectors = (next: ConnectorSettings) => {
    setConnectors(next);
    addToast('Connector preferences saved', 'Prototype Microsoft 365 blueprint updated.', 'info');
  };

  const logOutlookDraftSent = (appId: string, subject: string, recipient: string) => {
    const timestamp = nowTimestamp();
    let businessName = '';

    setApplications((prev) =>
      prev.map((app) => {
        if (app.id !== appId) return app;
        businessName = app.businessName;
        return {
          ...app,
          activity: [
            {
              id: `ACT-${Date.now()}`,
              timestamp,
              actor: 'Outlook + Copilot Draft',
              actorType: 'copilot',
              title: 'Simulated Outlook follow-up logged',
              detail: `To: ${recipient} · Subject: "${subject}"`,
            },
            ...app.activity,
          ],
        };
      })
    );

    setAutomationHistory((prev) => [
      {
        id: `AUTO-${Date.now()}`,
        timestamp,
        applicationId: appId,
        businessName: businessName || appId,
        step: AutomationStepType.ReminderPrepared,
        channel: 'Outlook',
        status: 'Completed',
        summary: `Simulated Outlook email sent to ${recipient}`,
        details: `Subject: "${subject}" (demonstration action — no external email sent).`,
      },
      ...prev,
    ]);

    addToast('Outlook email simulated', `Logged follow-up to ${recipient} for ${appId}.`, 'success');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setApplications(INITIAL_APPLICATIONS);
    setAutomationHistory(INITIAL_AUTOMATION_HISTORY);
    setEligibilityRules(DEFAULT_ELIGIBILITY_RULES);
    setConnectors(DEFAULT_CONNECTORS);
    addToast('Demo data reset', 'Restored all sample applications and automation logs.', 'info');
  };

  return (
    <AppStateContext.Provider
      value={{
        applications,
        lenders: SAMPLE_LENDERS,
        automationHistory,
        eligibilityRules,
        connectors,
        toasts,
        searchQuery,
        setSearchQuery,
        addToast,
        dismissToast,
        updateApplicationStatus,
        updateApplicationNotes,
        regenerateApplicationNotes,
        updateDocumentStatus,
        simulateDocumentUpload,
        addDemoApplication,
        updateEligibilityRules,
        updateConnectors,
        logOutlookDraftSent,
        resetDemoData,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return ctx;
}
