import {APIHeaderType} from '../utils';

export type CallAPITypes = (
  type: 'post' | 'put' | 'get' | 'delete',
  apiURL: {url: string; type: string},
  body: any,
  header?: APIHeaderType | {},
  params?: any,
  config?: any,
  invalidateCache?: boolean,
  reactQueryOptions?: ReactQueryOptionsTypes | {},
  cacheDiskOptions?: {
    enabled: boolean;
    TTL: number;
  }
) => Promise<void>;

export type ReactQueryOptionsTypes = {
  refetchOnWindowFocus: boolean;
  refetchOnMount: boolean;
  refetchOnReconnect: boolean;
  retry: boolean;
  staleTime: number;
};

export type GetIsGiftMode = () => void;
