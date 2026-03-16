import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { NgFor, NgIf, isPlatformBrowser } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
selector:'app-teacher-dashboard',
standalone:true,
imports:[RouterModule,NgFor,NgIf],
templateUrl:'./teacher-dashboard.html',
styleUrls:['./teacher-dashboard.css']
})
export class TeacherDashboard implements OnInit {

papers:any[]=[];
loading=true;

constructor(
private http:HttpClient,
private cd: ChangeDetectorRef,
@Inject(PLATFORM_ID) private platformId:Object
){}

ngOnInit(){

if(isPlatformBrowser(this.platformId)){

const teacherId = localStorage.getItem("teacher_id");

this.http.get(`http://localhost:5000/api/teacher-papers/${teacherId}`)
.subscribe((res:any)=>{

console.log("Papers:",res);
this.papers = res;
this.loading=false;
this.cd.detectChanges();
});

}

}

}