import { Component, inject, signal, OnInit } from '@angular/core';
import { PostsService } from './posts.service';
import { Post, CreatePostRequest } from './post.interface';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="posts-container">
      <h1>Posts</h1>

      <form [formGroup]="createForm" (ngSubmit)="onSubmit()" class="create-form">
        <h2>Create New Post</h2>
        <div class="form-group">
          <label for="postName">Post Name</label>
          <input
            id="postName"
            type="text"
            formControlName="postName"
            required
            aria-required="true"
          />
          @if (createForm.controls.postName.invalid && createForm.controls.postName.touched) {
            <small class="error">Post name is required</small>
          }
        </div>
        <div class="form-group">
          <label for="description">Description</label>
          <textarea
            id="description"
            formControlName="description"
            required
            aria-required="true"
            rows="3"
          ></textarea>
          @if (createForm.controls.description.invalid && createForm.controls.description.touched) {
            <small class="error">Description is required</small>
          }
        </div>
        <button type="submit" [disabled]="createForm.invalid || creating()">
          @if (creating()) {
            Creating...
          } @else {
            Create Post
          }
        </button>
      </form>

      @if (error()) {
        <div class="error" role="alert">
          {{ error() }}
        </div>
      } @else if (loading()) {
        <div class="loading" aria-live="polite">Loading posts...</div>
      } @else {
        <table class="posts-table">
          <thead>
            <tr>
              <th scope="col">Post Code</th>
              <th scope="col">Post Name</th>
              <th scope="col">Description</th>
            </tr>
          </thead>
          <tbody>
            @for (post of posts(); track post.postId) {
              <tr>
                <td>{{ post.postCode }}</td>
                <td>{{ post.postName }}</td>
                <td>{{ post.description }}</td>
              </tr>
            }
          </tbody>
        </table>
      }
    </div>
  `,
  styles: `
    .posts-container {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    h1 {
      margin-bottom: 1.5rem;
      color: #333;
    }

    .create-form {
      background: #f9f9f9;
      padding: 1.5rem;
      border-radius: 8px;
      margin-bottom: 2rem;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .create-form h2 {
      margin-top: 0;
      margin-bottom: 1rem;
      color: #333;
      font-size: 1.25rem;
    }

    .form-group {
      margin-bottom: 1rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #333;
    }

    .form-group input,
    .form-group textarea {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      font-family: inherit;
    }

    .form-group input:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: #1976d2;
      box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.1);
    }

    .form-group .error {
      color: #d32f2f;
      font-size: 0.875rem;
      margin-top: 0.25rem;
      display: block;
    }

    .create-form button {
      background-color: #1976d2;
      color: white;
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    .create-form button:hover:not(:disabled) {
      background-color: #1565c0;
    }

    .create-form button:disabled {
      background-color: #9e9e9e;
      cursor: not-allowed;
    }

    .posts-table {
      width: 100%;
      border-collapse: collapse;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .posts-table th,
    .posts-table td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid #ddd;
    }

    .posts-table th {
      background-color: #f5f5f5;
      font-weight: 600;
      color: #333;
    }

    .posts-table tr:hover {
      background-color: #f9f9f9;
    }

    .error {
      color: #d32f2f;
      padding: 1rem;
      background-color: #ffebee;
      border-radius: 4px;
      border: 1px solid #ef9a9a;
    }

    .loading {
      color: #666;
      padding: 1rem;
    }
  `,
})
export class PostsComponent implements OnInit {
  private postsService = inject(PostsService);
  private fb = inject(NonNullableFormBuilder);

  posts = signal<Post[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  creating = signal(false);

  createForm = this.fb.group({
    postName: ['', Validators.required],
    description: ['', Validators.required],
  });

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.postsService.getPosts().subscribe({
      next: (response) => {
        if (response.success) {
          this.posts.set(response.Posts);
        } else {
          this.error.set('Failed to load posts');
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error fetching posts:', err);
        console.error('Error status:', err.status);
        console.error('Error message:', err.message);
        this.error.set(`Error: ${err.message || 'An error occurred while fetching posts'}`);
        this.loading.set(false);
      },
    });
  }

  onSubmit(): void {
    if (this.createForm.invalid) {
      return;
    }

    this.creating.set(true);
    const request: CreatePostRequest = this.createForm.getRawValue();

    this.postsService.createPost(request).subscribe({
      next: (response) => {
        if (response.success && response.Post) {
          this.posts.update(current => [...current, response.Post!]);
          this.createForm.reset();
        } else {
          this.error.set('Failed to create post');
        }
        this.creating.set(false);
      },
      error: (err) => {
        console.error('Error creating post:', err);
        this.error.set(`Error: ${err.message || 'An error occurred while creating post'}`);
        this.creating.set(false);
      },
    });
  }
}
