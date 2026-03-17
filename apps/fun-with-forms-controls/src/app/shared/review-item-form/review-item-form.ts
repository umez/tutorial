import { Component, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { ReviewItem } from '../../models/dinner-review.model';
import { FieldWrapper } from '../field-wrapper/field-wrapper';
import { FieldStyleDirective } from '../field-styling.directive';
import { StartRating } from '../star-rating/star-rating';

@Component({
  selector: 'app-review-item-form',
  imports: [FieldWrapper, FormField, FieldStyleDirective, StartRating],
  templateUrl: './review-item-form.html',
  styleUrl: './review-item-form.scss',
})
export class ReviewItemForm {

  readonly header = input('');
  readonly formField = input.required<FieldTree<ReviewItem>>();

}
