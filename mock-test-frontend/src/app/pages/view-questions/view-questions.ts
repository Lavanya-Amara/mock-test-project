import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector:'app-view-questions',
  standalone:true,
  imports:[NgFor,RouterModule],
  templateUrl:'./view-questions.html',
  styleUrls:['./view-questions.css']
})
export class ViewQuestions {

questions:any[]=[];
paper_id:any;
subject:any;

constructor(
private http:HttpClient,
private route:ActivatedRoute
){}

ngOnInit(){

this.route.paramMap.subscribe(params=>{

this.paper_id = params.get("paper_id");
this.subject = params.get("subject");

this.loadQuestions();

});

}

/* LOAD QUESTIONS */

loadQuestions(){

this.http.get<any[]>(
"http://localhost:5000/api/questions/"
+ this.paper_id + "/" + this.subject
)
.subscribe(data=>{

this.questions = data;

console.log("Questions:",data);

});

}


/* DELETE QUESTION FUNCTION */

deleteQuestion(id:number){

if(confirm("Delete this question?")){

this.http.delete("http://localhost:5000/api/question/"+id)
.subscribe(()=>{

alert("Question deleted");

/* remove from UI */

this.questions=this.questions.filter(q=>q.id!==id);

});

}

}

}