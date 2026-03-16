import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-add-question-paper',
  standalone: true,
  imports: [FormsModule, NgFor],
  templateUrl: './add-question-paper.html',
  styleUrls: ['./add-question-paper.css']
})
export class AddQuestionPaper implements OnInit {

  title = "";
  exam_type = "";
  student_type = "";

  teacher_math = "";
  teacher_physics = "";
  teacher_chemistry = "";

  teachers: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {

    // load teachers
    this.http.get<any[]>("http://localhost:5000/api/teachers")
      .subscribe(data => {
        this.teachers = data;
      });

  }

  createPaper() {

    const body = {
      title: this.title,
      exam_type: this.exam_type,
      student_type: this.student_type,
      teacher_math: this.teacher_math,
      teacher_physics: this.teacher_physics,
      teacher_chemistry: this.teacher_chemistry
    };

    this.http.post("http://localhost:5000/api/create-paper", body)
      .subscribe((res:any)=>{

        alert(res.message);

        this.title="";
        this.exam_type="";
        this.student_type="";
        this.teacher_math="";
        this.teacher_physics="";
        this.teacher_chemistry="";

      });

  }

}