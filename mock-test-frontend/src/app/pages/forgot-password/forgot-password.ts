import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrls: ['./forgot-password.css']
})

export class ForgotPassword {

  email="";

  constructor(private http:HttpClient){}

  resetPassword(){

    const data={
      email:this.email
    }

    this.http.post("http://localhost:5000/api/forgot-password",data)
    .subscribe((res:any)=>{

      alert(res.message);

    },err=>{

      alert("Email not found");

    })

  }

}