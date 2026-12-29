import { CanDeactivateFn } from '@angular/router';
export const unsavedGuard: CanDeactivateFn<{ dirty: boolean }> = c => !c.dirty || confirm('You have unsaved changes. Leave this page?');
