import {VIEW_STATUS_TYPE} from '../components/templates/dashboardSection';
export interface ISectionProps {
  isRefresh: boolean;
  name?: string;
}

export interface ISectionController<T> {
  status: VIEW_STATUS_TYPE;
  fetchData: () => Promise<void>;
  onRetry?: () => Promise<void>;
  viewAll?: () => void;
  onItemPress?: (item?: T, index?: number, payload?: any) => void;
  data: T[];
}
