import { LogicFn, SchemaPath, validate, createMetadataKey } from "@angular/forms/signals";

export const MIN_WORDS = createMetadataKey<number>();

export function minWords(path: SchemaPath<string>, minValue: number | LogicFn<string, number>) {

  validate(path, ctx => {
    const value = ctx.value();
      const threshold = (typeof minValue === 'number') ? minValue : minValue(ctx);
      const wordCount = value.trim().split(/\s+/).length;
      if (wordCount < threshold) {
        return {
          kind: 'min-words',
          message: `Description needs to be at least ${threshold} words long (currently there are ${wordCount} words)`,
        };
      }
      return undefined;
  })
}
