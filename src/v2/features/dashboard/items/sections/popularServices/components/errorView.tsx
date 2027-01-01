// @flow

import {memo} from 'react';
import ErrorCard from 'src/v2/features/dashboard/components/errorCard';

const ErrorView = ({onRetry}) => {
  return <ErrorCard height={197} onRetry={onRetry} />;
};
export default memo(ErrorView);
