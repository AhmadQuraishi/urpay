import {SET_COMING_SOON} from '../redux.actions/setShowComingSoon';

function ShowComingSoon(state = false, action) {
    if (action.type === SET_COMING_SOON) {
        return (action.payload);
    }
    return state;
}

export default ShowComingSoon;
