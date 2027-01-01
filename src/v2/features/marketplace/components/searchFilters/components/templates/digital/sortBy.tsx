import React from 'react';
import {RadioGroup} from 'src/v2/components/organisms/radioGroup';
import {SORT_BY_OPTIONS} from 'src/v2/features/marketplace/components/searchFilters/components/templates/util';

const SortBy = ({
  value,
  handleOnChange,
}: {
  value?: string;
  handleOnChange: (value: string) => void;
}) => {
  const options = React.useMemo(() => {
    return SORT_BY_OPTIONS;
  }, []);
  return (
    <RadioGroup
      options={options}
      value={value}
      onValueChange={handleOnChange}
      showSelectionBackground={true}
      withRadius
      withBorder
    />
  );
};

export default SortBy;
