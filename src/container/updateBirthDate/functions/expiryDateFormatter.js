// @flow

export const expiryDateFormatter = (
  value: string,
  prevValue: string
): string | boolean => {
  const removedFormatValue = value.trim().replace(/\./g, '');
  // validate date format
  const checkNumber = new RegExp('^[0-9]*$', 'g');
  const isValidNumber = checkNumber.test(removedFormatValue);

  if (isValidNumber === false) {
    return false;
  }

  if (removedFormatValue.length > 4) {
    return `${removedFormatValue.substring(
      0,
      2
    )}.${removedFormatValue.substring(2, 4)}.${removedFormatValue.substring(
      4
    )}`;
  } else if (removedFormatValue.length > 2) {
    return `${removedFormatValue.substring(
      0,
      2
    )}.${removedFormatValue.substring(2)}`;
  } else {
    return `${removedFormatValue.substring(0)}`;
  }
};
