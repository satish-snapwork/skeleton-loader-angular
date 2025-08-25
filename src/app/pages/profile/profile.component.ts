import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  loading = true;
  ngOnInit() {
    setTimeout(() => this.loading = false, 1200);
  }
}
