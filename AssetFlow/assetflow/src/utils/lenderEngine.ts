import {
  DocumentStatus,
  EligibilityRulesConfig,
  FinanceApplication,
  LenderMatchResult,
  SampleLender,
} from '../types';
import { formatCurrency } from './formatters';

/**
 * Pure illustrative lender eligibility evaluator.
 * In a production deployment, this module would delegate to a backend API
 * integrating with lender policy tables or Microsoft Copilot reasoning.
 */
export function evaluateLendersForApplication(
  application: FinanceApplication,
  lenders: SampleLender[],
  rules: EligibilityRulesConfig
): LenderMatchResult[] {
  const lvrPercent = 100 - application.depositPercent;
  const missingRequiredCount = application.documents.filter(
    (doc) => doc.required && doc.status === DocumentStatus.Missing
  ).length;
  const flaggedCount = application.documents.filter(
    (doc) => doc.status === DocumentStatus.Flagged
  ).length;

  const results: LenderMatchResult[] = lenders.map((lender) => {
    const matchedReasons: string[] = [];
    const unmatchedReasons: string[] = [];

    if (lender.supportedAssetTypes.includes(application.assetType)) {
      matchedReasons.push(`Supports ${application.assetType} facilities`);
    } else {
      unmatchedReasons.push(`Does not cover ${application.assetType}`);
    }

    if (
      application.requestedAmount >= lender.minAmount &&
      application.requestedAmount <= lender.maxAmount
    ) {
      matchedReasons.push(
        `Amount ${formatCurrency(application.requestedAmount)} sits within ${formatCurrency(lender.minAmount)}–${formatCurrency(lender.maxAmount)} band`
      );
    } else {
      unmatchedReasons.push(
        `Requested ${formatCurrency(application.requestedAmount)} is outside ${formatCurrency(lender.minAmount)}–${formatCurrency(lender.maxAmount)} range`
      );
    }

    const effectiveMinYears = rules.requireMinimumTradingYears
      ? Math.max(lender.minYearsTrading, rules.minimumTradingYearsOverride)
      : lender.minYearsTrading;

    if (application.yearsTrading >= effectiveMinYears) {
      matchedReasons.push(
        `${application.yearsTrading} yrs trading meets ${effectiveMinYears}-yr minimum`
      );
    } else {
      unmatchedReasons.push(
        `${application.yearsTrading} yrs trading is below ${effectiveMinYears}-yr policy threshold`
      );
    }

    if (application.annualRevenue >= lender.minAnnualRevenue) {
      matchedReasons.push(
        `Turnover ${formatCurrency(application.annualRevenue)} satisfies ${formatCurrency(lender.minAnnualRevenue)} floor`
      );
    } else {
      unmatchedReasons.push(
        `Turnover ${formatCurrency(application.annualRevenue)} is under ${formatCurrency(lender.minAnnualRevenue)} minimum`
      );
    }

    if (lvrPercent <= rules.maxLvrPercent) {
      if (application.depositPercent >= lender.maxDepositWaiverPercent) {
        matchedReasons.push(
          `${application.depositPercent}% deposit satisfies lender LVR policy`
        );
      } else {
        unmatchedReasons.push(
          `Requires at least ${lender.maxDepositWaiverPercent}% deposit (${application.depositPercent}% offered)`
        );
      }
    } else {
      unmatchedReasons.push(
        `Implied LVR (${lvrPercent}%) exceeds configured ${rules.maxLvrPercent}% cap`
      );
    }

    if (rules.strictDocumentCompleteness && (missingRequiredCount > 0 || flaggedCount > 0)) {
      unmatchedReasons.push(
        `Strict completeness active: ${missingRequiredCount} missing / ${flaggedCount} flagged documents`
      );
    }

    if (lender.preferredIndustries.includes(application.industry)) {
      matchedReasons.push(`Preferred sector appetite: ${application.industry}`);
    }

    let suitability: LenderMatchResult['suitability'] = 'Not Eligible';
    const hasCoreAssetAndAmountFit =
      lender.supportedAssetTypes.includes(application.assetType) &&
      application.requestedAmount >= lender.minAmount &&
      application.requestedAmount <= lender.maxAmount;

    if (unmatchedReasons.length === 0) {
      suitability = 'Strong Fit';
    } else if (hasCoreAssetAndAmountFit && unmatchedReasons.length <= 2) {
      suitability = 'Conditional Fit';
    }

    let score = Math.max(0, matchedReasons.length * 20 - unmatchedReasons.length * 18);
    if (rules.prioritizeFastTurnaround && lender.turnaroundEstimate.includes('12')) {
      score += 8;
    }

    return {
      lender,
      suitability,
      score,
      matchedReasons,
      unmatchedReasons,
    };
  });

  return results.sort((a, b) => b.score - a.score);
}
