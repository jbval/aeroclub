import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inscription',
  imports: [RouterLink],
  templateUrl: './inscription.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './inscription.component.scss',
})
export class InscriptionComponent {}
