import {SET_PERSONA} from 'urpay/redux/redux.actions';

function Persona(state = null, {type, payload}) {
  switch (type) {
    case SET_PERSONA:
      return payload ? payload : state;
    default:
      return state;
  }
}

export default Persona;
