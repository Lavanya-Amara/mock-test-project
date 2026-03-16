import { Router, RouterLink } from '@angular/router';

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = "";
  password = "";

  constructor(private auth: AuthService, private router: Router){}

  login(){

    const data = {
      email: this.email,
      password: this.password
    }

    this.auth.login(data).subscribe((res:any)=>{

      console.log(res);

      localStorage.setItem("token", res.token)
     localStorage.setItem("student_type", res.user.student_type);
     localStorage.setItem("email", res.user.email);
      if(res.user.role === "admin"){
        this.router.navigate(['/admin-dashboard'])
      }
      else if(res.user.role === "student"){

        if(res.user.student_type === "ug"){
          this.router.navigate(['/ug-dashboard'])
        }
        else{
          this.router.navigate(['/pg-dashboard'])
        }

      }
      else if(res.user.role?.toLowerCase() === "teacher"){

console.log("Teacher detected");
localStorage.setItem("teacher_id",res.user.id);
this.router.navigate(['/teacher-dashboard']);
}
    },err=>{
      alert("Invalid login credentials");
    })

  }

}