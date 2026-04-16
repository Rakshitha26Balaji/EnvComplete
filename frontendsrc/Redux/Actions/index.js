import * as actions from "./types";

export const saveMrotTrackdata = (data) => {
  return {
    type: actions.SET_TRACK_DATA,
    payload: data,
  };
};

export const getMaintenanceData = (data) => {
  return {
    type: actions.MAINTENANCE_DATA,
    payload: data,
  };
};
export const getRepairData = (data) => {
  return {
    type: actions.REPAIR_DATA,
    payload: data,
  };
};

export const getOperationData = (data) => {
  return {
    type: actions.OPERATION_DATA,
    payload: data,
  };
};
export const getTrainingData = (data) => {
  return {
    type: actions.TRAINING_DATA,
    payload: data,
  };
};
export const getMESData = (data) => {
  return {
    type: actions.MES_DATA,
    payload: data,
  };
};


export const getConfigDetails = (data) => {
  return {
    type: actions.PROJECT_CONFIG,
    payload: data,
  };
};

// tO CHECK THE SERVER STATUS
export const getServerStatus = (data) => {
  return {
    type: actions.SERVER_STATUS,
    payload: data,
  };
};

