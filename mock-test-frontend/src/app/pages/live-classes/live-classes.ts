import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-live-classes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './live-classes.html',
  styleUrls: ['./live-classes.css']
})
export class LiveClasses implements OnInit {

  classes:any[]=[];

  constructor(private http:HttpClient, private cd:ChangeDetectorRef){}

  ngOnInit(){

    const type = localStorage.getItem("student_type");  // ug or pg

    this.http.get<any[]>("http://localhost:5000/api/live-classes/"+type)
    .subscribe(data=>{
      console.log("Classes:",data);
      this.classes=data;
      this.cd.detectChanges();
    });

  }

}