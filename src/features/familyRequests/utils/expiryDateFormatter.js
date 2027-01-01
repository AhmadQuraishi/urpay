//@flow

export const expiryDateFormatter = (
  value: string,
  separator: string
): boolean | string => {
  const removedFormatValue = value.trim().replace(/[^0-9]/g, '');
  const checkNumber = new RegExp('^[0-9]*$', 'g');
  const isValidNumber = checkNumber.test(removedFormatValue);
  if (!isValidNumber) {
    return false;
  }
  if (removedFormatValue.length > 4) {
    const day = parseInt(removedFormatValue.substring(0, 2), 10);
    const month = parseInt(removedFormatValue.substring(2, 4), 10);
    if (month < 1 || month > 12) {
      return false;
    }

    if (day < 1 || day > 31) {
      return false;
    }
    return `${removedFormatValue.substring(
      0,
      2
    )}${separator}${removedFormatValue.substring(2, 4)}${separator}${removedFormatValue.substring(
      4
    )}`;
  } else if (removedFormatValue.length > 2) {
    return `${removedFormatValue.substring(
      0,
      2
    )}${separator}${removedFormatValue.substring(2)}`;
  } else {
    return removedFormatValue;
  }
};
