import type TopicData from '../models/topic';
import type PostData from '../models/post';
import type CommentData from '../models/comment';
import { api } from './instance';
import type UserData from '../models/user';
import type ReactionData from '../models/reaction';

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

export async function getUserFromID(userID: number): Promise<UserData> {
  const response = await api.get(`/users/${userID}`);

  const data = unpack<UserData>(response.data);

  return data;
}

export async function getTopics(): Promise<TopicData[]> {
  const response = await api.get('/');

  const data = unpack<TopicData[]>(response.data);

  return data;
}

export async function getPostsFromHandle(handle: string): Promise<PostData[]> {
  const response = await api.get(`/z/${handle}`);

  const data = unpack<PostData[]>(response.data);

  return data;
}

export async function getPostFromID(
  handle: string,
  postID: number,
): Promise<PostData> {
  const response = await api.get(`/z/${handle}/${postID}`);

  const data = unpack<PostData>(response.data);

  return data;
}

export async function getCommentsFromPostID(
  handle: string,
  postID: number,
): Promise<CommentData[]> {
  const response = await api.get(`/z/${handle}/${postID}/comments`);

  const data = unpack<CommentData[]>(response.data);

  return data;
}

export async function addPost(handle: string, title: string, body: string) {
  const response = await api.post(`/z/${handle}`, {
    title: title,
    body: body,
    topic_handle: handle,
    user_id: parseInt(localStorage.getItem('userID')!),
  });

  const data = unpack<PostData>(response.data);

  return data;
}

export async function addComment(handle: string, body: string, postID: number) {
  const response = await api.post(`/z/${handle}/${postID}/comments`, {
    body: body,
    user_id: parseInt(localStorage.getItem('userID')!),
    post_id: postID,
  });

  const data = unpack<CommentData>(response.data);

  return data;
}

export async function upvote(
  handle: string,
  postID: number,
  commentID: number,
) {
  const response = await api.put(
    `/z/${handle}/${postID}/comments/upvote`,
    {},
    {
      params: {
        user_id: parseInt(localStorage.getItem('userID')!),
        comment_id: commentID,
      },
    },
  );

  const data = unpack<CommentData>(response.data);

  return data;
}

export async function downvote(
  handle: string,
  postID: number,
  commentID: number,
) {
  const response = await api.put(
    `/z/${handle}/${postID}/comments/downvote`,
    {},
    {
      params: {
        user_id: parseInt(localStorage.getItem('userID')!),
        comment_id: commentID,
      },
    },
  );

  const data = unpack<CommentData>(response.data);

  return data;
}

export async function getReactionsFromID(handle: string, postID: number) {
  const response = await api.get(`/z/${handle}/${postID}/comments/fill`, {
    params: {
      user_id: parseInt(localStorage.getItem('userID')!),
    },
  });

  const data = unpack<ReactionData[]>(response.data);

  return data;
}

export async function deleteUpvoteWithID(
  handle: string,
  postID: number,
  commentID: number,
) {
  const response = await api.delete(`/z/${handle}/${postID}/comments/upvote`, {
    params: {
      user_id: parseInt(localStorage.getItem('userID')!),
      comment_id: commentID,
    },
  });

  const data = unpack<ReactionData[]>(response.data);

  return data;
}

export async function deleteDownvoteWithID(
  handle: string,
  postID: number,
  commentID: number,
) {
  const response = await api.delete(
    `/z/${handle}/${postID}/comments/downvote`,
    {
      params: {
        user_id: parseInt(localStorage.getItem('userID')!),
        comment_id: commentID,
      },
    },
  );

  const data = unpack<ReactionData[]>(response.data);

  return data;
}
