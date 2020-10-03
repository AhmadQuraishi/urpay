import type {ToastTypes} from '../variable/types';

export const SET_TOAST_ACTION = 'set-toast-action';

export const SetToast = (type: ToastTypes, message: string) => {
    return ({type: SET_TOAST_ACTION, payload: {type, message}});
};


