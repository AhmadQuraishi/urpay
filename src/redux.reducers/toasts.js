import {SET_TOAST_ACTION} from '../redux.actions/setToast';

const Toasts = (state = null, action) => {
    if (action.type === SET_TOAST_ACTION) {
        //clear state
        if (action.payload.type === null) {
            return null;
        }
        return (action.payload);
    }
    return state;
};

export default Toasts;
