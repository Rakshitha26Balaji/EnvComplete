import * as actions from "../Actions/types";


const initialState = {
  trackData: [],
  serverStatus:[],

  MaintenanceData: [],
  MESData: [],

  RepairData: [],

  OperationData: [],
  TrainingData: [],
  configDetails:[],
  UserProfileData:[],
  submitStatus:null,
  updateStatus:null,
  deleteStatus:null,
};

export default function MROTDataSavingReducer(state = initialState, action) {
  switch (action.type) {
    case actions.SET_TRACK_DATA:
      return {
        ...state,

        trackData: action.payload,
      };

    case actions.MAINTENANCE_DATA:
      return {
        ...state,

        MaintenanceData: action.payload,
      };
      case actions.MES_DATA:
        return {
          ...state,
  
          MESData: action.payload,
        };  

      
    case actions.REPAIR_DATA:
      return {
        ...state,

        RepairData: action.payload,
      };
    case actions.OPERATION_DATA:
      return {
        ...state,

        OperationData: action.payload,
      };

    case actions.TRAINING_DATA:
      return {
        ...state,

        TrainingData: action.payload,
      };

      case actions.PROJECT_CONFIG:
        return {
          ...state,
  
          configDetails: action.payload,
        };

        case actions.SERVER_STATUS:
        return {
          ...state,
  
          serverStatus: action.payload,
        };

        case actions.USER_PROFILE_GETDATA:
          return {
            ...state,
    
            UserProfileData: action.payload,
          };
          
          case actions.PROFILE_SUBMIT_STATUS:
            return {
              ...state,
      
              submitStatus: action.payload,
            };
            case actions.PROFILE_UPDATE_STATUS:
              return {
                ...state,
        
                updateStatus: action.payload,
              };
              case actions.PROFILE_DELETE_STATUS:
              return {
                ...state,
        
                deleteStatus: action.payload,
              };

               
    default:
      return state;
  }
}
