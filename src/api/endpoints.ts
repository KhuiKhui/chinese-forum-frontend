import axios, { isCancel, AxiosError } from 'axios';

// export async function getUsers() {
//   const response = await axios.get('http://localhost:8000/users');
//
//   console.log(response.data);
// }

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
  return { ...response, data: response.payload.data };
}

export async function authenticate(username: string, password: string) {
  const response = await axios.post('http://localhost:8000/login', {
    username: username,
    password: password,
  });
  const { data } = unpack(response.data);

  localStorage.setItem('jwt', data.signedToken);
}

export async function getTopics() {
  const response = await axios.get('http://localhost:8000/');

  const { data } = unpack(response.data);

  localStorage.setItem('topics', JSON.stringify(data));
}

export async function getPostsFromHandle(handle: string) {
  const response = await axios.get(`http://localhost:8000/z/${handle}`);

  const { data } = unpack(response.data);

  localStorage.setItem(handle, JSON.stringify(data));
}
