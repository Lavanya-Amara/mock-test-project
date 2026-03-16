import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-students',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-students.html',
  styleUrls : ['./view-students.css']
})
export class ViewStudents implements OnInit {

  students:any[] = [];

  constructor(private http: HttpClient, private cd: ChangeDetectorRef) {}

  ngOnInit(){

    this.http.get<any[]>('http://localhost:5000/api/students')
    .subscribe(data=>{
      console.log(data);
      this.students = data;
      this.cd.detectChanges();   // ⭐ forces UI update
    });

  }

}