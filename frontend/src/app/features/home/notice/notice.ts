import { Component } from '@angular/core';
import { Api } from '../../../services/api';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-notice',
  imports: [RouterLink],
  templateUrl: './notice.html',
  styleUrl: './notice.scss'
})
export class Notice {
  notices ="";

  constructor(private apiService : Api){}

  ngOnInit(){
    this.getNotices();
  }
  getNotices(){
    return this.apiService.getNotices().subscribe({
      next : (res:any) =>{
        if(res && res.status ===  "Y"){
          let noticeArray : any = [];
          res.data.map((obj:any) =>{
            noticeArray.push(obj.title)
          })
          this.notices = noticeArray.join(", ");
          console.log(this.notices)
        }
      },
       error(err :any){
        console.error(err)
      }
    })
  }

}
