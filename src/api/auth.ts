import axios from 'axios';

export interface Payload {
  meta: string;
  data: Record<string, string>;
}

export interface Response {
  payload: Payload;
  messages: string[];
  errorCode: number;
}

export function unpack(response: Response) {
  return { ...response, data: response.payload?.data ?? {} };
}

export async function login(username: string, password: string) {
  const response = await axios
    .post('http://localhost:8000/login', {
      username: username,
      password: password,
    })
    .catch((error) => {
      if (error.response) {
        console.log(error.response.data);
        console.log(error.response.status);
        console.log(error.response.headers);
      } else {
        console.log(error.message);
      }
      console.log(error.config);
    });

  const { data } = unpack(response?.data ?? null);

  if (!data) {
    localStorage.removeItem('jwt');
  } else {
    localStorage.setItem('jwt', data.signedToken);
  }

  return data;
}

export async function signup(username: string, password: string) {
  const response = await axios
    .post('http://localhost:8000/signup', {
      username: username,
      password: password,
    })
    .catch((error) => {
      if (error.response) {
        console.log(error.response.data);
        console.log(error.response.status);
        console.log(error.response.headers);
      } else {
        console.log(error.message);
      }
      console.log(error.config);
    });

  const { data } = unpack(response?.data ?? null);

  if (!data) {
    localStorage.removeItem('jwt');
  } else {
    localStorage.setItem('jwt', data.signedToken);
  }

  return data;
}
