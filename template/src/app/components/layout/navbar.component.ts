import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav style="
      background: #0a0a0a;
      border-bottom: 1px solid #1f1f1f;
      padding: 0 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 60px;
    ">
      <a routerLink="/" style="
        color: #ffffff;
        text-decoration: none;
        font-size: 1.1rem;
        font-weight: 700;
        letter-spacing: -0.01em;
      ">
        ◆ Digital Cinema
      </a>

      <a routerLink="/"
         routerLinkActive="active-link"
         [routerLinkActiveOptions]="{ exact: true }"
         style="
           color: #6b7280;
           text-decoration: none;
           font-size: 0.9rem;
           font-weight: 500;
         ">
        Sessions
      </a>
    </nav>
  `,
  styles: [`
    .active-link {
      color: #ffffff !important;
    }
  `],
})
export class NavbarComponent {}