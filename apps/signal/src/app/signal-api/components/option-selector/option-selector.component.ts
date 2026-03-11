
import { CommonModule } from '@angular/common';
import { Component, contentChild, input, model } from '@angular/core';
import { OptionDirective } from './option-directive';

@Component({
  selector: 'app-option-selector',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './option-selector.component.html',
  styleUrl: './option-selector.component.scss'
})
export class OptionSelector {
  options = input.required<string[]>();

  selected = model.required<string>()

  readonly templateDirective = contentChild(OptionDirective)

  select(option: string) {
    this.selected.set(option);
  }
}
