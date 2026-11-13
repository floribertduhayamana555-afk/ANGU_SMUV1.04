import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SalesRoutingModule } from './posts-routing-module';
import { PostsListComponent } from './posts-list.component';
import { CreatePostComponent } from './create-post.component';
import { EditPostComponent } from './edit-post.component';

@NgModule({
  imports: [CommonModule, SalesRoutingModule, PostsListComponent, CreatePostComponent, EditPostComponent],
  exports: [PostsListComponent, CreatePostComponent, EditPostComponent],
})
export class PostsModule {}
