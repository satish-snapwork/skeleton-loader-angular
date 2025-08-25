import { Component } from '@angular/core';

@Component({
  selector: 'app-article',
  templateUrl: './article.component.html',
  styleUrls: ['./article.component.css']
})
export class ArticleComponent {
  loading = true;
  ngOnInit() {
    setTimeout(() => this.loading = false, 1200);
  }
}
