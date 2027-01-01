export const FilterDataWithSearchKey = (data: Array<any>, dataKeys: Array<any>, searchKey: String) => {
  if (!dataKeys || dataKeys.length === 0 || !searchKey || searchKey === '') {
    return data;
  }

  // Convert the searchKey into an array of search terms
  const searchTerms = searchKey.toLowerCase().split(' ');

  return data?.filter((dataVal) => {
    // Check if any data key matches all search terms
    return dataKeys?.some((dataKey) => {
      if (dataVal?.[dataKey] && typeof dataVal[dataKey] === 'string') {
        // Convert the value into lowercase and split it into parts
        const valueParts = dataVal[dataKey].toLowerCase().split(' ');

        // Check if all search terms exist in the valueParts array
        return searchTerms.every((term) =>
          valueParts.some((part) => part.startsWith(term)),
        );
      }
      return false;
    });
  });
};
