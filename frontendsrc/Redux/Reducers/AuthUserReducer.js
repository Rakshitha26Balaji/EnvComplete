import * as actions from "../Actions/types";

// const initialState = {
//   LoginStatus:0,
//   UserLoginData:[],
//   UserMessage:'',
// };
const user = JSON.parse(localStorage.getItem("user"));
//console.log("storage user", )
  const initialState = user
    ? { LoginStatus: 1, user, }
    : { LoginStatus: 0, user: null };


export default function AuthUserReducer(state = initialState, action) {
  switch (action.type) {
    case actions.LOGIN_SUCCESS:
      return {
        ...state,
        // UserLoginData: action.payload,
        user: action.payload,
        LoginStatus:1,
      }
      
      case actions.LOGIN_FAIL:
      return {
        ...state,
        // UserLoginData: action.payload,
        user: null,
        LoginStatus:0,
      }
      case actions.LOGOUT:
        return {
          ...state,
          user:null,
        //   UserLoginData: action.payload,
          LoginStatus:0
        }
        case actions.SET_MESSAGE:
            return {
              ...state,
              UserMessage: action.payload,
            
            }

    default:
      return state;
  }
}
