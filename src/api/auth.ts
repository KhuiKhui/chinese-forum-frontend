import axios from 'axios';
import { unpack } from './endpoints';
import type UserData from '../models/user';

export interface AuthData {
  id: number;
  username: string;
  signedToken: string;
}

export async function authenticate(
  username: string,
  password: string,
): Promise<UserData> {
  const response = await axios.post('http://localhost:8000/login', {
    username: username,
    password: password,
  });

  const data = unpack<UserData>(response.data);

  return data;
}

export async function login(
  username: string,
  password: string,
): Promise<AuthData> {
  const response = await axios.post('http://localhost:8000/login', {
    username: username,
    password: password,
  });
  // .catch((error) => {
  //   if (error.response) {
  //     console.log(error.response.data);
  //     console.log(error.response.status);
  //     console.log(error.response.headers);
  //   } else {
  //     console.log(error.message);
  //   }
  //   console.log(error.config);
  // });

  const data = unpack<AuthData>(response.data);

  if (!data) {
    localStorage.removeItem('jwt');
  } else {
    localStorage.setItem('userID', data.id.toString());
    localStorage.setItem('username', data.username);
    localStorage.setItem('jwt', data.signedToken);
    localStorage.setItem('isLoggedIn', 'true');
  }

  return data;
}

export async function signup(
  username: string,
  password: string,
): Promise<AuthData> {
  const response = await axios.post('http://localhost:8000/signup', {
    username: username,
    password: password,
  });
  // .catch((error) => {
  //   if (error.response) {
  //     console.log(error.response.data);
  //     console.log(error.response.status);
  //     console.log(error.response.headers);
  //   } else {
  //     console.log(error.message);
  //   }
  //   console.log(error.config);
  // });

  const data = unpack<AuthData>(response.data);

  if (!data) {
    localStorage.removeItem('jwt');
  } else {
    localStorage.setItem('userID', data.id.toString());
    localStorage.setItem('username', data.username);
    localStorage.setItem('jwt', data.signedToken);
    localStorage.setItem('isLoggedIn', 'true');
  }

  return data;
}

export function logout() {
  localStorage.clear();
}
