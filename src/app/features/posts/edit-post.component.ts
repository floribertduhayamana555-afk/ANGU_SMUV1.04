import { Component, inject, signal, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PostsService } from './posts.service';
import { Post, UpdatePostRequest } from './post.interface';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-edit-post',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="edit-container">
      <h1>Edit Post</h1>

      @if (loading()) {
        <div class="loading" aria-live="polite">Loading post...</div>
      } @else if (error()) {
        <div class="error" role="alert">
          {{ error() }}
        </div>
      } @else {
        @if (formError()) {
          <div class="error" role="alert">
            {{ formError() }}
          </div>
        }

        <form [formGroup]="editForm" (ngSubmit)="onSubmit()" class="edit-form">
          <div class="form-group">
            <label for="postCode">Post Code</label>
            <input
              id="postCode"
              type="text"
              [value]="post()?.postCode"
              disabled
            />
          </div>
          <div class="form-group">
            <label for="postName">Post Name</label>
            <input
              id="postName"
              type="text"
              formControlName="postName"
              required
              aria-required="true"
            />
            @if (editForm.controls.postName.invalid && editForm.controls.postName.touched) {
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
            @if (editForm.controls.description.invalid && editForm.controls.description.touched) {
              <small class="error">Description is required</small>
            }
          </div>
          <div class="button-group">
            <button type="submit" [disabled]="editForm.invalid || updating()">
              @if (updating()) {
                Updating...
              } @else {
                Update Post
              }
            </button>
            <button type="button" (click)="cancel()" [disabled]="updating()">
              Cancel
            </button>
          </div>
        </form>
      }
    </div>
  `,
  styles: `
    .edit-container {
      padding: 2rem;
      max-width: 800px;
      margin: 0 auto;
    }

    h1 {
      margin-bottom: 1.5rem;
      color: #333;
    }

    .edit-form {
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

    .form-group input:disabled {
      background-color: #e0e0e0;
      cursor: not-allowed;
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

    .loading {
      color: #666;
      padding: 1rem;
    }
  `,
})
export class EditPostComponent implements OnInit {
  private postsService = inject(PostsService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private fb = inject(NonNullableFormBuilder);

  post = signal<Post | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);
  formError = signal<string | null>(null);
  updating = signal(false);

  editForm = this.fb.group({
    postName: ['', Validators.required],
    description: ['', Validators.required],
  });

  ngOnInit(): void {
    const postCode = this.route.snapshot.paramMap.get('id');
    if (postCode) {
      this.loadPost(postCode);
    } else {
      this.error.set('Post Code not provided');
      this.loading.set(false);
    }
  }

  loadPost(postCode: string): void {
    this.postsService.getPosts().subscribe({
      next: (response) => {
        if (response.success) {
          const foundPost = response.Posts.find(p => p.postCode === postCode);
          if (foundPost) {
            this.post.set(foundPost);
            this.editForm.patchValue({
              postName: foundPost.postName,
              description: foundPost.description,
            });
          } else {
            this.error.set('Post not found');
          }
        } else {
          this.error.set('Failed to load post');
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error fetching post:', err);
        this.error.set(`Error: ${err.message || 'An error occurred while fetching post'}`);
        this.loading.set(false);
      },
    });
  }

  onSubmit(): void {
    if (this.editForm.invalid || !this.post()) {
      return;
    }

    this.updating.set(true);
    this.formError.set(null);
    const request: UpdatePostRequest = {
      postCode: this.post()!.postCode,
      ...this.editForm.getRawValue(),
    };

    console.log('Updating post with request:', request);

    this.postsService.updatePost(request).subscribe({
      next: (response) => {
        console.log('Update post response:', response);
        if (response.success) {
          this.router.navigate(['/posts']);
        } else {
          this.formError.set('Failed to update post');
          this.updating.set(false);
        }
      },
      error: (err) => {
        console.error('Error updating post:', err);
        console.error('Error status:', err.status);
        console.error('Error details:', err.error);
        this.formError.set(`Error: ${err.message || 'An error occurred while updating post'}`);
        this.updating.set(false);
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/posts']);
  }
}
