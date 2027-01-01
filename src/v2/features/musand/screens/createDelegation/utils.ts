import moment, {Moment} from 'moment';
import {Util} from 'src/util';
import {DelegationEmployee, DelegationWritePayload} from './types';

function parseMonthKey(value: string): moment.Moment {
  const byKey = moment(value, 'YYYY-MM', true);
  if (byKey.isValid()) {
    return byKey.startOf('month');
  }
  return moment(value).startOf('month');
}

export function buildDelegationWritePayload(params: {
  delegatedMobileNumber: string;
  delegationEmployees: DelegationEmployee[];
  startMonthIso: string;
  endMonthIso: string;
  note: string;
}): DelegationWritePayload | null {
  const delegatedLaborersPOIDetails: DelegationWritePayload['delegatedLaborersPOIDetails'] = [];

  for (const e of params.delegationEmployees) {
    const poiNumber = String(e.id ?? '').trim();
    if (!poiNumber) {
      return null;
    }
    const poiType =
      Util.Functions.getPoiType(poiNumber) ||
      Util.Constants.POI_TYPES.Border_Number;
    delegatedLaborersPOIDetails.push({poiNumber, poiType});
  }

  const delegatedMobileNumber = params.delegatedMobileNumber.trim();
  if (!delegatedMobileNumber || delegatedLaborersPOIDetails.length === 0) {
    return null;
  }

  const startM = parseMonthKey(params.startMonthIso);
  const endM = parseMonthKey(params.endMonthIso);
  if (!startM.isValid() || !endM.isValid()) {
    return null;
  }
  if (endM.isBefore(startM, 'month')) {
    return null;
  }

  const note = params.note.trim();
  return {
    delegatedMobileNumber,
    delegatedLaborersPOIDetails,
    description: note || undefined,
    startMonth: startM.locale('en').format('YYYY-MM'),
    endMonth: endM.locale('en').format('YYYY-MM'),
  };
}

export function formatDelegationMonthYear(
  value: string | Date | Moment | null | undefined,
  format: string = 'MMMM, YYYY',
): string {
  if (!value) {
    return '—';
  }
  const byKey = typeof value === 'string' ? moment(value, 'YYYY-MM', true) : null;
  const m = (byKey && byKey.isValid() ? byKey : moment(value)).startOf('month');
  if (!m.isValid()) {
    return '—';
  }
  return m.locale('en').format(format);
}
