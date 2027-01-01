//@flow
import type {
  SawaCatalogType,
  SawaProductType,
  SawaProviderType,
  SawaValidateResType,
} from 'src/features/telecom/api/sawaRecharge.types';

export type CommonScreensParams = {
  provider: SawaProviderType,
  product: SawaProductType,
  catalog: SawaCatalogType,
  rechargerName?: string,
  mobileNumber: string,
  apiNumber: string,
  executeData: SawaValidateResType,
};

export type ScreenProps<T> = {
  route: {params: T | undefined},
  navigation: Object,
};
