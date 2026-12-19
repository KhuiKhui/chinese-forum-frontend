import axios from 'axios';
import type TopicData from '../models/topic';
import type PostData from '../models/post';
import type CommentData from '../models/comment';

export interface Payload<V> {
  meta: string;
  data: V;
}

export interface Response<V> {
  payload: Payload<V>;
  messages: string[];
  errorCode: number;
}

export function unpack<V>(response: Response<V>): V {
  const unpackedData = response.payload.data;
  return unpackedData;
}

export async function getTopics(): Promise<TopicData[]> {
  const response = await axios.get('http://localhost:8000/');

  const data = unpack<TopicData[]>(response.data);

  return data;
}

export async function getPostsFromHandle(handle: string): Promise<PostData[]> {
  const response = await axios.get(`http://localhost:8000/z/${handle}`);

  const data = unpack<PostData[]>(response.data);

  return data;
}

export async function getPostFromID(
  handle: string,
  postID: number,
): Promise<PostData> {
  const response = await axios.get(
    `http://localhost:8000/z/${handle}/${postID}`,
  );

  const data = unpack<PostData>(response.data);

  return data;
}

export async function getCommentsFromPostID(
  handle: string,
  postID: number,
): Promise<CommentData[]> {
  const response = await axios.get(
    `http://localhost:8000/z/${handle}/${postID}/comments`,
  );

  const data = unpack<CommentData[]>(response.data);

  return data;
}

export async function addPost(handle: string, title: string, body: string) {
  const response = await axios.post(`http://localhost:8000/z/${handle}`, {
    title: title,
    body: body,
    topic_handle: handle,
    user_id: parseInt(localStorage.getItem('userID')!),
    signedToken: localStorage.getItem('signedToken'),
  });

  const data = unpack<PostData>(response.data);

  return data;
}
