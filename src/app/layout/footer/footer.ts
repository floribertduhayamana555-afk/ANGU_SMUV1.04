import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="app-footer">
      <span class="footer-text">I love myself</span>
      <button class="theme-toggle-btn" (click)="toggleTheme()">
        <span>🎨</span>
        <span>Changer Thème</span>
      </button>
    </footer>
  `,
  styles: `
    .app-footer {
      position: fixed;
      bottom: 0;
      left: 260px;
      right: 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 0.5rem 1.5rem;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      box-shadow: 0 -4px 20px rgba(102, 126, 234, 0.3);
      z-index: 1000;
      height: 50px;
    }

    .footer-text {
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      color: white;
      font-size: 1rem;
      font-weight: 600;
      letter-spacing: 1px;
    }

    .theme-toggle-btn {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.4rem 1rem;
      background: rgba(255, 255, 255, 0.2);
      color: white;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 20px;
      cursor: pointer;
      font-size: 0.875rem;
      font-weight: 600;
      transition: transform 0.3s, box-shadow 0.3s, background 0.3s;
      backdrop-filter: blur(10px);
    }

    .theme-toggle-btn:hover {
      transform: translateY(-2px);
      background: rgba(255, 255, 255, 0.3);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
    }

    .theme-toggle-btn span:first-child {
      font-size: 1.1rem;
    }

    @media (max-width: 1024px) {
      .app-footer {
        left: 0;
      }
    }

    @media (max-width: 768px) {
      .app-footer {
        height: 45px;
        padding: 0.4rem 1rem;
      }

      .footer-text {
        font-size: 0.875rem;
      }

      .theme-toggle-btn {
        padding: 0.3rem 0.75rem;
        font-size: 0.75rem;
        gap: 0.3rem;
      }

      .theme-toggle-btn span:first-child {
        font-size: 1rem;
      }
    }

    @media (max-width: 480px) {
      .app-footer {
        height: 40px;
        padding: 0.3rem 0.75rem;
      }

      .footer-text {
        font-size: 0.75rem;
        letter-spacing: 0.5px;
      }

      .theme-toggle-btn {
        padding: 0.25rem 0.5rem;
        font-size: 0.7rem;
      }

      .theme-toggle-btn span:last-child {
        display: none;
      }
    }
  `,
})
export class Footer {
  currentTheme = signal(0);

  themes = [
    {
      name: 'Purple',
      primary: '#667eea',
      secondary: '#764ba2',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%)'
    },
    {
      name: 'Blue',
      primary: '#4facfe',
      secondary: '#00f2fe',
      background: 'linear-gradient(135deg, #e0f7fa 0%, #b2ebf2 100%)'
    },
    {
      name: 'Green',
      primary: '#43e97b',
      secondary: '#38f9d7',
      background: 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)'
    },
    {
      name: 'Orange',
      primary: '#f093fb',
      secondary: '#f5576c',
      background: 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)'
    },
    {
      name: 'Dark',
      primary: '#2c3e50',
      secondary: '#34495e',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
    }
  ];

  toggleTheme(): void {
    this.currentTheme.update((index) => (index + 1) % this.themes.length);
    this.applyTheme();
  }

  applyTheme(): void {
    const theme = this.themes[this.currentTheme()];

    // Update footer background
    const footer = document.querySelector('.app-footer') as HTMLElement;
    if (footer) {
      footer.style.background = `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`;
      footer.style.boxShadow = `0 -4px 20px ${theme.primary}66`;
    }

    // Update dashboard container
    const container = document.querySelector('.dashboard-container') as HTMLElement;
    if (container) {
      container.style.background = theme.background;
    }

    // Update welcome section
    const welcomeSection = document.querySelector('.welcome-section') as HTMLElement;
    if (welcomeSection) {
      welcomeSection.style.background = `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`;
    }

    // Update stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
      (card as HTMLElement).style.borderTopColor = index % 2 === 0 ? theme.primary : theme.secondary;
    });

    const statIcons = document.querySelectorAll('.stat-icon');
    statIcons.forEach((icon, index) => {
      (icon as HTMLElement).style.background = index % 2 === 0
        ? `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`
        : `linear-gradient(135deg, ${theme.secondary} 0%, ${theme.primary} 100%)`;
    });

    // Update progress fills
    const progressFills = document.querySelectorAll('.progress-fill');
    progressFills.forEach((fill) => {
      (fill as HTMLElement).style.background = `linear-gradient(90deg, ${theme.primary} 0%, ${theme.secondary} 100%)`;
    });

    // Update action buttons
    const actionBtns = document.querySelectorAll('.action-btn');
    actionBtns.forEach((btn, index) => {
      const colors = [theme.primary, theme.secondary, '#4facfe', '#43e97b'];
      (btn as HTMLElement).style.background = `linear-gradient(135deg, ${colors[index % 4]} 0%, ${colors[(index + 1) % 4]} 100%)`;
    });

    // Update sidebar
    const sidebar = document.querySelector('.sidebar') as HTMLElement;
    if (sidebar) {
      sidebar.style.background = `linear-gradient(180deg, ${this.adjustColor(theme.primary, -40)} 0%, ${this.adjustColor(theme.secondary, -30)} 50%, ${this.adjustColor(theme.primary, -20)} 100%)`;
    }

    const logoIcon = document.querySelector('.logo-icon') as HTMLElement;
    if (logoIcon) {
      logoIcon.style.background = `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`;
      logoIcon.style.boxShadow = `0 8px 20px ${theme.primary}66`;
    }

    const logoText = document.querySelector('.logo-text h1') as HTMLElement;
    if (logoText) {
      logoText.style.background = `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`;
      logoText.style.webkitBackgroundClip = 'text';
      logoText.style.webkitTextFillColor = 'transparent';
      logoText.style.backgroundClip = 'text';
    }

    const navIndicators = document.querySelectorAll('.nav-indicator');
    navIndicators.forEach((indicator) => {
      (indicator as HTMLElement).style.background = `linear-gradient(180deg, ${theme.primary} 0%, ${theme.secondary} 100%)`;
    });

    const activeNavItems = document.querySelectorAll('.nav-item.active');
    activeNavItems.forEach((item) => {
      (item as HTMLElement).style.background = `linear-gradient(135deg, ${theme.primary}4D 0%, ${theme.secondary}4D 100%)`;
    });
  }

  adjustColor(color: string, amount: number): string {
    const hex = color.replace('#', '');
    const num = parseInt(hex, 16);
    const r = Math.min(255, Math.max(0, (num >> 16) + amount));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount));
    const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
    return `#${(1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1)}`;
  }

  ngOnInit(): void {
    this.checkSidebarState();
    this.observeSidebarChanges();
  }

  checkSidebarState(): void {
    const sidebar = document.querySelector('.sidebar') as HTMLElement;
    const footer = document.querySelector('.app-footer') as HTMLElement;
    const appContainer = document.querySelector('.app-container') as HTMLElement;
    if (sidebar && footer && appContainer) {
      const isMobile = window.innerWidth <= 768;
      if (appContainer.classList.contains('sidebar-closed')) {
        footer.style.left = '0';
      } else {
        if (isMobile) {
          footer.style.left = '0';
        } else {
          footer.style.left = '260px';
        }
      }
    }
  }

  observeSidebarChanges(): void {
    const appContainer = document.querySelector('.app-container') as HTMLElement;
    if (appContainer) {
      const observer = new MutationObserver(() => {
        this.checkSidebarState();
      });
      observer.observe(appContainer, {
        attributes: true,
        attributeFilter: ['class']
      });
    }
  }
}
