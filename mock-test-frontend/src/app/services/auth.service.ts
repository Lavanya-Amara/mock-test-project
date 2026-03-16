import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  api = "http://localhost:5000/api";

  constructor(private http: HttpClient) {}

  login(data:any){
    return this.http.post(this.api + "/login", data);
  }

  register(data:any){
    return this.http.post(this.api + "/register", data);
  }
getStudents(){

  return this.http.get("http://localhost:5000/api/students");

}

}