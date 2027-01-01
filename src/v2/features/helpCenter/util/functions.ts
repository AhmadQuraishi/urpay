import getTestId from 'urpay/utils/getTestId';
import moment from 'moment';
import {
  INTERNATIONAL_TRANSFER,
  LOCAL_TRANSFER,
  WALLET_MANAGEMENT,
  ACCOUNT_NOT_ACTIVE,
  AMOUNT_NOT_REFUNDED,
  AMOUNT_NOT_RECEIVED,
  ROUTE,
  MARKDOWN,
} from './constants';
import { Platform } from 'react-native';
import { PrivateRoutes } from 'src/routes/RoutesList';
import { getCases } from 'src/database/firestore/managers/helpAndSupport';
import { HELP_CENTER_ROUTES } from '../routes/constants';

export const dateFormatter = (dateString) => {
  const dateArr = dateString?.split(' ');
  try {
    return moment(dateArr[0], 'MM/DD/YYYY').locale('en').format('DD.MM.YYYY');
  } catch (e) {
    return dateArr?.[0] || '';
  }
};
export const timeFormatter = (dateString) => {
  const dateArr = dateString?.split(' ');
  try {
    const date = dateArr[1]?.split(':');
    return date[0] + ':' + date[1];
  } catch (e) {
    return dateArr?.[1] || '';
  }
};

export const displayCategory = (serviceCateogry, t) => {
  try {
    if (serviceCateogry === INTERNATIONAL_TRANSFER) {
      return t('Help.InternationalTransfer');
    } else if (serviceCateogry === LOCAL_TRANSFER) {
      return t('Help.LocalTransfer');
    } else if (serviceCateogry === WALLET_MANAGEMENT) {
      return t('Help.WalletManagment');
    } else {
      return t('Help.Cards');
    }
  } catch (e) {
    return serviceCateogry;
  }
};

export const getReopenReason = (reopenReason, t) => {
  try {
    if (reopenReason === ACCOUNT_NOT_ACTIVE) {
      return t('Help.ReopenDetails.Option1');
    } else if (reopenReason === AMOUNT_NOT_REFUNDED) {
      return t('Help.ReopenDetails.Option2');
    } else if (reopenReason === AMOUNT_NOT_RECEIVED) {
      return t('Help.ReopenDetails.Option3');
    } else {
      return t('Help.ReopenDetails.Option4');
    }
  } catch (e) {
    return reopenReason;
  }
};

export const sortAndFilter = (items, userTier, state) => {
  try {
    let updatedItems = items;
    // Filter by platform
    updatedItems = filterByPlatform(updatedItems);
    // Filter by tier
    updatedItems = filterByTier(updatedItems, userTier);
    // Filter by conditions
    updatedItems = filterByConditions(updatedItems, state);
    // Sort by priority
    updatedItems = sortByPriority(updatedItems);
    return updatedItems;
  } catch (error) {
    console.error('Error in sorting or filtering the data.');
    return [];
  }
};

export const sortByPriority = (items) => {
  return items.sort((a, b) => a.priority - b.priority);
};

export const filterByPlatform = (items) => {
  return items.filter((category) => {
    const platforms = category.platform;
    // If platform field doesn't exist, don't filter out this document.
    if (!platforms) {
      return true;
    }
    // If platform field exists, filter based on the platform.
    return platforms.includes(Platform.OS);
  });
};

export const filterByTier = (items, userTier) => {
  return items.filter((category) => {
    const tiers = category.tiers;
    // If tiers field doesn't exist, don't filter out this document.
    if (!tiers) {
      return true;
    }
    // If tiers field exists, filter based on the user's tier.
    return tiers.includes(userTier);
  });
};

const getValue = (xpath, state) => {
  const keys = xpath.split('.');

  let value = state;
  keys.forEach((key) => {
    if (value) {
      value = value[key];
    }
  });

  return value;
};

// Function to evaluate a single condition
const evaluateCondition = (condition, state) => {
  const { field, operator, value } = condition;
  const userValue = getValue(field, state); // Use getValue to get the value from Redux

  // Evaluate based on the operator
  switch (operator) {
    case 'equal':
      return userValue === value;
    case 'not-equal':
      return userValue !== value;
    case 'in':
      return Array.isArray(value) && value.includes(userValue);
    case 'not-in':
      return Array.isArray(value) && !value.includes(userValue);
    default:
      return false;
  }
};

export const filterByConditions = (items, state) => {
  return items.filter((item) => {
    const { conditions = [], conditionsLogicalOperator: logicalOperator = '' } =
      item;

    if (conditions.length) {
      // Evaluate conditions based on logicalOperator ('and' or 'or')
      switch (logicalOperator) {
        case 'and':
          return conditions.every((cnd) => evaluateCondition(cnd, state)); // All conditions must be true
        case 'or':
          return conditions.some((cnd) => evaluateCondition(cnd, state)); // At least one condition must be true
        default:
          // If no valid logical operator
          if (conditions.length === 1) {
            return evaluateCondition(conditions[0], state);
          } else {
            return false;
          }
      }
    } else {
      return true; // If no conditions, include the item
    }
  });
};

export const getNextRoute = async (selectedOption) => {
  try {
    let nextRoute: any = null;

    // Attempt to fetch cases for the selected option
    console.log('selectedOption action ---->', selectedOption.action);
    console.log('selectedOption.documentRef', selectedOption.documentRef);
    const cases = await getCases(selectedOption.documentRef);

    if (cases && cases.length > 0) {
      // 1. If cases exist, set the next route to the CASE_SELECTION screen
      // Remove documentRef from cases to avoid circular reference error during navigation serialization
      nextRoute = {
        screen: HELP_CENTER_ROUTES.CASE_SELECTION,
        params: { cases: cases },
      };
    } else if (selectedOption.action) {
      // 2. If no cases, check the action object
      // with two possible types 'route' or 'markdown'
      const { type  } = selectedOption.action;

      if (type === ROUTE) {
        const {
          parentScreen,
          screen,
          params: remoteParams = {},
        } = selectedOption.action.route;

        const { code = '' } = selectedOption;

        const params = { ...remoteParams, code, classificationCode: code ,};

        // if parent screen exists navigate to it with 'screen' name passed as params
        // otherwise screen and params are used as is
        nextRoute = {
          screen: parentScreen ?? screen,
          params: parentScreen ? { ...params, screen } : params,
        };
      } else if (type === MARKDOWN) {
        nextRoute = {
          screen: PrivateRoutes.HELP_AND_SUPPORT.MARKDOWN_VIEW,
          params: {
            content: selectedOption.action[MARKDOWN],
            title: selectedOption.action.title,
          },
        };
      }
    } else {
      // 3. If no action is found, set the fallback route
      nextRoute = {
        screen: HELP_CENTER_ROUTES.createTicket,
        params: { classificationCode: selectedOption?.code ?? '', config: selectedOption?.config },
      };
    }
    console.log('Next Route to return: ', nextRoute);
    return nextRoute;
  } catch (error) {
    // Return a fallback route in case of an error
    console.error('Error navigating based on cases or action:', error);
  }
};
