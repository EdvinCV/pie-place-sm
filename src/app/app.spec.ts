import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the profile handle and link cards', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('@pieplace');
    const cards = Array.from(compiled.querySelectorAll('.link-card')).map((el) =>
      el.textContent?.trim(),
    );
    expect(cards).toEqual([
      'PiePlace Instagram',
      'PiePlace Whatsapp',
      'PiePlace Tiktok',
      'PiePlace Catalogo',
    ]);
  });
});
