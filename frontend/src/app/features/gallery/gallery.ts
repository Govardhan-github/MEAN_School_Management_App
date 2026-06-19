import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  imports: [CommonModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class Gallery {
  galleries: any = [];

  constructor(private apiService: Api) { }

  ngOnInit() {
    window.scrollTo(0, 0)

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
  
 