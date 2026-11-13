export interface Post {
  postId: string;
  postCode: string;
  postName: string;
  description: string;
}

export interface PostsResponse {
  success: boolean;
  Posts: Post[];
}

export interface CreatePostRequest {
  postName: string;
  description: string;
}

export interface CreatePostResponse {
  success: boolean;
  Post?: Post;
}

export interface UpdatePostRequest {
  postCode: string;
  postName: string;
  description: string;
}

export interface UpdatePostResponse {
  success: boolean;
  Post?: Post;
}
