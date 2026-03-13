import { computed } from "@angular/core";
import { ValidationResult, } from "@angular/forms/signals";

export function minWords (min: number) {
    return (ctx: ValidationResult<any>) => {
      const value = ctx.value()?.trim() ?? '';
      const words = value.split(/\s+/).filter(Boolean);  
      if (words.length < min) {
        return {
          message: `Description must be at least ${min} words, currently ${words.length} words`,
          kind: 'min-words'
        };
      }  
      return undefined;
    };
  }

  function showDescriptionErrors(control: any) {
    return control.invalid() && (control.touched() || control.dirty());
  }
    

  export function createErrorSignal(control: any) {
    return computed(() => showDescriptionErrors(control()));
  }
