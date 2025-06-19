import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function enumValidator(enumType: { [key: string]: string | number }): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (!value) {
      return null;
    }
    const validValues = Object.values(enumType);
    return validValues.includes(value) ? null : { invalidEnum: { value } };
  };
} 