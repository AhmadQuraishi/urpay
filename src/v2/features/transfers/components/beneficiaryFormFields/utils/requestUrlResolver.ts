/**
 * Resolve request URL placeholders and parse API parameters
 */

import {PARAM_NAME_MAPPING} from '../constants';

export function resolveUrlPlaceholders(
  url: string,
  formValues: Record<string, any>,
  context: Record<string, any>
): string {
  return url.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    const value = formValues[key] || context[key];
    return value !== undefined && value !== null ? String(value) : match;
  });
}

export function parseParameters(
  parameters: {
    required?: string[];
    optional?: string[];
  },
  formValues: Record<string, any>,
  context: Record<string, any>
): Record<string, any> {
  if (!parameters || typeof parameters !== 'object') return {};

  const required = parameters?.required;
  if (!required?.length) return {};

  const paramNames = required?.map((value) => value.trim()) ?? [];
  const params: Record<string, any> = {};

  const defaultValues: Record<string, any> = {
    maximumRecords: 100,
    limit: 100,
    offset: 0,
  };

  paramNames.forEach((paramName) => {
    const lookupKey = PARAM_NAME_MAPPING[paramName] || paramName;
    const value = formValues[lookupKey] || context[lookupKey];

    if (value !== undefined && value !== null && value !== '') {
      params[paramName] = value;
    } else if (defaultValues.hasOwnProperty(paramName)) {
      params[paramName] = defaultValues[paramName];
    }
  });

  return params;
}
