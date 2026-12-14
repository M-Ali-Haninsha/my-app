import { TestModuleMetadata } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { AppModule } from '../app/app.module';

/**
 * Reuses AppModule (all components, forms, router, icons) for unit tests,
 * but swaps the real HTTP backend for HttpTestingController so no requests
 * leave the test.
 */
export const appTestingModule: TestModuleMetadata = {
  imports: [AppModule],
  providers: [provideHttpClient(), provideHttpClientTesting()],
};
