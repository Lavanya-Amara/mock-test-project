import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-register',
 imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  name = "";
  email = "";
  password = "";
  student_type = "ug";

  constructor(private auth:AuthService){}

  register(){

    const data = {
      name: this.name,
      email: this.email,
      password: this.password,
      student_type: this.student_type
    };

    console.log("Sending:", data);

    this.auth.register(data).subscribe((res:any)=>{
      console.log(res);
      alert("Registered Successfully");
    });

  }

}