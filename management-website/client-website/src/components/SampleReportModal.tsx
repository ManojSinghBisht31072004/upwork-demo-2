import { X, Download } from 'lucide-react';
import { downloadOwnerPacket } from '../utils/downloads';

interface SampleReportModalProps {
  reportType: 'monthly' | 'annual' | null;
  onClose: () => void;
}

export function SampleReportModal({ reportType, onClose }: SampleReportModalProps) {
  if (!reportType) return null;

  const isMonthly = reportType === 'monthly';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141C30]/75 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-report-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-2xl w-full shadow-2xl border border-[#E3E6EC] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1D2742] text-white px-6 py-5 flex items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A8C2AE]">
              {isMonthly ? 'Sample Monthly Owner Report' : 'Sample Annual Review & Budget'}
            </div>
            <h3 id="sample-report-title" className="font-display text-[20px] font-bold mt-1">
              {isMonthly
                ? 'Illustrative 118-Key Select-Service Hotel · Alberta'
                : 'Illustrative Annual Operating & 5-Year Capital Summary'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close report preview"
            className="w-9 h-9 rounded-md flex items-center justify-center text-[#C8D0E0] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-[#F4F5F7] p-3.5 border border-[#E3E6EC]">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5B657A]">
                Occupancy
              </div>
              <div className="font-display text-[22px] font-bold text-[#141C30] tabular-nums mt-1">
                {isMonthly ? '69.3%' : '68.4%'}
              </div>
              <div className="text-[12px] text-[#4C6753] font-medium">
                {isMonthly ? '+4.1 pts vs budget' : '+5.8 pts vs prior yr'}
              </div>
            </div>

            <div className="rounded-lg bg-[#F4F5F7] p-3.5 border border-[#E3E6EC]">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5B657A]">
                RevPAR
              </div>
              <div className="font-display text-[22px] font-bold text-[#141C30] tabular-nums mt-1">
                {isMonthly ? '$108.02' : '$104.60'}
              </div>
              <div className="text-[12px] text-[#4C6753] font-medium">
                {isMonthly ? '+6.8% vs budget' : '+11.4% vs prior yr'}
              </div>
            </div>

            <div className="rounded-lg bg-[#F4F5F7] p-3.5 border border-[#E3E6EC]">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5B657A]">
                GOP Margin
              </div>
              <div className="font-display text-[22px] font-bold text-[#141C30] tabular-nums mt-1">
                {isMonthly ? '47.2%' : '46.5%'}
              </div>
              <div className="text-[12px] text-[#4C6753] font-medium">
                {isMonthly ? '+2.3 pts vs budget' : '+4.2 pts vs prior yr'}
              </div>
            </div>
          </div>

          <div className="border border-[#E3E6EC] rounded-lg overflow-hidden">
            <table className="w-full text-left text-[13.5px]">
              <thead className="bg-[#F4F5F7] text-[11px] font-semibold uppercase tracking-wider text-[#5B657A]">
                <tr>
                  <th className="px-4 py-3">Line Item</th>
                  <th className="px-4 py-3 text-right">Actual</th>
                  <th className="px-4 py-3 text-right">Budget</th>
                  <th className="px-4 py-3 text-right">Variance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E6EC] tabular-nums">
                <tr>
                  <td className="px-4 py-2.5 font-medium text-[#141C30]">Rooms Revenue</td>
                  <td className="px-4 py-2.5 text-right">{isMonthly ? '$395,137' : '$4,505,120'}</td>
                  <td className="px-4 py-2.5 text-right">{isMonthly ? '$370,100' : '$4,190,000'}</td>
                  <td className="px-4 py-2.5 text-right text-[#4C6753] font-semibold">+6.8%</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium text-[#141C30]">Departmental Payroll</td>
                  <td className="px-4 py-2.5 text-right">{isMonthly ? '$81,420' : '$948,200'}</td>
                  <td className="px-4 py-2.5 text-right">{isMonthly ? '$84,900' : '$986,000'}</td>
                  <td className="px-4 py-2.5 text-right text-[#4C6753] font-semibold">-4.1%</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium text-[#141C30]">OTA Commissions</td>
                  <td className="px-4 py-2.5 text-right">{isMonthly ? '$19,750' : '$224,800'}</td>
                  <td className="px-4 py-2.5 text-right">{isMonthly ? '$23,400' : '$272,350'}</td>
                  <td className="px-4 py-2.5 text-right text-[#4C6753] font-semibold">-15.6%</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium text-[#141C30]">Base Management Fee (2%)</td>
                  <td className="px-4 py-2.5 text-right">{isMonthly ? '$7,903' : '$90,102'}</td>
                  <td className="px-4 py-2.5 text-right">{isMonthly ? '$7,402' : '$83,800'}</td>
                  <td className="px-4 py-2.5 text-right text-[#5B657A]">2.0% Rev</td>
                </tr>
                <tr className="bg-[#F9FAFB] font-bold">
                  <td className="px-4 py-3 text-[#141C30]">Gross Operating Profit (GOP)</td>
                  <td className="px-4 py-3 text-right">{isMonthly ? '$186,504' : '$2,094,881'}</td>
                  <td className="px-4 py-3 text-right">{isMonthly ? '$166,175' : '$1,885,500'}</td>
                  <td className="px-4 py-3 text-right text-[#4C6753]">+12.2%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-[13px] text-[#5B657A] leading-relaxed">
            {isMonthly
              ? 'Delivered by the 15th of each month alongside AR aging, cash reconciliation, safety & WCB incident summary, and capital project status.'
              : 'Presented every autumn with a 5-year capital plan ranked by safety, revenue impact, and asset life, plus full year-end schedules for your accountant.'}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E3E6EC]">
            <button
              type="button"
              onClick={downloadOwnerPacket}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download full Owner Packet
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-md border border-[#D5DBE5] text-[#141C30] text-[13.5px] font-medium hover:bg-[#F4F5F7] transition-colors cursor-pointer"
            >
              Close preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
