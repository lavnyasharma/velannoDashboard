import axios, { endpoints } from './axios';

/**
 * SRA API Service Functions
 */

export const getAPIStatus = () => axios.get(endpoints.dashboard.stats);

export const getAllQueries = (index, limit, min, max, column, value) => {
  const url = column
    ? `/api/get/${index}/${limit}?min=${min}&max=${max}&searchColumn=${column}&searchValue=${value}`
    : `/api/get/${index}/${limit}?min=${min}&max=${max}`;
  return axios.get(url);
};

export const getDbStats = (min, max) => 
  axios.get(`${endpoints.dashboard.stats}?min=${min}&max=${max}`);

export const login = (name, pass) => 
  axios.post(endpoints.auth.login, { userId: name, password: pass });

export const getGrievances = (index, size, min, max, column, value) => {
  const url = column
    ? `/api/getGrievances/${index}/${size}?min=${min}&max=${max}&searchColumn=${column}&searchValue=${value}`
    : `/api/getGrievances/${index}/${size}?min=${min}&max=${max}`;
  return axios.get(url);
};

export const getAssignedGrievance = () => 
  axios.get(endpoints.grievance.assigned);

export const getInProgressGrievance = () => 
  axios.get(endpoints.grievance.inProgress);

export const getDisposedGrievance = () => 
  axios.get(endpoints.grievance.disposed);

export const getClosedGrievance = () => 
  axios.get(endpoints.grievance.closed);

export const getLodgedComplaints = () => 
  axios.get(endpoints.grievance.lodged);

export const getGrievanceDetails = (grievanceId) => 
  axios.get(`${endpoints.grievance.details}?grievanceId=${grievanceId}`);

export const forwardGrievance = (data) => 
  axios.patch(endpoints.grievance.forward, data);

export const changeGrievanceStatus = (data) => 
  axios.patch(endpoints.grievance.statusChange, data);

export const closeGrievance = (data) => 
  axios.post(endpoints.grievance.close, data);

export const getAIAssistance = (grievanceId) => 
  axios.post(endpoints.grievance.aiAssistance, { grievanceId });

export const translateGrievance = (payload) => 
  axios.post(endpoints.grievance.translation, payload);
