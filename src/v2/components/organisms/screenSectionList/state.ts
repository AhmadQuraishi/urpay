import { Action, ActionType, IState } from './types';

export const initialState = <T>(search?: string, filter?: any): IState<T> => ({
  responseData: [],
  loading: true,
  refreshing: false,
  error: false,
  hasMore: false,
  hasFetched: false,
  response: undefined,
  search,
  filter,
});

export const reducer = <T>(state: IState<T>, action: Action<T>): IState<T> => {
  switch (action.type) {
    case ActionType.FETCH_START:
      return { ...state, loading: true, error: false };
    case ActionType.FETCH_SUCCESS: {
      // If we're refreshing, replace data, otherwise append
      const newData = (action.payload.data as T[]) || [];
      const isRefreshing = state.refreshing;
      const nextResponseData = isRefreshing
        ? newData
        : [...state.responseData, ...newData];
      const total = (action.payload as any)?.pagination?.total;
      const nextHasMore =
        typeof total === 'number'
          ? nextResponseData.length < total
          : state.hasMore;

      return {
        ...state,
        loading: false,
        refreshing: false,
        error: false,
        hasFetched: true,
        response: action.payload,
        responseData: nextResponseData,
        hasMore: nextHasMore,
      };
    }
    case ActionType.FETCH_ERROR:
      return {
        ...state,
        loading: false,
        refreshing: false,
        error: true,
        hasMore: false,
      };
    case ActionType.REFRESH_START:
      return { ...state, loading: true, hasMore: true };
    case ActionType.RESET_DATA:
      return {
        ...state,
        responseData: [],
        response: undefined,
        hasFetched: false,
      };
    case ActionType.RESET_AND_RELOAD:
      return {
        ...state,
        responseData: [],
        response: undefined,
        loading: true,
        refreshing: false,
        hasMore: false,
        hasFetched: false,
      };
    case ActionType.SET_HAS_MORE:
      return { ...state, hasMore: action.payload };
    case ActionType.SET_SEARCH:
      return { ...state, search: action.payload };
    case ActionType.SET_FILTER:
      return { ...state, filter: action.payload };
    case ActionType.SET_PARAMS_AND_REFRESH:
      return {
        ...state,
        search: action.payload.search,
        filter: action.payload.filter,
        // Keep existing data visible during search/filter to prevent empty state flash
        // responseData will be replaced when fetch completes
        // responseData: state.responseData,
        // response: state.response,
        // refreshing: true,
        responseData: [],
        loading: false,
        response: undefined,
        refreshing: false,
        hasFetched: false,
      };
       case ActionType.REFRESH:
      return {
        ...state,
        responseData: [],
        response: undefined,
        loading: true,
        refreshing: true,
        hasMore: false,
        hasFetched: false,
      };
    default:
      return state;
  }
};
