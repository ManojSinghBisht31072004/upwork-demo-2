import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Flag,
  Info,
  Upload,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import { DocumentStatusBadge } from '../components/StatusBadge';
import { useAppState } from '../context/AppStateContext';
import { CHECKLIST_TEMPLATES } from '../data/applications';
import { AssetCategory, DocumentCategory, DocumentStatus } from '../types';

export function DocumentsPage() {
  const {
    applications,
    simulateDocumentUpload,
    updateDocumentStatus,
    addToast,
  } = useAppState();

  const [selectedAppId, setSelectedAppId] = useState(applications[0]?.id || 'AF-1024');
  const [selectedChecklistAsset, setSelectedChecklistAsset] = useState<AssetCategory>(
    applications[0]?.assetType || AssetCategory.MedicalEquipment
  );
  const [uploadCategory, setUploadCategory] = useState<DocumentCategory>(
    DocumentCategory.Financials
  );
  const [uploadDocName, setUploadDocName] = useState('FY2025/26 Financial Accounts');
  const [uploadFileName, setUploadFileName] = useState('');

  const selectedApp =
    applications.find((a) => a.id === selectedAppId) || applications[0];

  const handleSelectApplication = (appId: string) => {
    setSelectedAppId(appId);
    const found = applications.find((a) => a.id === appId);
    if (found) {
      setSelectedChecklistAsset(found.assetType);
    }
  };

  const missingAlerts = useMemo(() => {
    return applications.flatMap((app) =>
      app.documents
        .filter(
          (doc) =>
            doc.required &&
            (doc.status === DocumentStatus.Missing || doc.status === DocumentStatus.Flagged)
        )
        .map((doc) => ({ app, doc }))
    );
  }, [applications]);

  const dynamicChecklist = CHECKLIST_TEMPLATES[selectedChecklistAsset];

  const handleSimulatedUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp) return;
    const cleanFile =
      uploadFileName.trim() ||
      `${selectedApp.id.toLowerCase()}-${uploadCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf`;

    const existingMissing = selectedApp.documents.find(
      (d) => d.category === uploadCategory && d.status === DocumentStatus.Missing
    );

    simulateDocumentUpload(
      selectedApp.id,
      existingMissing ? existingMissing.name : uploadDocName.trim() || uploadCategory,
      uploadCategory,
      cleanFile,
      existingMissing?.id
    );
    setUploadFileName('');
  };

  return (
    <DashboardLayout
      title="Verification & Lender Matching"
      subtitle="Document checklists, simulated uploads, and human verification workflow"
      tabs={[
        { label: 'Document Verification', to: '/dashboard/documents', active: true },
        { label: 'Lender Matching', to: '/dashboard/lenders', active: false },
      ]}
    >
      {/* Clear Simulation Notice */}
      <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50/80 p-4 flex items-start gap-3">
        <Info className="h-5 w-5 text-[#1D63ED] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          <span className="font-bold text-[#0B1E3D]">
            Simulated Verification Boundary:
          </span>{' '}
          Document checks shown here demonstrate SharePoint checklist matching and
          staff review actions. No live OCR, bank-feed verification, or external KYC
          check is executed.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Upload Simulation + Dynamic Checklist Preview */}
        <div className="lg:col-span-5 space-y-6">
          <form
            onSubmit={handleSimulatedUpload}
            className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
          >
            <div className="flex items-center gap-2">
              <Upload className="h-4 w-4 text-[#1D63ED]" aria-hidden="true" />
              <h2 className="text-sm font-bold text-[#0B1E3D]">
                Simulate Document Upload
              </h2>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Associate with Application
              </label>
              <select
                value={selectedApp?.id || ''}
                onChange={(e) => handleSelectApplication(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {applications.map((app) => (
                  <option key={app.id} value={app.id}>
                    {app.id} — {app.businessName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Document Category
              </label>
              <select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value as DocumentCategory)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {Object.values(DocumentCategory).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Document Title
              </label>
              <input
                type="text"
                value={uploadDocName}
                onChange={(e) => setUploadDocName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Pick Local File (or leave blank for sample PDF name)
              </label>
              <input
                type="file"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setUploadFileName(file.name);
                }}
                className="mt-1.5 block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#1D63ED] hover:file:bg-blue-100"
              />
              {uploadFileName && (
                <p className="mt-1 text-xs font-mono text-slate-500">
                  Selected: {uploadFileName}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-[#1D63ED] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#154ec4] transition-colors cursor-pointer"
            >
              Attach Simulated Document
            </button>
          </form>

          {/* Dynamic Checklist by Application Type */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-bold text-[#0B1E3D]">
              Required Checklist by Application Type
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Switch asset category to see how required documents adapt.
            </p>

            <select
              aria-label="Select application type template"
              value={selectedChecklistAsset}
              onChange={(e) =>
                setSelectedChecklistAsset(e.target.value as AssetCategory)
              }
              className="mt-3 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800"
            >
              {Object.values(AssetCategory).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <ul className="mt-4 space-y-2.5">
              {dynamicChecklist.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2 text-xs"
                >
                  <div>
                    <p className="font-semibold text-slate-800">{item.name}</p>
                    <p className="text-[11px] text-slate-500">{item.category}</p>
                  </div>
                  <span
                    className={`font-medium shrink-0 ${
                      item.required ? 'text-[#1D63ED]' : 'text-slate-500'
                    }`}
                  >
                    {item.required ? 'Mandatory' : 'Conditional'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Missing Alerts + Active Application Documents */}
        <div className="lg:col-span-7 space-y-6">
          {/* Missing Document Alerts */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden="true" />
                <h2 className="text-sm font-bold text-[#0B1E3D]">
                  Missing & Flagged Document Alerts ({missingAlerts.length})
                </h2>
              </div>
            </div>

            {missingAlerts.length === 0 ? (
              <p className="mt-3 text-xs text-emerald-700 font-medium">
                All mandatory documents across sample applications are received or
                verified.
              </p>
            ) : (
              <div className="mt-3 divide-y divide-slate-100">
                {missingAlerts.map(({ app, doc }) => (
                  <div
                    key={doc.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs">
                        <Link
                          to={`/dashboard/applications/${app.id}`}
                          className="font-mono font-semibold text-[#1D63ED] hover:underline"
                        >
                          {app.id}
                        </Link>
                        <span className="text-slate-400">·</span>
                        <span className="font-medium text-slate-800">
                          {app.businessName}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900">
                        {doc.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <DocumentStatusBadge status={doc.status} />
                      <button
                        type="button"
                        onClick={() => handleSelectApplication(app.id)}
                        className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        Select
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Selected Application Document Queue */}
          {selectedApp && (
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4">
                <div>
                  <h2 className="text-sm font-bold text-[#0B1E3D]">
                    Documents for {selectedApp.id} — {selectedApp.businessName}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Review simulated checks and approve or flag individual items
                  </p>
                </div>
                <Link
                  to={`/dashboard/applications/${selectedApp.id}`}
                  className="text-xs font-semibold text-[#1D63ED] hover:underline"
                >
                  Open Full Review →
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {selectedApp.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900">
                          {doc.name}
                        </span>
                        <DocumentStatusBadge status={doc.status} />
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {doc.category}
                        {doc.fileName ? ` · ${doc.fileName}` : ''}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {doc.simulatedCheckNote}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {doc.status !== DocumentStatus.Verified &&
                        doc.status !== DocumentStatus.Missing && (
                          <button
                            type="button"
                            onClick={() => {
                              updateDocumentStatus(
                                selectedApp.id,
                                doc.id,
                                DocumentStatus.Verified
                              );
                              addToast('Document verified', doc.name, 'success');
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Approve</span>
                          </button>
                        )}
                      {doc.status !== DocumentStatus.Flagged &&
                        doc.status !== DocumentStatus.Missing && (
                          <button
                            type="button"
                            onClick={() => {
                              updateDocumentStatus(
                                selectedApp.id,
                                doc.id,
                                DocumentStatus.Flagged,
                                'Flagged for manual compliance review.'
                              );
                              addToast('Document flagged', doc.name, 'warning');
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 cursor-pointer"
                          >
                            <Flag className="h-3.5 w-3.5" />
                            <span>Flag</span>
                          </button>
                        )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
