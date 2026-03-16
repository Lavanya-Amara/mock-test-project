import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-teacher',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './add-teacher.html',
  styleUrls: ['./add-teacher.css']
})
export class AddTeacher {

  name = "";
  email = "";
  password = "";
  subject = "";

  constructor(private http: HttpClient) {}

  addTeacher(){

    const body = {
      name:this.name,
      email:this.email,
      password:this.password,
      subject:this.subject
    }

     console.log("Sending teacher :",body);
    this.http.post("http://localhost:5000/api/add-teacher",body)
    .subscribe(res=>{
 
      alert("Teacher added successfully.");
 
    })

  }

}