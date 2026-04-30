import { CONFIG } from 'src/config-global';
import axios, { endpoints } from 'src/utils/axios';

import { setSession } from './utils';
import { STORAGE_KEY } from './constant';

/** **************************************
 * Sign in
 *************************************** */
export const signInWithPassword = async ({ userId, password }) => {
  try {
    const params = { userId, password };

    const res = await axios.post(endpoints.auth.login, params);

    const { token } = res.data;

    if (!token?.accessToken) {
      throw new Error('Access token not found in response');
    }

    setSession(token.accessToken);
    if (token.role) {
      localStorage.setItem('role', token.role);
    }
  } catch (error) {
    console.error('Error during sign in:', error);
    throw error;
  }
};

/** **************************************
 * Sign up
 *************************************** */
export const signUp = async ({ email, password, firstName, lastName }) => {
  const params = {
    email,
    password,
    firstName,
    lastName,
  };

  try {
    const res = await axios.post(endpoints.auth.signUp, params);

    const { accessToken } = res.data;

    if (!accessToken) {
      throw new Error('Access token not found in response');
    }

    sessionStorage.setItem(STORAGE_KEY, accessToken);
  } catch (error) {
    console.error('Error during sign up:', error);
    throw error;
  }
};

/** **************************************
 * Sign out
 *************************************** */
export const signOut = async () => {
  try {
    await setSession(null);
    localStorage.removeItem('role');
  } catch (error) {
    console.error('Error during sign out:', error);
    throw error;
  }
};
