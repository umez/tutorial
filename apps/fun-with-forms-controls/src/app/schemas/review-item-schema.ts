import {
  disabled,
  max,
  min,
  readonly,
  required,
  schema,
  validateTree,
} from '@angular/forms/signals';
import { ReviewItem } from '../models/dinner-review.model';

export const reviewItemSchema = schema<ReviewItem>((p) => {
  min(p.rating, 1, {
    message: 'Min 1',
  });

  max(p.rating, 5, {
    message: 'Max 5',
  });

  disabled(p.rating, ctx => ctx.valueOf(p.recommendation ) === 'not-recommend');

  readonly(p.rating, ctx => ctx.valueOf(p.recommendation ) === 'no-opinion');

  validateTree(p, (ctx) => {
    const rating = ctx.valueOf(p.rating);
    const recommendation = ctx.valueOf(p.recommendation);
    if (rating >= 4 && recommendation === 'not-recommend') {
      return [
        {
          kind: 'rating-conflict',
          message: 'Rating Conflict',
          field: p.rating,
        },
        {
          kind: 'rating-conflict',
          message: 'Rating Conflict',
          field: p.recommendation,
        },
      ];
    }

    return undefined;
  });
});
