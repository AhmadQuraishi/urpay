import {IContact} from '../../types';

export interface IAddNewNumberProps {
  onConfirm: (contact: IContact) => void;
  onClose?: () => void;
}
