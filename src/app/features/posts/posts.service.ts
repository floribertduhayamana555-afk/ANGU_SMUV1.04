import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PostsResponse, CreatePostRequest, CreatePostResponse, UpdatePostRequest, UpdatePostResponse } from './post.interface';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/smu/league/global/post/lookup-post/get-posts';
  private createApiUrl = '/api/v1/smu/league/global/post/create-post';
  private updateApiUrl = '/api/v1/smu/league/global/post/update-post';

  getPosts(): Observable<PostsResponse> {
    return this.http.get<PostsResponse>(this.apiUrl);
  }

  createPost(request: CreatePostRequest): Observable<CreatePostResponse> {
    return this.http.post<CreatePostResponse>(this.createApiUrl, request);
  }

  updatePost(request: UpdatePostRequest): Observable<UpdatePostResponse> {
    return this.http.put<UpdatePostResponse>(this.updateApiUrl, request);
  }
}
