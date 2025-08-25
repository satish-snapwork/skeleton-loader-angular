import { Component } from '@angular/core';

@Component({
  selector: 'app-listing',
  templateUrl: './listing.component.html',
  styleUrls: ['./listing.component.css']
})
export class ListingComponent {
  loading = true;
  items = [
    { title: 'Angular Skeleton Loader', desc: 'Elegant loading for Angular apps.', img: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' },
    { title: 'Responsive Design', desc: 'Build beautiful, mobile-first UIs.', img: 'https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=400&q=80' },
    { title: 'Fast Performance', desc: 'Improve perceived speed with skeletons.', img: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80' }
  ];
  ngOnInit() {
    setTimeout(() => this.loading = false, 1200);
  }
}
