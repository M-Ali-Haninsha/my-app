import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { appTestingModule } from 'src/testing/test-setup';

describe('AppComponent', () => {
  beforeEach(() => TestBed.configureTestingModule(appTestingModule));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the header', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header h1')?.textContent?.trim()).toBeTruthy();
  });
});
