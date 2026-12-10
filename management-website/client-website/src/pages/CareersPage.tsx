import { useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { OPEN_ROLES, WHY_WORK_AT_POPLI } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { CareerRole } from '../types';
import { SITE_CONFIG } from '../utils/config';

export function CareersPage() {
  useDocumentTitle('Careers');
  const [selectedRole, setSelectedRole] = useState<CareerRole | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantNotes, setApplicantNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const openApplication = (role: CareerRole) => {
    setSelectedRole(role);
    setSubmitted(false);
    setFormError('');
  };

  const closeModal = () => {
    setSelectedRole(null);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setApplicantNotes('');
    setSubmitted(false);
    setFormError('');
  };

  const handleApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantEmail.includes('@')) {
      setFormError('Please provide your name and a valid email address.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1D2742] text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
                Careers
              </div>
              <h1 className="mt-3 font-display text-[36px] sm:text-[46px] lg:text-[50px] font-extrabold tracking-[-0.025em] leading-[1.09] text-white">
                Build your career in hospitality with Popli.
              </h1>
              <p className="mt-5 text-[16px] leading-[1.65] text-[#C5CEE0] max-w-xl">
                Join a team that cares for people, protects the asset and
                delivers for owners, guests and each other.
              </p>
              <div className="mt-8">
                <a
                  href="#open-roles"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
                >
                  See open roles
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-white/10 bg-[#232E4D] flex items-center justify-center">
                <img
                  src="/images/service-hotel-ops.jpg"
                  alt="Popli hospitality team welcoming guests at a modern hotel front desk"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why work at Popli */}
      <section className="bg-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-[28px] sm:text-[34px] font-extrabold tracking-[-0.02em] text-[#141C30]">
            Why work at Popli
          </h2>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_WORK_AT_POPLI.map((pillar) => (
              <div
                key={pillar.title}
                className="pt-5 border-t-2 border-[#A8C2AE]"
              >
                <h3 className="font-display text-[17px] font-bold text-[#141C30]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4E5970]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section
        id="open-roles"
        className="bg-[#F4F5F7] py-20 border-t border-[#E3E6EC]"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-[28px] sm:text-[34px] font-extrabold tracking-[-0.02em] text-[#141C30]">
            Open roles
          </h2>
          <p className="mt-2 text-[14.5px] text-[#5B657A]">
            Current opportunities across our managed hotels in Western Canada.
          </p>

          <div className="mt-7 space-y-4">
            {OPEN_ROLES.map((role) => (
              <div
                key={role.id}
                className="rounded-xl bg-white border border-[#E3E6EC] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-display text-[18px] font-bold text-[#141C30]">
                    {role.title}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[13.5px] text-[#5B657A]">
                    <span>{role.department}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.location}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openApplication(role)}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Apply
                </button>
              </div>
            ))}
          </div>

          <p className="mt-7 text-[14.5px] text-[#4E5970]">
            Don&apos;t see your role? Send your resume to{' '}
            <a
              href={`mailto:${SITE_CONFIG.careersEmail}`}
              className="font-bold text-[#4C6753] underline underline-offset-4 hover:text-[#1D2742]"
            >
              {SITE_CONFIG.careersEmail}
            </a>
            .
          </p>
        </div>
      </section>

      {/* Application Modal */}
      {selectedRole && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141C30]/75 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-xl max-w-xl w-full shadow-2xl border border-[#E3E6EC] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#1D2742] text-white px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A8C2AE]">
                  {selectedRole.department} · {selectedRole.location}
                </div>
                <h3
                  id="apply-modal-title"
                  className="font-display text-[21px] font-bold mt-1"
                >
                  Apply for {selectedRole.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close application modal"
                className="w-9 h-9 rounded-md flex items-center justify-center text-[#C8D0E0] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 max-h-[76vh] overflow-y-auto">
              {submitted ? (
                <div className="py-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#EEF3EF] text-[#4C6753] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-display text-[20px] font-bold text-[#141C30]">
                    Application submitted
                  </h4>
                  <p className="text-[14.5px] text-[#4E5970] max-w-md mx-auto leading-relaxed">
                    Thank you, {applicantName}. Our HR team has received your
                    application for <strong>{selectedRole.title}</strong> and
                    will reach out to <strong>{applicantEmail}</strong> if your
                    background fits.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="mt-4 px-5 py-2.5 rounded-md bg-[#1D2742] text-white text-[14px] font-semibold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <p className="text-[14px] text-[#4E5970] leading-relaxed">
                    {selectedRole.summary}
                  </p>
                  <ul className="space-y-1.5 text-[13.5px] text-[#3B465E]">
                    {selectedRole.responsibilities.map((resp) => (
                      <li key={resp} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#556F5B] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  <form
                    onSubmit={handleApplySubmit}
                    noValidate
                    className="pt-4 border-t border-[#E3E6EC] space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="apply-name"
                          className="block text-[13px] font-semibold text-[#141C30] mb-1"
                        >
                          Full name
                        </label>
                        <input
                          id="apply-name"
                          type="text"
                          required
                          value={applicantName}
                          onChange={(e) => setApplicantName(e.target.value)}
                          className="w-full rounded-md border border-[#D5DBE5] px-3.5 py-2 text-[14px] focus:outline-none focus:border-[#4B5CC4]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="apply-email"
                          className="block text-[13px] font-semibold text-[#141C30] mb-1"
                        >
                          Email
                        </label>
                        <input
                          id="apply-email"
                          type="email"
                          required
                          value={applicantEmail}
                          onChange={(e) => setApplicantEmail(e.target.value)}
                          className="w-full rounded-md border border-[#D5DBE5] px-3.5 py-2 text-[14px] focus:outline-none focus:border-[#4B5CC4]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="apply-phone"
                        className="block text-[13px] font-semibold text-[#141C30] mb-1"
                      >
                        Phone number
                      </label>
                      <input
                        id="apply-phone"
                        type="tel"
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        className="w-full rounded-md border border-[#D5DBE5] px-3.5 py-2 text-[14px] focus:outline-none focus:border-[#4B5CC4]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="apply-notes"
                        className="block text-[13px] font-semibold text-[#141C30] mb-1"
                      >
                        Brief hospitality experience
                      </label>
                      <textarea
                        id="apply-notes"
                        rows={3}
                        value={applicantNotes}
                        onChange={(e) => setApplicantNotes(e.target.value)}
                        placeholder="Share relevant hotel roles, brands or certifications"
                        className="w-full rounded-md border border-[#D5DBE5] px-3.5 py-2 text-[14px] focus:outline-none focus:border-[#4B5CC4]"
                      />
                    </div>

                    {formError && (
                      <p className="text-[13px] text-red-600" role="alert">
                        {formError}
                      </p>
                    )}

                    <div className="flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={closeModal}
                        className="px-4 py-2.5 rounded-md border border-[#D5DBE5] text-[13.5px] font-medium text-[#3B465E] hover:bg-[#F4F5F7] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[13.5px] font-semibold cursor-pointer"
                      >
                        Submit application
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
