import axios from 'axios';

import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

const axiosInstance = axios.create({ baseURL: CONFIG.serverUrl });

axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = sessionStorage.getItem('jwt_access_token');
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject((error.response && error.response.data) || 'Something went wrong!')
);

export default axiosInstance;

// ----------------------------------------------------------------------

export const fetcher = async (args) => {
  try {
    const [url, config] = Array.isArray(args) ? args : [args];

    const res = await axiosInstance.get(url, { ...config });

    return res.data;
  } catch (error) {
    console.error('Failed to fetch, returning mock fallback:', error);
    return {}; // Return empty object as fallback
  }
};

// ----------------------------------------------------------------------

export const endpoints = {
  chat: '/api/chat',
  kanban: '/api/kanban',
  calendar: '/api/calendar',
  auth: {
    me: '/api/auth/me',
    signIn: '/api/auth/sign-in',
    signUp: '/api/auth/sign-up',
    login: '/api/dashboard/dashboardlogin',
  },
  grievance: {
    list: '/api/grievance',
    details: '/api/grievance/getonegrievance',
    register: '/api/grievance/registergrievance',
    status: '/api/grievanceStatus',
    assigned: '/api/dashboard/getassignedgrievance/assigned',
    pending: '/api/dashboard/getassignedgrievance/Pending',
    inProgress: '/api/dashboard/getassignedgrievance/In-Progress',
    disposed: '/api/dashboard/getassignedgrievance/Disposed',
    closed: '/api/dashboard/getassignedgrievance/Closed',
    lodged: '/api/dashboard/getlodgedcomplaints',
    forward: '/api/dashboard/forward',
    statusChange: '/api/dashboard/statuschange',
    close: '/api/dashboard/closegrivance',
    aiAssistance: '/api/dashboard/aiassistance',
    translation: '/api/grievance/translation',
  },
  dashboard: {
    stats: '/api/getDBStats',
    usage: '/api/getUsage',
    assigneeList: '/api/dashboard/assigneelist',
  },
};
