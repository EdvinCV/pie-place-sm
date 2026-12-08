import { Component, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';

export interface BioLink {
  id: string;
  title: string;
  url: string;
}

export interface ProfileInfo {
  brandName: string;
  handle: string;
  tagline: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  host: {
    '(document:keydown.escape)': 'closeAllModals()'
  }
})
export class App {
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly profile = signal<ProfileInfo>({
    brandName: 'PiePlace',
    handle: '@pieplace',
    tagline: 'Best Pies In Town 🥧 ⚡'
  });

  protected readonly links = signal<BioLink[]>([
    {
      id: 'instagram',
      title: 'PiePlace Instagram',
      url: 'https://www.instagram.com/thepieplacexela?fqnt=MWh3MGdyNG4xYzdhOQ=='
    },
    {
      id: 'whatsapp',
      title: 'PiePlace Whatsapp',
      url: 'https://wa.me/message/Y453E6OFWZLMB1'
    },
    { id: 'tiktok', title: 'PiePlace Tiktok', url: '#tiktok' },
    { id: 'catalogo', title: 'PiePlace Catalogo', url: '#catalogo' }
  ]);

  protected readonly selectedLinkId = signal<string | null>(null);
  protected readonly toastMessage = signal<string | null>(null);

  protected readonly selectedLink = computed(() => {
    const id = this.selectedLinkId();
    return id ? this.links().find((link) => link.id === id) ?? null : null;
  });

  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  protected openLinkOptions(event: Event, linkId: string): void {
    event.preventDefault();
    event.stopPropagation();
    this.closeAllModals();
    this.selectedLinkId.set(linkId);
  }

  protected onLinkClick(event: Event, link: BioLink): void {
    if (link.url.startsWith('#')) {
      event.preventDefault();
      this.showToast(`Selected "${link.title}"`);
    }
  }

  protected async copyLink(url?: string): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const target =
      url && !url.startsWith('#')
        ? url
        : `${window.location.origin}${url?.startsWith('#') ? '/' + url : ''}`;

    try {
      await navigator.clipboard.writeText(target);
      this.showToast('Link copied to clipboard');
    } catch {
      this.showToast('Copy not supported in this browser');
    }
    this.closeAllModals();
  }

  protected closeAllModals(): void {
    this.selectedLinkId.set(null);
  }

  private showToast(message: string): void {
    this.toastMessage.set(message);
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    if (isPlatformBrowser(this.platformId)) {
      this.toastTimer = setTimeout(() => {
        this.toastMessage.set(null);
      }, 2500);
    }
  }
}
