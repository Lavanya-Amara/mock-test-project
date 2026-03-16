import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './change-password.html',
  styleUrls: ['./change-password.css']
})
export class ChangePassword {

  oldPassword = "";
  newPassword = "";

  constructor(private http: HttpClient) {}

  changePassword() {

    const email = localStorage.getItem("email");

    const body = {
      email: email,
      oldPassword: this.oldPassword,
      newPassword: this.newPassword
    };

    console.log("Sending:", body);

    this.http.post("http://localhost:5000/api/change-password", body)
    .subscribe({

      next: (res:any) => {
        alert(res.message);   // success message

        this.oldPassword = "";
        this.newPassword = "";
      },

      error: (err) => {

        if(err.status === 401){
          alert("Wrong old password");
        } 
        else {
          alert("Something went wrong");
        }

        this.oldPassword = "";
        this.newPassword = "";
      }

    });

  }

}