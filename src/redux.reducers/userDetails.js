import {SET_USER_DETAILS} from "../redux.actions/setUserDetails";

export type UserDetailsType = {
    id: string,
    mobile: string,
    idType: string,
    walletTier:string,
    walletNumber:string,
}

function UserDetails(state = {}, action) {
    if (action.type === SET_USER_DETAILS) {
        console.log('User Details: ', action.payload);
        return action.payload
    }
    return state;

}

export default UserDetails
