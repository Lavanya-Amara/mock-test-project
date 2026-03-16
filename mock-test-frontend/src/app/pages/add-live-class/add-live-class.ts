import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-live-class',
  standalone:true,
  imports:[FormsModule,CommonModule],
  templateUrl:'./add-live-class.html',
  styleUrl:'./add-live-class.css'
})
export class AddLiveClass{

title=""
subject=""
class_link=""
student_type="ug"

constructor(private http:HttpClient){}

addClass(){

const data={
title:this.title,
subject:this.subject,
class_link:this.class_link,
student_type:this.student_type
}

this.http.post("http://localhost:5000/api/live-classes",data)
.subscribe(res=>{

alert("Live Class Added")

})

}

}