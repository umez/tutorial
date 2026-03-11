import { CommonModule } from '@angular/common';
import { ExamService } from './services/exam.service';
import { Component, inject } from '@angular/core';
import { QuestionPresenter } from './components/question-presenter/question-presenter';
import { Progress } from './components/progress/progress';
import { Done } from './components/done/done';

@Component({
  selector: 'app-service-signal',
  imports: [CommonModule, QuestionPresenter, Progress, Done],
  templateUrl: './service-signal.html',
  styleUrl: './service-signal.scss',
})
export class ServiceSignal {

  readonly store = inject(ExamService)

}
