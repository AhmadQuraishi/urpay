/**
 * Shared constants for Qatta feature
 */

/**
 * Default group ID for individual (non-group) Qattas
 * All individual Qattas belong to the same virtual group with ID '1'
 */
export const INDIVIDUAL_GROUP_ID = '1';

/**
 * Status categories
 */
export const STATUS_CATEGORIES = {
    UNSETTLED: 'UNSETTLED',
    SETTLED: 'SETTLED',
    REJECTED: 'REJECTED',
    ACTIVE: 'ACTIVE',
    CLOSED: 'CLOSED',
} as const;

/**
 * Group member status categories
 */
export const GROUP_STATUS_CATEGORIES = {
    ACTIVE: 'ACTIVE',
    ARCHIVED: 'ARCHIVED',
    OPEN: 'OPEN',
} as const;

/**
 * Default pagination
 */
export const DEFAULT_PAGE_SIZE = 10;
