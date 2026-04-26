import { Component } from '@angular/core';
import { FormulaireContactComponent } from './formulaire-contact/formulaire-contact';
import { ListeContactsComponent } from './liste-contacts/liste-contacts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormulaireContactComponent,
    ListeContactsComponent
  ],
  templateUrl: './app.html'
})
export class AppComponent {}