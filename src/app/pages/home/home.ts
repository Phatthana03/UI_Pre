import { Component, OnInit } from '@angular/core';
import { DataModelService } from '../../services/data';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit{

  username_login: any;

  constructor(private authData: DataModelService) {}

  ngOnInit(): void {
  this.authData.currentUser.subscribe(data => {
    this.username_login = data;
    
  });
}
}
