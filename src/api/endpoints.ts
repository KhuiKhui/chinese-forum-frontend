import axios from 'axios';

export interface Payload {
  meta: string;
  data: Record<string, string> | Record<string, string>[];
}

export interface Response {
  payload: Payload;
  messages: string[];
  errorCode: number;
}

export function unpack(response: Response) {
  const unpackedData = response.payload.data;
  return { ...response, data: unpackedData };
}

export async function authenticate(username: string, password: string) {
  const response = await axios.post('http://localhost:8000/login', {
    username: username,
    password: password,
  });
  const { data } = unpack(response.data);
  if (Array.isArray(data)) {
    localStorage.setItem('jwt', data[0].signedToken);
  } else {
    localStorage.setItem('jwt', data.signedToken);
  }
}

export async function getTopics() {
  const response = await axios.get('http://localhost:8000/');

  const { data } = unpack(response.data);
  if (!Array.isArray(data)) return Error('Faulty');

  localStorage.setItem('topics', JSON.stringify(data));
}

export async function getPostsFromHandle(handle: string) {
  const response = await axios.get(`http://localhost:8000/z/${handle}`);

  const { data } = unpack(response.data);

  localStorage.setItem(handle, JSON.stringify(data));
}
