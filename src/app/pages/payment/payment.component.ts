import { Component } from '@angular/core';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent {
  loading = true;
  ngOnInit() {
    setTimeout(() => this.loading = false, 1200);
  }
}
