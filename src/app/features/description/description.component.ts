import { Component } from '@angular/core';

@Component({
  selector: 'app-description',
  standalone: true,
  template: `
    <div class="description-container">
      <!-- Welcome Section -->
      <div class="welcome-section">
        <div class="welcome-content">
          <h1>
            Bienvenue sur <span class="highlight">SMU SHARE</span>! 🚀
          </h1>
          <p class="subtitle">Votre système de gestion pharmaceutique moderne au Burundi</p>
        </div>
        <div class="welcome-visual">
          <div class="pulse-circle"></div>
        </div>
      </div>

      <!-- Motivational Quote -->
      <div class="quote-card">
        <p class="quote-text">"Le succès n'est pas final, l'échec n'est pas fatal: c'est le courage de continuer qui compte." - Winston Churchill</p>
      </div>


      <!-- Recent Activity -->
      <div class="recent-activity">
        <h2 class="section-title">Activité Récente 📋</h2>
        <div class="activity-list">
          <div class="activity-item">
            <div class="activity-icon activity-icon-success">
              <span>✅</span>
            </div>
            <div class="activity-content">
              <h4>Vente enregistrée</h4>
              <p>Paracetamol 500mg - 50 unités</p>
              <span class="activity-time">Il y a 5 minutes</span>
            </div>
          </div>

          <div class="activity-item">
            <div class="activity-icon activity-icon-info">
              <span>🚚</span>
            </div>
            <div class="activity-content">
              <h4>Livraison reçue</h4>
              <p>Commande #CMD-2024-001</p>
              <span class="activity-time">Il y a 1 heure</span>
            </div>
          </div>

          <div class="activity-item">
            <div class="activity-icon activity-icon-warning">
              <span>⚠️</span>
            </div>
            <div class="activity-content">
              <h4>Stock faible</h4>
              <p>Amoxicilline - 10 unités restantes</p>
              <span class="activity-time">Il y a 2 heures</span>
            </div>
          </div>

          <div class="activity-item">
            <div class="activity-icon activity-icon-success">
              <span>👤</span>
            </div>
            <div class="activity-content">
              <h4>Nouveau client</h4>
              <p>Jean Pierre - Bujumbura</p>
              <span class="activity-time">Il y a 3 heures</span>
            </div>
          </div>
        </div>
      </div>

      <div class="description-card">
        <h1 class="description-title">Description du Système</h1>

        <div class="description-section">
          <h2>À Propos de SMU Pharma</h2>
          <p>
            SMU Pharma est un système de gestion pharmaceutique moderne et efficace conçu pour améliorer
            la gestion des pharmacies au Burundi. Notre plateforme offre des outils complets pour la gestion
            des médicaments, des ventes, des achats et des utilisateurs.
          </p>
        </div>

        <div class="description-section">
          <h2>Fonctionnalités Principales</h2>
          <ul class="feature-list">
            <li>
              <strong>Gestion des Médicaments</strong>
              <p>Suivi complet de l'inventaire des médicaments avec gestion des stocks et alertes.</p>
            </li>
            <li>
              <strong>Gestion des Ventes</strong>
              <p>Enregistrement et suivi des ventes avec génération de rapports détaillés.</p>
            </li>
            <li>
              <strong>Gestion des Achats</strong>
              <p>Automatisation des processus d'achat et gestion des fournisseurs.</p>
            </li>
            <li>
              <strong>Gestion des Utilisateurs</strong>
              <p>Administration complète des utilisateurs avec rôles et permissions.</p>
            </li>
          </ul>
        </div>

        <div class="description-section">
          <h2>Notre Mission</h2>
          <p>
            Notre mission est de moderniser le secteur pharmaceutique au Burundi en fournissant des solutions
            technologiques innovantes qui améliorent l'efficacité, la précision et l'accessibilité des services
            pharmaceutiques pour tous.
          </p>
        </div>

        <div class="description-section">
          <h2>Informations de Contact</h2>
          <div class="contact-info">
            <p>📍 Bujumbura, Burundi</p>
            <p>📧 contact&#64;smu-pharma.bi</p>
            <p>📞 +257 22 00 00 00</p>
            <p>🌐 www.smu-pharma.bi</p>
          </div>
        </div>

        <div class="description-section">
          <h2>Heures de Travail</h2>
          <div class="contact-info">
            <p>🕐 Lundi - Vendredi: 8h00 - 18h00</p>
            <p>🕐 Samedi: 9h00 - 14h00</p>
            <p>🕐 Dimanche: Fermé</p>
          </div>
        </div>

        <div class="description-section">
          <h2>Équipe</h2>
          <div class="contact-info">
            <p>👨‍⚕️ Pharmacien en Chef: Dr. Ndayisenga</p>
            <p>👩‍💼 Directeur: Mme. Niyonzima</p>
            <p>👥 Équipe: 25 professionnels de santé</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    .description-container {
      padding: 0;
      max-width: 100%;
      margin: 0;
      background: linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%);
      min-height: calc(100vh - 48px);
    }

    /* Welcome Section */
    .welcome-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 20px;
      padding: 3rem;
      margin: 1.5rem 1.5rem 2rem 1.5rem;
      box-shadow: 0 20px 60px rgba(102, 126, 234, 0.3);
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

    /* Quote Card */
    .quote-card {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      margin: 0 1.5rem 2rem 1.5rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      border-left: 4px solid #667eea;
    }

    .quote-text {
      font-size: 1.25rem;
      color: #333;
      font-style: italic;
      margin: 0;
      font-weight: 500;
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
      margin: 0 1.5rem 2rem 1.5rem;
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
      position: relative;
      overflow: hidden;
    }

    .stat-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
    }

    .stat-card-1 { border-top: 4px solid #667eea; }
    .stat-card-2 { border-top: 4px solid #f093fb; }
    .stat-card-3 { border-top: 4px solid #4facfe; }
    .stat-card-4 { border-top: 4px solid #43e97b; }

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
      color: #666;
      font-weight: 500;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 700;
      margin: 0 0 0.25rem 0;
      color: #333;
    }

    .stat-label {
      font-size: 0.75rem;
      color: #999;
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
      background: white;
      border-radius: 16px;
      padding: 2rem;
      margin: 0 1.5rem 2rem 1.5rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    }

    .section-title {
      font-size: 1.5rem;
      color: #333;
      margin: 0 0 1.5rem 0;
      font-weight: 700;
    }

    .progress-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    .progress-card {
      background: #f8f9fa;
      border-radius: 12px;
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
      color: #333;
      font-weight: 600;
    }

    .progress-percentage {
      font-size: 1.5rem;
      font-weight: 700;
      color: #667eea;
    }

    .progress-bar {
      height: 12px;
      background: #e0e0e0;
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
      color: #666;
      margin: 0;
    }

    /* Quick Actions */
    .quick-actions {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      margin: 0 1.5rem 2rem 1.5rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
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

    /* Recent Activity */
    .recent-activity {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      margin: 0 1.5rem 2rem 1.5rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    }

    .activity-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .activity-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background: #f8f9fa;
      border-radius: 12px;
      transition: background 0.3s;
    }

    .activity-item:hover {
      background: #f0f0f0;
    }

    .activity-icon {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      font-size: 1.5rem;
    }

    .activity-icon-success { background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); }
    .activity-icon-info { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); }
    .activity-icon-warning { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); }

    .activity-content {
      flex: 1;
    }

    .activity-content h4 {
      margin: 0 0 0.25rem 0;
      font-size: 1rem;
      color: #333;
      font-weight: 600;
    }

    .activity-content p {
      margin: 0 0 0.25rem 0;
      font-size: 0.875rem;
      color: #666;
    }

    .activity-time {
      font-size: 0.75rem;
      color: #999;
    }

    .description-card {
      background: white;
      border-radius: 24px;
      padding: 3rem;
      margin: 0 1.5rem 1.5rem 1.5rem;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
      max-width: 1400px;
      margin-left: auto;
      margin-right: auto;
    }

    .description-title {
      font-size: 2rem;
      font-weight: 700;
      margin: 0 0 2rem 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      text-align: center;
      line-height: 1.2;
      word-wrap: break-word;
      overflow-wrap: break-word;
    }

    .description-section {
      margin-bottom: 2.5rem;
    }

    .description-section h2 {
      font-size: 1.75rem;
      font-weight: 600;
      color: #333;
      margin: 0 0 1rem 0;
      padding-bottom: 0.5rem;
      border-bottom: 3px solid #667eea;
      display: inline-block;
    }

    .description-section p {
      font-size: 1.125rem;
      line-height: 1.8;
      color: #555;
      margin: 0;
    }

    .feature-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    .feature-list li {
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
      padding: 1.5rem;
      border-radius: 16px;
      border: 1px solid rgba(102, 126, 234, 0.2);
      transition: all 0.3s ease;
    }

    .feature-list li:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.2);
    }

    .feature-list strong {
      display: block;
      font-size: 1.25rem;
      color: #667eea;
      margin-bottom: 0.5rem;
    }

    .feature-list p {
      font-size: 1rem;
      color: #666;
      margin: 0;
    }

    .contact-info {
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
      padding: 1.5rem;
      border-radius: 12px;
      border: 1px solid rgba(102, 126, 234, 0.2);
    }

    .contact-info p {
      font-size: 1.125rem;
      margin: 0.5rem 0;
      color: #333;
    }

    @media (max-width: 768px) {
      .description-container {
        min-height: calc(100vh - 32px);
      }

      .welcome-section {
        flex-direction: column;
        text-align: center;
        padding: 2rem;
        margin: 1rem;
      }

      .welcome-content h1 {
        font-size: 1.75rem;
      }

      .welcome-content .subtitle {
        font-size: 1rem;
      }

      .description-card {
        padding: 2rem;
        margin: 0 1rem 1rem 1rem;
      }

      .description-title {
        font-size: 2rem;
      }

      .feature-list {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 480px) {
      .welcome-section {
        padding: 1.5rem;
        margin: 0.75rem;
      }

      .welcome-content h1 {
        font-size: 1.5rem;
      }

      .welcome-content .subtitle {
        font-size: 0.875rem;
      }

      .pulse-circle {
        width: 80px;
        height: 80px;
      }

      .description-card {
        padding: 1.5rem;
        margin: 0 0.75rem 0.75rem 0.75rem;
      }

      .description-title {
        font-size: 1.75rem;
      }

      .description-section h2 {
        font-size: 1.5rem;
      }
    }
  `,
})
export class DescriptionComponent {}
