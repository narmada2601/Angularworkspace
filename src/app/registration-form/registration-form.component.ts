import { Component } from '@angular/core';

@Component({
  selector: 'app-registration-form',
  templateUrl: './registration-form.component.html',
  styleUrls: ['./registration-form.component.css']
})
export class RegistrationFormComponent {
  isRegistered = false;

   selectedRole: string = 'user'; 
   gender:string=" ";
address:string="";

status: string = 'active';

getStatus()
      {
        if (this.status === 'active') 
          {
              return { color: 'green', 'font-weight': 'bold' };
         }
          else if (this.status === 'pending')
             {
                  return { color: 'orange', 'font-weight': 'normal' };
            } 
            else {
                 return { color: 'red', 'font-weight': 'normal' };
                  }
         }
   
 registerAccount() {
     
    
      
      }
      bc="blue";
      changecolor()
      {
        this.bc="red";
      }
      
  
      }      
     


