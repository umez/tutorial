
import { Component, inject } from '@angular/core';
import { MoviesService } from './services/movies.service';
import { CommonModule } from '@angular/common';
import {  RouterModule } from '@angular/router';
import { ɵInternalFormsSharedModule } from "@angular/forms";

@Component({
  selector: 'app-router-input',
  imports: [CommonModule, RouterModule, ɵInternalFormsSharedModule],
  templateUrl: './router-input.html',
  styleUrl: './router-input.scss',
})
export class RouterInput {
  readonly moviesService = inject(MoviesService);
}
