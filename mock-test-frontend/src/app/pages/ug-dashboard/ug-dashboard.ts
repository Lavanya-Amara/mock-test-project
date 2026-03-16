import { Component, OnInit } from '@angular/core';
import { Router , RouterLink} from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-ug-dashboard',
  templateUrl: './ug-dashboard.html',
  imports:[RouterLink],
  styleUrls: ['./ug-dashboard.css']
})
export class UgDashboard implements OnInit {

  classes: any[] = [];

  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit() {

    this.http.get<any[]>("http://localhost:5000/api/live-classes/ug")
    .subscribe(data => {
      console.log(data);
      this.classes = data;
    });

  }

  logout() {
    localStorage.removeItem("token");
    this.router.navigate(['/login']);
  }

}