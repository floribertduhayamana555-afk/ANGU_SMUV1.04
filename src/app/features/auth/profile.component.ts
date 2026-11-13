import { Component, inject, signal, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [MatIconModule],
  template: `
    <div class="profile-container">
      @if (loading()) {
        <div class="loading-state">
          <p>Chargement...</p>
        </div>
      } @else if (error()) {
        <div class="error-state">
          <p>{{ error() }}</p>
        </div>
      } @else {
        <!-- Profile Header -->
        <div class="profile-header">
          <div class="profile-cover"></div>
          <div class="profile-avatar-container">
            <div class="profile-avatar">
              @let username = userAuth()?.username;
              <span class="avatar-initial">{{ username ? username.charAt(0).toUpperCase() : 'U' }}</span>
            </div>
            <div class="avatar-ring"></div>
          </div>
          <div class="profile-info">
            <h1 class="profile-name">{{ userAuth()?.fullName || 'Utilisateur' }}</h1>
            <p class="profile-username">{{ userAuth()?.username || 'user' }}</p>
            <div class="profile-badges">
              <span class="badge">{{ userAuth()?.role?.[0] || 'Utilisateur' }}</span>
            </div>
          </div>
          <button class="edit-profile-btn" (click)="onLogout()">
            <mat-icon>logout</mat-icon>
            Déconnexion
          </button>
        </div>

        <!-- Profile Stats -->
        <div class="profile-stats">


          <div class="stat-card stat-card-2">
            <div class="stat-icon">
              <mat-icon>public</mat-icon>
            </div>
            <div class="stat-content">
              <h3>Pays</h3>
              <p>{{ userAuth()?.countryName || 'N/A' }}</p>
              <small>{{ userAuth()?.countryCode || '' }}</small>
            </div>
          </div>

          <div class="stat-card stat-card-3">
            <div class="stat-icon">
              <mat-icon>security</mat-icon>
            </div>
            <div class="stat-content">
              <h3>Permissions</h3>
              <p>{{ userAuth()?.permissions?.length || 0 }} permissions</p>
            </div>
          </div>
        </div>

        <!-- Account Settings -->
        <div class="settings-section">
          <h2 class="section-title">Paramètres du Compte ⚙️</h2>
          <div class="settings-list">
            <div class="setting-item">
              <div class="setting-icon">
                <mat-icon>lock</mat-icon>
              </div>
              <div class="setting-content">
                <h4>Changer le mot de passe</h4>
                <p>Mettre à jour votre mot de passe pour sécuriser votre compte</p>
              </div>
              <mat-icon class="setting-arrow">chevron_right</mat-icon>
            </div>

            <div class="setting-item">
              <div class="setting-icon">
                <mat-icon>edit</mat-icon>
              </div>
              <div class="setting-content">
                <h4>Modifier le profil</h4>
                <p>Mettre à jour vos informations personnelles</p>
              </div>
              <mat-icon class="setting-arrow">chevron_right</mat-icon>
            </div>

            <div class="setting-item setting-item-danger" (click)="onLogout()">
              <div class="setting-icon">
                <mat-icon>logout</mat-icon>
              </div>
              <div class="setting-content">
                <h4>Déconnexion</h4>
                <p>Se déconnecter de votre compte</p>
              </div>
              <mat-icon class="setting-arrow">chevron_right</mat-icon>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: `
    .profile-container {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
      background: linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%);
      min-height: 100vh;
    }

    .loading-state,
    .error-state {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 400px;
      background: white;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      font-size: 1.125rem;
      color: #666;
    }

    .error-state {
      color: #dc2626;
    }

    /* Profile Header */
    .profile-header {
      background: white;
      border-radius: 24px;
      overflow: hidden;
      margin-bottom: 2rem;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
      position: relative;
    }

    .profile-cover {
      height: 200px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: -50%;
        right: -50%;
        width: 200%;
        height: 200%;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
        animation: shimmer 3s infinite;
      }
    }

    @keyframes shimmer {
      0%, 100% { transform: translateX(-100%); }
      50% { transform: translateX(100%); }
    }

    .profile-avatar-container {
      position: absolute;
      top: 120px;
      right: 2rem;
    }

    .profile-avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      border: 4px solid white;
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
      position: relative;
      z-index: 2;
      overflow: hidden;
    }

    .avatar-initial {
      font-size: 48px;
      font-weight: 700;
      color: white;
    }

    .avatar-ring {
      position: absolute;
      top: -8px;
      left: -8px;
      right: -8px;
      bottom: -8px;
      border-radius: 50%;
      border: 3px solid rgba(102, 126, 234, 0.3);
      animation: pulse-ring 2s infinite;
    }

    @keyframes pulse-ring {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.05); opacity: 0.5; }
    }

    .profile-info {
      padding: 4rem 2rem 2rem;
      text-align: right;
    }

    .profile-name {
      font-size: 2rem;
      font-weight: 700;
      margin: 0 0 0.5rem 0;
      color: #333;
    }

    .profile-username {
      font-size: 1.125rem;
      color: #666;
      margin: 0 0 1rem 0;
    }

    .profile-badges {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .badge {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.875rem;
      font-weight: 600;
    }

    .edit-profile-btn {
      position: absolute;
      top: 1rem;
      right: 1rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      background: white;
      border: 2px solid #667eea;
      border-radius: 12px;
      color: #667eea;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
      z-index: 3;

      &:hover {
        background: #667eea;
        color: white;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
      }
    }

    /* Profile Stats */
    .profile-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      background: white;
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      display: flex;
      align-items: center;
      gap: 1rem;
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .stat-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
    }

    .stat-card-1 { border-top: 4px solid #667eea; }
    .stat-card-2 { border-top: 4px solid #f093fb; }
    .stat-card-3 { border-top: 4px solid #4facfe; }

    .stat-icon {
      width: 56px;
      height: 56px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
    }

    .stat-card-1 .stat-icon { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; }
    .stat-card-2 .stat-icon { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; }
    .stat-card-3 .stat-icon { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); color: white; }

    .stat-content h3 {
      margin: 0 0 0.25rem 0;
      font-size: 0.875rem;
      color: #666;
      font-weight: 500;
    }

    .stat-content p {
      font-size: 1.25rem;
      font-weight: 700;
      margin: 0 0 0.25rem 0;
      color: #333;
    }

    .stat-content small {
      font-size: 0.75rem;
      color: #999;
    }

    /* Settings Section */
    .settings-section {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      margin-bottom: 2rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    }

    .section-title {
      font-size: 1.5rem;
      color: #333;
      margin: 0 0 1.5rem 0;
      font-weight: 700;
    }

    .settings-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .setting-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem;
      background: #f8f9fa;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s;
    }

    .setting-item:hover {
      background: #f0f0f0;
      transform: translateX(4px);
    }

    .setting-item-danger:hover {
      background: #ffebee;
    }

    .setting-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;

      mat-icon {
        font-size: 24px;
        color: white;
      }
    }

    .setting-item-danger .setting-icon {
      background: linear-gradient(135deg, #f5576c 0%, #f093fb 100%);
    }

    .setting-content {
      flex: 1;
    }

    .setting-content h4 {
      margin: 0 0 0.25rem 0;
      font-size: 1rem;
      color: #333;
      font-weight: 600;
    }

    .setting-content p {
      margin: 0;
      font-size: 0.875rem;
      color: #666;
    }

    .setting-arrow {
      color: #999;
      font-size: 1.5rem;
    }

    @media (max-width: 768px) {
      .profile-header {
        border-radius: 16px;
      }

      .profile-avatar-container {
        left: 50%;
        transform: translateX(-50%);
        top: 100px;
      }

      .profile-info {
        text-align: center;
        padding-top: 8rem;
      }

      .profile-badges {
        justify-content: center;
      }

      .edit-profile-btn {
        position: static;
        margin: 1rem auto;
      }

      .profile-stats {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ProfileComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);

  userAuth = signal<any>(null);
  loading = signal(false);
  error = signal<string | null>(null);

  ngOnInit(): void {
    const userAuth = this.authService.getUserAuth();
    if (userAuth) {
      this.userAuth.set(userAuth);
    } else {
      this.router.navigate(['/login']);
    }
  }

  onLogout(): void {
    this.authService.logout();
  }
}
