import { Component, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DinnerReview } from './models/dinner-review.model';
import { JsonPipe } from '@angular/common';
import { disabled, email, form, FormField, hidden, readonly, required, submit, validate, validateTree } from '@angular/forms/signals';
import { createErrorSignal, minWords } from './validators/custom.validators';
import { ReviewsService } from './services/reviews-service';

@Component({
  imports: [RouterModule, JsonPipe, FormField],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'fun-with-forms';

  readonly model = signal<DinnerReview>({
    username: '',
    role: 'user',
    email: '',
    description: '',
    rating: 1,
    recommendation: 'no-opinion',
  })


  readonly reviewForm = form(this.model, path => {
    required(path.username, { message: 'Username is required'});
    required(path.email, {
      message: 'Email is required',
      when: (ctx) => ctx.valueOf(path.role) !== 'author' /// runs inside effects
    });

    disabled(path.email, (ctx) => ctx.valueOf(path.role) === 'author');
    readonly(path.email, (ctx) => ctx.valueOf(path.role) === 'author');

    hidden(path.email, (ctx) => ctx.valueOf(path.role) === 'author');

    email(path.email, { message: 'Email is not valid'});
    validate(path.description, (ctx) => {
      const role = ctx.valueOf(path.role);
      const min = role === 'author' ? 5 : 10;
      return minWords(min)(ctx);
    });/// runs inside effects

    validateTree(path, (ctx) => {
      const rating = ctx.valueOf(path.rating);
      const recommendation = ctx.valueOf(path.recommendation);

      // skip validation if values not filled yet
      if (!rating || !recommendation) return;

      if (rating >= 4 && recommendation === 'not-recommend') {

        const error = {
          kind: 'rating-conflict',
          message: 'If you recommend the dinner, rating must be at least 4'
        };

        return [
          { ...error, path: path.rating },
          { ...error, path: path.recommendation }
        ];
      }
      return undefined;
    });

  })

  onRecommendationChange() {
    console.log('recommendation changed');
    console.log(this.reviewForm.email().errors());
    console.log(this.reviewForm.rating().errors());
    console.log(this.reviewForm.recommendation().errors());
  }

  readonly reviewService = inject(ReviewsService);
  onSubmit() {
    submit(this.reviewForm, async frm => {
      console.log('starting')
    })
  }

  descriptionErrors = createErrorSignal(this.reviewForm.description);
}
