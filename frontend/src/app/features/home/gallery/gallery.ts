import { Component } from '@angular/core';
import { Api } from '../../../services/api';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule } from "@angular/router";

@Component({
  selector: 'app-gallery',
  imports: [CommonModule, RouterLink,RouterModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss'
})
export class Gallery {
  galleries : any = [];

  constructor(private apiService: Api) { }

  ngOnInit() {
    this.getNotices();
  }
  getNotices() {
    return this.apiService.getGallery().subscribe({
      next: (res: any) => {
        if (res && res.status === "Y") {
         this.galleries = res.data;
         console.log(this.galleries);
         
        }
      },
      error(err: any) {
        console.error(err)
      }
    })
  }
}
