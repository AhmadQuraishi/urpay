import {SET_IS_TABS_SHOW} from '../redux.actions/setIsMenuShow';

function IsTabsShowing(state = true, action) {
    if (action.type === SET_IS_TABS_SHOW) {
        return (action.payload);
    }
    return state;
}

export default IsTabsShowing;
