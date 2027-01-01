import { NativeScrollEvent, NativeSyntheticEvent, StyleProp, ViewStyle } from "react-native";
import { LabelTranslationType } from "../../atoms/text";

export interface UseControllerProps<T> {
  fetchData: (
    request?: ISectionListRequest
  ) => Promise<ISectionListResponse<T>>;
  pageCount: number;
  refreshable: boolean;
  search?: string;
  filter?: any;
  groupingFunction?: (data: T[]) => Section<T>[];
  isIdel?: boolean;
  version?: string;
  hasMoreResolver?: (response: ISectionListResponse<T>) => boolean;
  hasMoreOverride?: boolean;
  getNextPagination?: (prev?: ISectionListResponse<T>) => any;
  skeletonNumber?: number;
}

export enum ActionType {
  FETCH_START = 'FETCH_START',
  FETCH_SUCCESS = 'FETCH_SUCCESS',
  FETCH_ERROR = 'FETCH_ERROR',
  REFRESH_START = 'REFRESH_START',
  RESET_DATA = 'RESET_DATA',
  RESET_AND_RELOAD = 'RESET_AND_RELOAD',
  REFRESH = 'REFRESH',
  SET_HAS_MORE = 'SET_HAS_MORE',
  SET_SEARCH = 'SET_SEARCH',
  SET_FILTER = 'SET_FILTER',
  SET_PARAMS_AND_REFRESH = 'SET_PARAMS_AND_REFRESH',
}

export interface IState<T> {
  responseData: T[];
  loading: boolean;
  refreshing: boolean;
  error: boolean;
  hasMore: boolean;
  hasFetched: boolean;
  response: ISectionListResponse<T> | undefined;
  search?: string;
  filter?: any;
}

interface IFetchStartAction {
  type: ActionType.FETCH_START;
}

interface IFetchSuccessAction<T> {
  type: ActionType.FETCH_SUCCESS;
  payload: ISectionListResponse<T>;
}

interface IFetchErrorAction {
  type: ActionType.FETCH_ERROR;
}

interface IRefreshStartAction {
  type: ActionType.REFRESH_START;
}

interface IResetDataAction {
  type: ActionType.RESET_DATA;
}

interface IResetAndRefreshAction {
  type: ActionType.RESET_AND_RELOAD;
}

interface IRefreshAction {
  type: ActionType.REFRESH;
}

interface ISetHasMoreAction {
  type: ActionType.SET_HAS_MORE;
  payload: boolean;
}

interface ISetSearchAction {
  type: ActionType.SET_SEARCH;
  payload: string;
}

interface ISetFilterAction {
  type: ActionType.SET_FILTER;
  payload: any;
}

export type Action<T> =
  | IFetchStartAction
  | IFetchSuccessAction<T>
  | IFetchErrorAction
  | IRefreshStartAction
  | IResetDataAction
  | IResetAndRefreshAction
  | IRefreshAction
  | ISetHasMoreAction
  | ISetSearchAction
  | ISetFilterAction
  | {
      type: ActionType.SET_PARAMS_AND_REFRESH;
      payload: {search?: string; filter?: any};
    };

export interface IPagination {
  limit?: number;
  offset?: number;
  total: number;
  pageSize?: number;
  page?: number;
}

export interface ISectionListResponse<T> {
  data?: Section<T>[];
  pagination?: IPagination;
  errorCode?: string;
}

export interface Section<T> {
  title?: LabelTranslationType;
  data: T[];
  index: number;
}

export interface ISectionListRequest {
  filter?: any;
  pagination?: IPagination;
  search?: string;
}

export interface IScreenSectionListProps<T> {
  renderItem: (
    item: T,
    index: number,
    section: Section<T>
  ) => React.ReactElement;
  groupingFunction: (data: T[]) => Section<T>[];
  renderSectionHeader?: (section: Section<T>) => React.ReactElement;
  fetchData: (
    request?: ISectionListRequest
  ) => Promise<ISectionListResponse<T>>;
  skeletonNumber?: number;
  refreshable?: boolean;
  isIdel?: boolean;
  idleView?: React.ReactNode;
  emptyView?: React.ReactNode;
  errorView?: React.ReactNode;
  headerView?: React.ReactNode;
  footerView?: React.ReactNode;
  itemSeparatorView?: React.ReactNode;
  sectionSeparatorView?: React.ReactNode;
  search?: string;
  filter?: any;
  version?: string;
  hasMoreResolver?: (response: ISectionListResponse<T>) => boolean;
  keyExtractor?: (item: T, index: number) => string;
  sectionListStyle?: {
    style?: StyleProp<ViewStyle>
    contentContainerStyle?: StyleProp<ViewStyle>
  }
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  onContentSizeChange?: (contentWidth: number, contentHeight: number) => void;
}

export interface IScreenSectionProps<T> extends Omit<IScreenSectionListProps<T>, 'filter' | 'search'> {}