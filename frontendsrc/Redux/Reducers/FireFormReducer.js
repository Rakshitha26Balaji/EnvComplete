import * as actions from "../Actions/types";

const initialState = {
  fireformSubmitStatus: "",
  FireformData:[]
};

export default function FireFormReducer(state = initialState, action) {
  switch (action.type) {
    case actions.FIREFORM_SUBMIT_STATUS:
      return {
        ...state,
        fireformSubmitStatus: action.payload,
      }
      
      case actions.GET_ALL_FIREFORMDATA:
      return {
        ...state,
        FireformData: action.payload,
      }
     

    default:
      return state;
  }
}
