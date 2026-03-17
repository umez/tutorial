import { Component, inject, signal } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { DinnerReview } from './models/dinner-review.model';
import {
  applyEach,
  disabled,
  email,
  form,
  FormField,
  max,
  min,
  minLength,
  required,
  submit,
  validate,
  validateTree,
} from '@angular/forms/signals';
import { RouterModule } from '@angular/router';
import { ReviewsService } from './services/reviews-service';

@Component({
  selector: 'app-root',
  imports: [RouterModule, JsonPipe, FormField],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly model = signal<DinnerReview>({
    username: 'Kobi Hari',
    role: 'user',
    email: 'uemz@ss.com',
    description: 'The dinner was very nice, we enjoyed it so much',
    reviews: [
       {
        aspect: 'Food',
        rating: 1,
        recommendation: 'no-opinion',
      },
      {
        aspect: 'Service',
        rating: 5,
        recommendation: 'recommend',
      }

    ]
  });

  readonly reviewForm = form(this.model, (path) => {
    required(path.username, {
      message: 'Username is required',
    });
    required(path.email, {
      message: 'Email is required',
      when: (ctx) => ctx.valueOf(path.role) !== 'author',
    });
    email(path.email, {
      message: 'Email is not in the correct format',
    });
    disabled(path, ctx => ctx.state.submitting())
    validate(path.description, (ctx) => {
      const value = ctx.value();
      const threshold = ctx.valueOf(path.role) === 'author' ? 10 : 5;
      const wordCount = value.trim().split(/\s+/).length;
      if (wordCount < threshold) {
        return {
          kind: 'min-words',
          message: `Description needs to be at least ${threshold} words long (currently there are ${wordCount} words)`,
        };
      }
      return undefined;
    });
    
    applyEach(path.reviews, (path) => {
      min(path.rating, 1, {
        message: 'Rating must be at least 1',
      })
      max(path.rating, 5, {
        message: 'Rating must be at most 5',
      })
      required(path.aspect, {
        message: 'Aspect is required',
      });
      required(path.rating, {
        message: 'Rating is required',
      });
      validateTree(path, (ctx) => {
        const rating = ctx.valueOf(path.rating);
        const recommendation = ctx.valueOf(path.recommendation);
        if (rating >= 4 && recommendation === 'not-recommend') {
          return [{
            kind: 'rating-conflict',
            message: 'If you recommend the dinner, rating must be at least 4',
            path: path.rating,
          },
          {
            kind: 'rating-conflict',
            message: 'If you recommend the dinner, rating must be at least 4',
            path: path.recommendation,
          }
        ]
        }
        return undefined;
      })
    })
  });

  addReviewItem() {
    this.model.update(state => ({
      ...state,
      reviews: [...state.reviews, {
        aspect: 'New Review',
        rating: 2,
        recommendation: 'no-opinion',
      }]
    }))
  }

  removeReviewItem(index: number) {
    this.model.update(state => ({
      ...state,
      reviews: state.reviews.filter((_, i) => i !== index)
    }))
  }

  reviewService = inject(ReviewsService)

  readonly submittedSuccessfully = signal(false);
  onSubmit() {
    submit(this.reviewForm, async frm => {
      console.log(frm);
      const res = await this.reviewService.submitReview(frm);
      if(!res) {
        this.submittedSuccessfully.set(true);
      }
      return res;
    })
  }
}
