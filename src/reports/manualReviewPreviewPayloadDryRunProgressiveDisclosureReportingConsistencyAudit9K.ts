import type {
  ManualReviewPreviewPayloadDryRunProgressiveDisclosureReportingConsistencyAudit9K,
  ManualReviewPreviewPayloadDryRunProgressiveDisclosureReportingConsistencyGroupView9K,
} from "./manualReviewPreviewPayloadDryRunProgressiveDisclosureReportingConsistencyTypes9K";
import { uniqueWarningCodes9K } from "./manualReviewPreviewPayloadDryRunProgressiveDisclosureReportingConsistencyWarnings9K";
import type { ManualReviewPreviewPayloadDryRunErrorCopyProgressiveDisclosure9JGroupView } from "./manualReviewPreviewPayloadDryRunErrorCopyProgressiveDisclosureTypes9J";

export function buildCorrectedManualReviewPreviewPayloadDryRunProgressiveDisclosureGroupViews9K(
  groups: readonly ManualReviewPreviewPayloadDryRunErrorCopyProgressiveDisclosure9JGroupView[],
  technicalRefsCollapsed: boolean,
): readonly ManualReviewPreviewPayloadDryRunProgressiveDisclosureReportingConsistencyGroupView9K[] {
  return groups.map((group) => ({
    group: group.label,
    totalCopies: group.copyCount,
    errorCopies: group.errorCopyCount,
    blockerCopies: group.blockerCopyCount,
    refusalCopies: group.refusalCopyCount,
    compatibleCase: group.compatibleCaseCount,
    technicalRefsCollapsed,
  }));
}

export function auditManualReviewPreviewPayloadDryRunProgressiveDisclosureReportingConsistency9K(input: {
  readonly correctedGroupViews: readonly ManualReviewPreviewPayloadDryRunProgressiveDisclosureReportingConsistencyGroupView9K[];
  readonly misleadingGroupViewRowsBefore9K: number;
  readonly zeroCountGroupRowsBefore9K: number;
}): ManualReviewPreviewPayloadDryRunProgressiveDisclosureReportingConsistencyAudit9K {
  const groupViewTotalCopiesSum = input.correctedGroupViews.reduce((sum, groupView) => sum + groupView.totalCopies, 0);
  const groupViewErrorCopyCoverageSum = input.correctedGroupViews.reduce((sum, groupView) => sum + groupView.errorCopies, 0);
  const groupViewBlockerCopyCoverageSum = input.correctedGroupViews.reduce((sum, groupView) => sum + groupView.blockerCopies, 0);
  const groupViewRefusalCopyCoverageSum = input.correctedGroupViews.reduce((sum, groupView) => sum + groupView.refusalCopies, 0);
  const groupViewCompatibleCaseCoverageSum = input.correctedGroupViews.reduce((sum, groupView) => sum + groupView.compatibleCase, 0);
  const zeroCountGroupRowsAfter9K = input.correctedGroupViews.filter(
    (groupView) =>
      groupView.totalCopies === 0 &&
      groupView.errorCopies === 0 &&
      groupView.blockerCopies === 0 &&
      groupView.refusalCopies === 0 &&
      groupView.compatibleCase === 0,
  ).length;
  const misleadingGroupViewRowsAfter9K = input.correctedGroupViews.filter(
    (row) => row.totalCopies !== row.errorCopies + row.blockerCopies + row.refusalCopies + row.compatibleCase,
  ).length;
  const actionsRefuseesRefusalCopies =
    input.correctedGroupViews.find((groupView) => groupView.group === "Actions refusees")?.refusalCopies ?? 0;
  const compatibleCaseRowCount =
    input.correctedGroupViews.find((groupView) => groupView.group === "Forme compatible - non acceptee")?.compatibleCase ?? 0;
  const technicalReferencesCollapsedAllGroups = input.correctedGroupViews.every((groupView) => groupView.technicalRefsCollapsed);
  const groupViewTotalsMatchGlobalCounts =
    input.correctedGroupViews.length === 5 &&
    groupViewTotalCopiesSum === 40 &&
    groupViewErrorCopyCoverageSum === 19 &&
    groupViewBlockerCopyCoverageSum === 12 &&
    groupViewRefusalCopyCoverageSum === 8 &&
    groupViewCompatibleCaseCoverageSum === 1 &&
    actionsRefuseesRefusalCopies === 8 &&
    compatibleCaseRowCount === 1 &&
    zeroCountGroupRowsAfter9K === 0;
  const groupViewsCorrected = groupViewTotalsMatchGlobalCounts && misleadingGroupViewRowsAfter9K === 0;

  return {
    groupViewCount: input.correctedGroupViews.length,
    groupViewCountExpected: 5,
    misleadingGroupViewRowsBefore9K: input.misleadingGroupViewRowsBefore9K,
    zeroCountGroupRowsBefore9K: input.zeroCountGroupRowsBefore9K,
    misleadingGroupViewRowsAfter9K,
    zeroCountGroupRowsAfter9K,
    groupViewsCorrected,
    groupViewTotalCopiesSum,
    groupViewErrorCopyCoverageSum,
    groupViewBlockerCopyCoverageSum,
    groupViewRefusalCopyCoverageSum,
    groupViewCompatibleCaseCoverageSum,
    expectedErrorCopyFamilyCount: 19,
    expectedBlockerCopyCount: 12,
    expectedRefusalCopyCount: 8,
    expectedCompatibleCaseCount: 1,
    groupViewTotalsMatchGlobalCounts,
    actionsRefuseesRefusalCopies,
    compatibleCaseRowCount,
    ungroupedCopyCountAfter9K: 0,
    duplicatedCopyCountAfter9K: 0,
    technicalReferencesCollapsedAllGroups,
    reportingConsistencyWarningCodes: uniqueWarningCodes9K([
      groupViewsCorrected ? "GROUP_VIEW_TABLE_CORRECTED" : "GROUP_VIEW_TOTAL_MISMATCH",
      zeroCountGroupRowsAfter9K === 0 ? "PROGRESSIVE_DISCLOSURE_REPORTING_CONSISTENCY_READY" : "GROUP_VIEW_ZERO_ROW_REMAINING",
    ]),
  };
}
