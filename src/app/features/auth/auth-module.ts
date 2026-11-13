import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing-module';
import { LoginComponent } from './login.component';
import { ProfileComponent } from './profile.component';

@NgModule({
  imports: [CommonModule, AuthRoutingModule, LoginComponent, ProfileComponent],
  exports: [LoginComponent, ProfileComponent],
})
export class AuthModule {}
