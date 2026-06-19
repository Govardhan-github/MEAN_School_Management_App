import { Component } from '@angular/core';
import { Api } from '../../../services/api';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule } from "@angular/router";

@Component({
  selector: 'app-events',
  imports: [CommonModule, RouterLink,RouterModule],
  templateUrl: './events.html',
  styleUrl: './events.scss'
})
export class Events {
events : any =[];

  constructor(private apiService : Api){}

  ngOnInit(){
    this.getNotices();
  }
  getNotices(){
    return this.apiService.getEvents().subscribe({
      next : (res:any) =>{
        if(res && res.status ===  "Y"){
          this.events = res.data
        }
      },
      error(err :any){
        console.error(err)
      }
    })
  }
}
