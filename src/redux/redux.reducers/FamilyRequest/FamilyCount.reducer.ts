import {SET_FAMILY_COUNT} from 'urpay/redux/redux.actions';

type InitialStateType = {count: number; source: string};

const FamilyCount = (
  state: InitialStateType = {count: 0, source: 'redux'},
  {type, payload}
) => {
  switch (type) {
    case SET_FAMILY_COUNT:
      return payload;
    default:
      return state;
  }
};

export default FamilyCount;
