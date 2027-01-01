import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {IScreenProps} from '../screen';
import {
  ISectionListRequest,
  ISectionListResponse,
} from 'src/v2/components/organisms/screenSectionList';

export interface IContact {
  mobile: string;
  fullName: string;
  name?: {ar?: string; en?: string};
  isURPay?: boolean;
  profilePic?: string;
  img?: string;
  id?: string;
  [key: string]: any;
}

export type ContactFilterType =
  | 'Urpay'
  | 'Non-urpay'
  | 'All-Contacts'
  | 'Custom';

export interface IContactFilter {
  type: ContactFilterType;
  title?: LabelTranslationType;
  fetchData?: (
    request?: ISectionListRequest
  ) => Promise<ISectionListResponse<IContact>>;
  filterData?: (contacts: IContact[]) => IContact[];
}

export interface IScreenWithContactListHeaderProps extends IScreenHeaderProps {
  defaultFilter?: string;
  showAddContact?: boolean;
}

export interface IScreenWithContactListProps extends Omit<
  IScreenProps,
  'headerProps'
> {
  headerProps?: IScreenWithContactListHeaderProps;
  isMultipleSelection?: boolean;
  onSelectContact?: (contact: IContact) => void;
  onSelectContacts?: (contacts: IContact[]) => void;
  onAddNewContact?: (contact: IContact) => void;
  filters?: IContactFilter[];
}
