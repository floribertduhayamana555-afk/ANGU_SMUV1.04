import { Component, inject, signal, OnInit, ChangeDetectorRef } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { MatIconModule } from '@angular/material/icon';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatIconModule, ChartModule],
  template: `
    <div class="dashboard-container">
      <div class="dashboard-wrapper">
        @if (loading()) {
          <div class="loading-state">
            <p>Chargement...</p>
          </div>
        } @else {
          <!-- Welcome Section -->
          <div class="welcome-section">
            <div class="welcome-content">
              <h1>
                Bienvenue, <span class="highlight">{{ userAuth()?.fullName || 'Utilisateur' }}</span>! 🚀
              </h1>
              <p class="subtitle">Prêt à accomplir de grandes choses aujourd'hui?</p>
            </div>
            <div class="welcome-visual">
              <div class="pulse-circle"></div>
            </div>
          </div>

        <!-- User Info Card -->


        <!-- Stats Grid -->
        <div class="stats-grid">
          <div class="stat-card stat-card-1">
            <div class="stat-icon">
              <span>💊</span>
            </div>
            <div class="stat-content">
              <h3>Médicaments</h3>
              <p class="stat-value">245</p>
              <p class="stat-label">En stock</p>
            </div>
            <div class="stat-trend positive">
              <span>📈 +12%</span>
            </div>
          </div>

          <div class="stat-card stat-card-2">
            <div class="stat-icon">
              <span>💰</span>
            </div>
            <div class="stat-content">
              <h3>Ventes</h3>
              <p class="stat-value">1,250</p>
              <p class="stat-label">Ce mois</p>
            </div>
            <div class="stat-trend positive">
              <span>📈 +8%</span>
            </div>
          </div>

          <div class="stat-card stat-card-3">
            <div class="stat-icon">
              <span>🛒</span>
            </div>
            <div class="stat-content">
              <h3>Achats</h3>
              <p class="stat-value">89</p>
              <p class="stat-label">Commandes</p>
            </div>
            <div class="stat-trend positive">
              <span>📈 +15%</span>
            </div>
          </div>

          <div class="stat-card stat-card-4">
            <div class="stat-icon">
              <span>👥</span>
            </div>
            <div class="stat-content">
              <h3>Utilisateurs</h3>
              <p class="stat-value">45</p>
              <p class="stat-label">Actifs</p>
            </div>
            <div class="stat-trend positive">
              <span>📈 +5%</span>
            </div>
          </div>
        </div>

        <!-- Progress Section -->
        <div class="progress-section">
          <h2 class="section-title">Vos Objectifs du Mois 🎯</h2>
          <div class="progress-cards">
            <div class="progress-card">
              <div class="progress-header">
                <h4>Ventes Mensuelles</h4>
                <span class="progress-percentage">75%</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width: 75%"></div>
              </div>
              <p class="progress-text">750,000 / 1,000,000 FBU</p>
            </div>

            <div class="progress-card">
              <div class="progress-header">
                <h4>Nouveaux Clients</h4>
                <span class="progress-percentage">60%</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width: 60%"></div>
              </div>
              <p class="progress-text">12 / 20 clients</p>
            </div>

            <div class="progress-card">
              <div class="progress-header">
                <h4>Stock Optimisé</h4>
                <span class="progress-percentage">90%</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width: 90%"></div>
              </div>
              <p class="progress-text">18 / 20 catégories</p>
            </div>
          </div>
        </div>

        <!-- Charts Section -->
        <div class="charts-section">
          <h2 class="section-title">Statistiques 📊</h2>
          <div class="charts-grid">
            <!-- Top Left: COVID-19 & Vaccines Pie Chart -->
            <div class="chart-card">
              <h3 class="chart-title">COVID-19 & Vaccines</h3>
              <p-chart type="pie" [data]="covidVaccinesData" [options]="pieChartOptions"></p-chart>
            </div>

            <!-- Top Middle: Climate Themes Pie Chart -->
            <div class="chart-card">
              <h3 class="chart-title">Thèmes Environnementaux</h3>
              <p-chart type="pie" [data]="climateThemesData" [options]="pieChartOptions"></p-chart>
            </div>

            <!-- Top Right: Countries Themes Pie Chart -->
            <div class="chart-card">
              <h3 class="chart-title">Thèmes par Pays</h3>
              <p-chart type="pie" [data]="countriesThemesData" [options]="pieChartOptions"></p-chart>
            </div>

            <!-- Bottom Left: Area Chart -->
            <div class="chart-card">
              <h3 class="chart-title">Tendance Mensuelle</h3>
              <p-chart type="line" [data]="trendData" [options]="areaChartOptions"></p-chart>
            </div>

            <!-- Bottom Middle: Account Types Pie Chart -->
            <div class="chart-card">
              <h3 class="chart-title">Types de Comptes</h3>
              <p-chart type="pie" [data]="accountTypesData" [options]="pieChartOptions"></p-chart>
            </div>

            <!-- Bottom Right: Stacked Area Chart -->
            <div class="chart-card">
              <h3 class="chart-title">Niveaux d'Activité</h3>
              <p-chart type="line" [data]="activityLevelsData" [options]="stackedAreaChartOptions"></p-chart>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="quick-actions">
          <h2 class="section-title">Actions Rapides ⚡</h2>
          <div class="action-buttons">
            <button class="action-btn action-btn-1">
              <span>➕</span>
              <span>Nouvelle Vente</span>
            </button>
            <button class="action-btn action-btn-2">
              <span>📦</span>
              <span>Vérifier Stock</span>
            </button>
            <button class="action-btn action-btn-3">
              <span>👤</span>
              <span>Ajouter Client</span>
            </button>
            <button class="action-btn action-btn-4">
              <span>📊</span>
              <span>Rapports</span>
            </button>
          </div>
        </div>

      }
      </div>
    </div>
  `,
  styles: `
    .dashboard-container {
      padding: 2rem 2rem 6rem 2rem;
      width: 100%;
      margin: 0;
      background: #f0f2f5;
      min-height: 100vh;
    }

    .dashboard-wrapper {
      max-width: 1600px;
      margin: 0 auto;
    }

    .loading-state {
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

    /* Welcome Section */
    .welcome-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(255, 255, 255, 0.15);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 24px;
      padding: 3rem;
      margin-bottom: 2rem;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      position: relative;
      overflow: hidden;
    }

    .welcome-section::before {
      content: '';
      position: absolute;
      top: -50%;
      right: -50%;
      width: 100%;
      height: 200%;
      background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
      animation: shimmer 3s infinite;
    }

    @keyframes shimmer {
      0%, 100% { transform: translateX(-100%); }
      50% { transform: translateX(100%); }
    }

    .welcome-content {
      position: relative;
      z-index: 1;
    }

    .welcome-content h1 {
      font-size: 2.5rem;
      color: white;
      margin: 0 0 0.5rem 0;
      font-weight: 700;
    }

    .welcome-content .highlight {
      color: #ffd700;
      text-shadow: 0 2px 10px rgba(255, 215, 0, 0.3);
    }

    .welcome-content .subtitle {
      color: rgba(255, 255, 255, 0.9);
      font-size: 1.25rem;
      margin: 0;
    }

    .welcome-visual {
      position: relative;
      z-index: 1;
    }

    .pulse-circle {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.1); opacity: 0.8; }
    }

    /* User Info Card */
    .user-info-card {
      background: white;
      border-radius: 24px;
      padding: 2rem;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
    }

    .user-info-header {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      margin-bottom: 2rem;
      padding-bottom: 2rem;
      border-bottom: 2px solid #f0f0f0;
    }

    .user-avatar {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      border: 4px solid white;
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
      overflow: hidden;
      flex-shrink: 0;
    }

    .avatar-initial {
      font-size: 40px;
      font-weight: 700;
      color: white;
    }

    .user-details h2 {
      margin: 0 0 0.5rem 0;
      font-size: 1.75rem;
      color: #333;
      font-weight: 700;
    }

    .user-details p {
      margin: 0 0 0.5rem 0;
      font-size: 1.125rem;
      color: #666;
    }

    .user-role {
      display: inline-block;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.875rem;
      font-weight: 600;
    }

    .user-info-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1rem;
    }

    .info-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background: #f8f9fa;
      border-radius: 12px;
    }

    .info-item mat-icon {
      font-size: 24px;
      color: #667eea;
    }

    .info-item span {
      font-size: 1rem;
      color: #333;
      font-weight: 500;
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
      margin: 0 0 2rem 0;
    }

    .stat-card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      padding: 1.5rem;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      display: flex;
      align-items: center;
      gap: 1rem;
      transition: transform 0.3s, box-shadow 0.3s;
      position: relative;
      overflow: hidden;
    }

    .stat-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
      background: rgba(255, 255, 255, 0.2);
    }

    .stat-card-1 { border-left: 4px solid #667eea; }
    .stat-card-2 { border-left: 4px solid #f093fb; }
    .stat-card-3 { border-left: 4px solid #4facfe; }
    .stat-card-4 { border-left: 4px solid #43e97b; }

    .stat-icon {
      width: 60px;
      height: 60px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
    }

    .stat-card-1 .stat-icon { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
    .stat-card-2 .stat-icon { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); }
    .stat-card-3 .stat-icon { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); }
    .stat-card-4 .stat-icon { background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); }

    .stat-content {
      flex: 1;
    }

    .stat-content h3 {
      margin: 0 0 0.25rem 0;
      font-size: 0.875rem;
      color: rgba(255, 255, 255, 0.9);
      font-weight: 500;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 700;
      margin: 0 0 0.25rem 0;
      color: white;
    }

    .stat-label {
      font-size: 0.75rem;
      color: rgba(255, 255, 255, 0.7);
      margin: 0;
    }

    .stat-trend {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      color: #43e97b;
      font-size: 0.875rem;
      font-weight: 600;
    }

    /* Progress Section */
    .progress-section {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      padding: 2rem;
      margin: 0 0 2rem 0;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    }

    .section-title {
      font-size: 1.5rem;
      color: white;
      margin: 0 0 1.5rem 0;
      font-weight: 700;
    }

    .progress-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    .progress-card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 16px;
      padding: 1.5rem;
    }

    .progress-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }

    .progress-header h4 {
      margin: 0;
      font-size: 1rem;
      color: white;
      font-weight: 600;
    }

    .progress-percentage {
      font-size: 1.5rem;
      font-weight: 700;
      color: #ffd700;
    }

    .progress-bar {
      height: 12px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 6px;
      overflow: hidden;
      margin-bottom: 0.75rem;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
      border-radius: 6px;
      transition: width 1s ease-out;
    }

    .progress-text {
      font-size: 0.875rem;
      color: rgba(255, 255, 255, 0.8);
      margin: 0;
    }

    /* Quick Actions */
    .quick-actions {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      padding: 2rem;
      margin: 0 0 2rem 0;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    }

    .action-buttons {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
    }

    .action-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      padding: 1.5rem;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      transition: transform 0.3s, box-shadow 0.3s;
      font-size: 1rem;
      font-weight: 600;
    }

    .action-btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
    }

    .action-btn span:first-child {
      font-size: 2.5rem;
    }

    .action-btn-1 { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; }
    .action-btn-2 { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; }
    .action-btn-3 { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); color: white; }
    .action-btn-4 { background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); color: white; }

    /* Charts Section */
    .charts-section {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      padding: 2rem;
      margin: 0 0 2rem 0;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    }

    .charts-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }

    .chart-card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 16px;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .chart-title {
      font-size: 1rem;
      color: white;
      font-weight: 600;
      margin: 0 0 1rem 0;
      text-align: center;
    }

    @media (max-width: 1024px) {
      .charts-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .charts-grid {
        grid-template-columns: 1fr;
      }
    }


    @media (max-width: 768px) {
      .dashboard-container {
        padding: 1rem 1rem 5rem 1rem;
      }

      .welcome-section {
        flex-direction: column;
        text-align: center;
        padding: 2rem;
      }

      .welcome-content h1 {
        font-size: 1.75rem;
      }

      .welcome-content .subtitle {
        font-size: 1rem;
      }

      .welcome-visual {
        display: none;
      }

      .user-info-header {
        flex-direction: column;
        text-align: center;
      }

      .user-info-stats {
        grid-template-columns: 1fr;
      }

      .stats-grid {
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      .stat-card {
        padding: 1rem;
      }

      .stat-icon {
        width: 50px;
        height: 50px;
        font-size: 1.5rem;
      }

      .stat-value {
        font-size: 1.5rem;
      }

      .progress-section,
      .quick-actions,
      .charts-section {
        padding: 1.5rem;
      }

      .progress-cards {
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      .progress-card {
        padding: 1rem;
      }

      .action-buttons {
        grid-template-columns: 1fr 1fr;
        gap: 0.75rem;
      }

      .action-btn {
        padding: 1rem;
      }

      .action-btn span:first-child {
        font-size: 2rem;
      }

      .section-title {
        font-size: 1.25rem;
      }
    }

    @media (max-width: 480px) {
      .dashboard-container {
        padding: 0.75rem 0.75rem 4rem 0.75rem;
      }

      .welcome-section {
        padding: 1.5rem;
        border-radius: 16px;
      }

      .welcome-content h1 {
        font-size: 1.5rem;
      }

      .welcome-content .subtitle {
        font-size: 0.875rem;
      }

      .stats-grid {
        gap: 0.75rem;
      }

      .stat-card {
        padding: 0.875rem;
        gap: 0.75rem;
      }

      .stat-icon {
        width: 45px;
        height: 45px;
        font-size: 1.25rem;
      }

      .stat-value {
        font-size: 1.25rem;
      }

      .stat-content h3 {
        font-size: 0.75rem;
      }

      .stat-label {
        font-size: 0.625rem;
      }

      .stat-trend {
        font-size: 0.75rem;
      }

      .progress-section,
      .quick-actions,
      .charts-section {
        padding: 1rem;
        border-radius: 16px;
      }

      .progress-card {
        padding: 0.875rem;
      }

      .progress-header h4 {
        font-size: 0.875rem;
      }

      .progress-percentage {
        font-size: 1.25rem;
      }

      .progress-bar {
        height: 8px;
      }

      .progress-text {
        font-size: 0.75rem;
      }

      .action-buttons {
        grid-template-columns: 1fr;
      }

      .action-btn {
        padding: 0.875rem;
        flex-direction: row;
        justify-content: center;
      }

      .action-btn span:first-child {
        font-size: 1.5rem;
      }

      .section-title {
        font-size: 1.125rem;
      }

      .chart-card {
        padding: 1rem;
      }

      .chart-title {
        font-size: 0.875rem;
      }
    }

    @media (max-width: 360px) {
      .dashboard-container {
        padding: 0.5rem 0.5rem 3.5rem 0.5rem;
      }

      .welcome-section {
        padding: 1rem;
      }

      .welcome-content h1 {
        font-size: 1.25rem;
      }

      .welcome-content .subtitle {
        font-size: 0.75rem;
      }

      .stat-card {
        padding: 0.75rem;
      }

      .stat-icon {
        width: 40px;
        height: 40px;
        font-size: 1.125rem;
      }

      .stat-value {
        font-size: 1.125rem;
      }

      .progress-header h4 {
        font-size: 0.75rem;
      }

      .progress-percentage {
        font-size: 1.125rem;
      }

      .action-btn {
        padding: 0.75rem;
        font-size: 0.875rem;
      }
    }
  `,
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  userAuth = signal<any>(null);
  loading = signal(false);
  error = signal<string | null>(null);
  currentTheme = signal(0);
  chartTextColor = signal('rgba(50, 50, 50, 0.9)');
  chartGridColor = signal('rgba(0, 0, 0, 0.1)');

  // Chart data
  covidVaccinesData: any = {
    labels: ['COVID-19', 'Vaccines', 'Dellar State', 'Seandal', 'Depopulation', 'National Health Insurance', 'Climate', 'Mosquito Research', 'Bill Gates/Private Jet', 'Synthetic Meat', 'World Health Organization'],
    datasets: [{
      data: [29, 28, 8, 7, 6, 5, 5, 4, 4, 3, 1],
      backgroundColor: ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#43e97b', '#38f9d7', '#fa709a', '#fee140', '#30cfd0'],
      borderColor: 'rgba(255, 255, 255, 0.3)',
      borderWidth: 1
    }]
  };

  climateThemesData: any = {
    labels: ['Climate Conservation', 'Energy', 'Pollution/Waste', 'Conservation', 'Green Technology', 'Natural Disaster', 'Government Leadership & Policy', 'Food & Security'],
    datasets: [{
      data: [22, 17, 15, 12, 11, 10, 8, 5],
      backgroundColor: ['#43e97b', '#38f9d7', '#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'],
      borderColor: 'rgba(255, 255, 255, 0.3)',
      borderWidth: 1
    }]
  };

  countriesThemesData: any = {
    labels: ['Russia-Ukraine War', 'Foreign Relations', 'Russia Leadership', 'Economic Sanctions', 'NATO', 'Diplomacy', 'Energy Crisis'],
    datasets: [{
      data: [38, 25, 17, 8, 5, 4, 3],
      backgroundColor: ['#f5576c', '#f093fb', '#667eea', '#764ba2', '#4facfe', '#00f2fe', '#43e97b'],
      borderColor: 'rgba(255, 255, 255, 0.3)',
      borderWidth: 1
    }]
  };

  trendData: any = {
    labels: ['Avril', 'Mai', 'Juin', 'Juillet'],
    datasets: [{
      label: 'Activité',
      data: [150, 230, 180, 280],
      fill: true,
      borderColor: '#43e97b',
      backgroundColor: 'rgba(67, 233, 123, 0.3)',
      tension: 0.4
    }]
  };

  accountTypesData: any = {
    labels: ['Ordinary Users', 'Spam-like Accounts', 'Hyperactive Issue/Politics Accounts'],
    datasets: [{
      data: [41, 31, 28],
      backgroundColor: ['#667eea', '#f5576c', '#f093fb'],
      borderColor: 'rgba(255, 255, 255, 0.3)',
      borderWidth: 1
    }]
  };

  activityLevelsData: any = {
    labels: ['Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août'],
    datasets: [
      {
        label: 'Low',
        data: [30, 25, 20, 35, 28, 22, 18],
        fill: true,
        borderColor: '#4facfe',
        backgroundColor: 'rgba(79, 172, 254, 0.5)',
        tension: 0.4
      },
      {
        label: 'Medium',
        data: [50, 55, 60, 45, 52, 58, 62],
        fill: true,
        borderColor: '#fee140',
        backgroundColor: 'rgba(254, 225, 64, 0.5)',
        tension: 0.4
      },
      {
        label: 'High',
        data: [20, 20, 20, 20, 20, 20, 20],
        fill: true,
        borderColor: '#f5576c',
        backgroundColor: 'rgba(245, 87, 108, 0.5)',
        tension: 0.4
      }
    ]
  };

  get pieChartOptions(): any {
    return {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom' as const,
          labels: {
            font: {
              size: 11
            },
            padding: 10,
            color: this.chartTextColor()
          }
        }
      }
    };
  }

  get areaChartOptions(): any {
    return {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 300,
          ticks: {
            color: this.chartTextColor()
          },
          grid: {
            color: this.chartGridColor()
          }
        },
        x: {
          ticks: {
            color: this.chartTextColor()
          },
          grid: {
            color: this.chartGridColor()
          }
        }
      }
    };
  }

  get stackedAreaChartOptions(): any {
    return {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom' as const,
          labels: {
            font: {
              size: 11
            },
            color: this.chartTextColor()
          }
        }
      },
      scales: {
        x: {
          stacked: true,
          ticks: {
            color: this.chartTextColor()
          },
          grid: {
            color: this.chartGridColor()
          }
        },
        y: {
          stacked: true,
          beginAtZero: true,
          ticks: {
            color: this.chartTextColor()
          },
          grid: {
            color: this.chartGridColor()
          }
        }
      }
    };
  }

  ngOnInit(): void {
    const userAuth = this.authService.getUserAuth();
    if (userAuth) {
      this.userAuth.set(userAuth);
    }
    this.detectTheme();
    this.observeThemeChanges();
  }

  detectTheme(): void {
    const dashboardContainer = document.querySelector('.dashboard-container') as HTMLElement;
    if (dashboardContainer) {
      const bgColor = window.getComputedStyle(dashboardContainer).backgroundColor;
      const rgb = bgColor.match(/\d+/g);
      if (rgb) {
        const brightness = (parseInt(rgb[0]) * 299 + parseInt(rgb[1]) * 587 + parseInt(rgb[2]) * 114) / 1000;
        if (brightness < 128) {
          this.chartTextColor.set('rgba(255, 255, 255, 0.9)');
          this.chartGridColor.set('rgba(255, 255, 255, 0.1)');
        } else {
          this.chartTextColor.set('rgba(50, 50, 50, 0.9)');
          this.chartGridColor.set('rgba(0, 0, 0, 0.1)');
        }
        this.cdr.detectChanges();
      }
    }
  }

  observeThemeChanges(): void {
    window.addEventListener('storage', () => this.detectTheme());
  }
}
