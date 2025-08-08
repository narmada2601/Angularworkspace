import { Component } from '@angular/core';

@Component({
  selector: 'app-registration-form',
  templateUrl: './registration-form.component.html',
  styleUrls: ['./registration-form.component.css']
})
export class RegistrationFormComponent {
 registerAccount(e: Event) {
      e.preventDefault();
      alert('The form submission is done');
      
}
}
