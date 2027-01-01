// @flow

import {memo} from 'react';
import ErrorCard from 'src/v2/features/dashboard/components/errorCard';

interface IErrorViewProps {
  onRetry: (() => Promise<void>) | undefined;
  height?: number;
}

const ErrorView: React.FC<IErrorViewProps> = ({onRetry, height = 300}) => {
  return <ErrorCard height={height} onRetry={onRetry} />;
};
export default memo(ErrorView);
