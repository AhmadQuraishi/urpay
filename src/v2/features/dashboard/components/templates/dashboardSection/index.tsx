import React from 'react';
import {VIEW_STATUS} from '../../../constants';

export type VIEW_STATUS_TYPE = (typeof VIEW_STATUS)[keyof typeof VIEW_STATUS];
export interface DashboardSectionProps {
  status: VIEW_STATUS_TYPE;
  loadingView: React.ReactNode;
  emptyView: React.ReactNode;
  errorView: React.ReactNode;
  children?: React.ReactNode;
}

const DashboardSectionItem: React.FC<DashboardSectionProps> = ({
  status,
  loadingView,
  emptyView,
  errorView,
  children,
}) => {
  return (
    <>
      {status === VIEW_STATUS.ERROR && errorView}
      {status === VIEW_STATUS.EMPTY && emptyView}
      {status === VIEW_STATUS.LOADING && loadingView}
      {status === VIEW_STATUS.SUCCESS && children}
      {status === VIEW_STATUS.NONE && null}
    </>
  );
};

export default React.memo(DashboardSectionItem);
