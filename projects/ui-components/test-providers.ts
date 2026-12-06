/**
 * Providers shared by every spec of the library (local runs: `pnpm test`).
 * The library is zoneless, so the test bed uses the zoneless scheduler.
 */
import { provideZonelessChangeDetection } from '@angular/core';

export default [provideZonelessChangeDetection()];
