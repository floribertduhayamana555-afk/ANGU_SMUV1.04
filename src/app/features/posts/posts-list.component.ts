import { Component, inject, signal, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PostsService } from './posts.service';
import { Post } from './post.interface';

@Component({
  selector: 'app-posts-list',
  standalone: true,
  template: `
    <div class="posts-container">
      <div class="header">
        <h1>Posts</h1>
        <button (click)="goToCreate()" class="create-button">Create Post</button>
      </div>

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
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (post of posts(); track post.postId) {
              <tr>
                <td>{{ post.postCode }}</td>
                <td>{{ post.postName }}</td>
                <td>{{ post.description }}</td>
                <td>
                  <button (click)="goToEdit(post.postCode)" class="edit-button">Edit</button>
                </td>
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

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    h1 {
      margin: 0;
      color: #333;
    }

    .create-button {
      background-color: #1976d2;
      color: white;
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    .create-button:hover {
      background-color: #1565c0;
    }

    .edit-button {
      background-color: #388e3c;
      color: white;
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 4px;
      font-size: 0.875rem;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    .edit-button:hover {
      background-color: #2e7d32;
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
export class PostsListComponent implements OnInit {
  private postsService = inject(PostsService);
  private router = inject(Router);

  posts = signal<Post[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.loadPosts();
  }

  goToCreate(): void {
    this.router.navigate(['/posts/create']);
  }

  goToEdit(postId: string): void {
    this.router.navigate(['/posts/edit', postId]);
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
}
