import type { ValidationError } from '@angular/forms/signals';

/**
 * Messages keyed by error kind. Accepts both Reactive Forms keys
 * (`required`, `minlength`, `maxlength`…) and Signal Forms keys
 * (`required`, `minLength`, `maxLength`, `minDate`…).
 */
export type ShkErrorMessages = { [kind: string]: string };

/**
 * Converts Signal Forms errors (the ones the `FormField` directive delivers to
 * the `errors` input) into the same map exposed by `AbstractControl.errors`.
 *
 * This way controls reuse a single message mapping for Reactive Forms and
 * Signal Forms, and the error parameters (`minLength`, `min`, `maxDate`…) are
 * available under the names Signal Forms uses.
 */
export function signalErrorsToMap(
  errors: readonly ValidationError.WithOptionalFieldTree[] | undefined,
): Record<string, any> | null {
  if (!errors || errors.length === 0) {
    return null;
  }

  const map: Record<string, any> = {};

  for (const error of errors) {
    const params: Record<string, unknown> = {};

    for (const [key, value] of Object.entries(error)) {
      if (key !== 'kind' && key !== 'message' && key !== 'fieldTree' && key !== 'formField') {
        params[key] = value;
      }
    }

    map[error.kind] = { ...params, message: error.message };
  }

  return map;
}

/**
 * Builds the readable message list for an error map.
 *
 * The map may come from `AbstractControl.errors` (Reactive Forms) or from
 * `signalErrorsToMap` (Signal Forms). Priority order:
 * 1. Message configured in `errorMessages`.
 * 2. The error's own message (`message`), e.g. `requiredError({ message })`.
 * 3. Translated message for the error kind.
 *
 * Signal Forms `minLength`/`maxLength` keys are translated with the same
 * `validation.minlength`/`validation.maxlength` keys Reactive Forms uses, so no
 * extra translations are needed.
 */
export function errorMessagesFromMap(
  errors: Record<string, any> | null | undefined,
  customErrors: ShkErrorMessages,
  translate: (key: string, params?: Record<string, any>) => string,
): string[] {
  if (!errors) {
    return [];
  }

  return Object.keys(errors).map((key) => {
    if (customErrors[key]) {
      return customErrors[key];
    }

    const detail = errors[key] ?? {};
    if (typeof detail.message === 'string' && detail.message) {
      return detail.message;
    }

    switch (key) {
      case 'required':
        return translate('validation.required');
      case 'email':
        return translate('validation.email');
      case 'minlength':
      case 'minLength':
        return translate('validation.minlength', {
          requiredLength: detail.requiredLength ?? detail.minLength,
        });
      case 'maxlength':
      case 'maxLength':
        return translate('validation.maxlength', {
          requiredLength: detail.requiredLength ?? detail.maxLength,
        });
      case 'pattern':
        return translate('validation.pattern');
      case 'min':
        return translate('validation.min', { min: detail.min });
      case 'max':
        return translate('validation.max', { max: detail.max });
      case 'minDate':
        return translate('validation.minDate', { minDate: detail.minDate });
      case 'maxDate':
        return translate('validation.maxDate', { maxDate: detail.maxDate });
      default:
        return translate('validation.invalid');
    }
  });
}
