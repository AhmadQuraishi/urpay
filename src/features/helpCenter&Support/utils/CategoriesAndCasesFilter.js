import {Platform} from 'react-native';

export const sortAndFilterCases = (items, userTier, state) => {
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

export const filterByConditions = (items, state) => {
  return items.filter((item) => {
    const {conditions = [], conditionsLogicalOperator: logicalOperator = ''} =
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

// Function to evaluate a single condition
const evaluateCondition = (condition, state) => {
  const {field, operator, value} = condition;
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
