import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { PostsService } from './posts.service';
import { CreatePostRequest } from './post.interface';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="create-container">
      <h1>Create New Post</h1>

      @if (error()) {
        <div class="error" role="alert">
          {{ error() }}
        </div>
      }

      <form [formGroup]="createForm" (ngSubmit)="onSubmit()" class="create-form">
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
        <div class="button-group">
          <button type="submit" [disabled]="createForm.invalid || creating()">
            @if (creating()) {
              Creating...
            } @else {
              Create Post
            }
          </button>
          <button type="button" (click)="cancel()" [disabled]="creating()">
            Cancel
          </button>
        </div>
      </form>
    </div>
  `,
  styles: `
    .create-container {
      padding: 2rem;
      max-width: 800px;
      margin: 0 auto;
    }

    h1 {
      margin-bottom: 1.5rem;
      color: #333;
    }

    .create-form {
      background: #f9f9f9;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .form-group {
      margin-bottom: 1.5rem;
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

    .button-group {
      display: flex;
      gap: 1rem;
      margin-top: 2rem;
    }

    .button-group button {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    .button-group button[type="submit"] {
      background-color: #1976d2;
      color: white;
    }

    .button-group button[type="submit"]:hover:not(:disabled) {
      background-color: #1565c0;
    }

    .button-group button[type="button"] {
      background-color: #757575;
      color: white;
    }

    .button-group button[type="button"]:hover:not(:disabled) {
      background-color: #616161;
    }

    .button-group button:disabled {
      background-color: #9e9e9e;
      cursor: not-allowed;
    }

    .error {
      color: #d32f2f;
      padding: 1rem;
      background-color: #ffebee;
      border-radius: 4px;
      border: 1px solid #ef9a9a;
      margin-bottom: 1.5rem;
    }
  `,
})
export class CreatePostComponent {
  private postsService = inject(PostsService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  creating = signal(false);
  error = signal<string | null>(null);

  createForm = this.fb.group({
    postName: ['', Validators.required],
    description: ['', Validators.required],
  });

  onSubmit(): void {
    if (this.createForm.invalid) {
      return;
    }

    this.creating.set(true);
    this.error.set(null);
    const request: CreatePostRequest = this.createForm.getRawValue();

    console.log('Creating post with request:', request);

    this.postsService.createPost(request).subscribe({
      next: (response) => {
        console.log('Create post response:', response);
        if (response.success) {
          this.router.navigate(['/posts']);
        } else {
          this.error.set('Failed to create post');
          this.creating.set(false);
        }
      },
      error: (err) => {
        console.error('Error creating post:', err);
        console.error('Error status:', err.status);
        console.error('Error details:', err.error);
        this.error.set(`Error: ${err.message || 'An error occurred while creating post'}`);
        this.creating.set(false);
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/posts']);
  }
}
