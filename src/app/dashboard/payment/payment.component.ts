import { Component, OnInit, ViewChild } from '@angular/core';
import { switchMap } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { FormGroup, Validators, FormBuilder } from '@angular/forms';
import { StripeCardNumberComponent, StripeService } from 'ngx-stripe';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import {
  StripeCardElementOptions,
  StripeElementsOptions,
  PaymentIntent,

} from '@stripe/stripe-js';
import { environment } from "src/environments/environment";

const LOCALURL = environment.apiUrl
import { Observable } from 'rxjs';
import { NotifectionService } from 'src/app/services/notifection.service';
@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {

  @ViewChild(StripeCardNumberComponent)
  card!: StripeCardNumberComponent;

  cardOptions!: StripeCardElementOptions;
  elementsOptions!: StripeElementsOptions
  paymentForm!: FormGroup;
  id: any;
  amount: any;


  constructor(private http: HttpClient,
    private fb: FormBuilder,
    private stripeService: StripeService, private _toster: NotifectionService, private route: ActivatedRoute, private router: Router,
    private dialog: MatDialog) {

  }

  ngOnInit(): void {
    this.route.params.subscribe((res: any) => {
      this.id = res['id']
      this.amount = res["amount"]
    });
    this.cardOptions = {
      style: {
        base: {
          fontWeight: 400,
          fontFamily: 'Circular',
          fontSize: '19px',
          iconColor: '#666EE8',
          color: 'white',
          '::placeholder': {
            color: '#919191',
          },
        },
      },
    };

    this.elementsOptions = {
      locale: 'en',
    };

    this.initForm();
  }




  initForm() {


    this.paymentForm = this.fb.group({
      // name: ['', Validators.required],
      // email: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      // amount: ["", [Validators.required, Validators.pattern(/\d+/)]],
    });


  };
  get f() { return this.paymentForm.controls; }

  pay(): void {
    if (this.paymentForm.invalid) {

      return this.paymentForm.markAllAsTouched();
    }
console.log(this.amount);
console.log(this.id);

    this.createPaymentIntent(this.amount)
      .pipe(
        switchMap((pi: any) => {
          console.log('PaymentIntent:', pi); // Log the PaymentIntent object
          return this.stripeService.confirmCardPayment(pi.result, {
            payment_method: {
              card: this.card.element,
              // billing_details: {
              //   email: this.paymentForm.get("email")?.value,
              //   name: this.paymentForm.get('name')?.value,
              // },
            },
          });
        })
      )


      .subscribe({
        next: (result: any) => {
          console.log(result, "result..........");
          if (result.error) {
            // Show error to your customer (e.g., insufficient funds)
            console.log(result.error.message);
            this._toster.showError(result.error.message, 'Error');
          } else {
            // The payment has been processed!
            if (result.paymentIntent?.status === 'succeeded') { // Optional chaining here
              this._toster.showSuccess(result.message, 'Payment Successfull...');
              this.router.navigate(['/school']);
              this.paymentForm.reset();
            }
          }
        },
        error: (error: any) => {
          console.error(error); // Log the error for debugging
          if (error.status === 403) {
            // Handle 403 Forbidden error
            console.log("Error: 403 Forbidden -", error.error.message);
            this._toster.showError(error.error.message, 'Error');
          } else {
            // Handle other types of errors
            console.log("An error occurred:", error.statusText);
            this._toster.showError("An error occurred. Please try again later.", 'Error');
          }
        }
      });



  }
  navigateAndReload() {
    this.router.navigate(['/home']).then(() => {
      setTimeout(() => {
        window.location.reload();
      }, 10);
    });
  }
  createPaymentIntent(amount: number): Observable<PaymentIntent> {
    console.log(amount, "amount............");
    const id = this.id
    return this.http.post<PaymentIntent>(
      `${LOCALURL}/api/v1/user/create-payment-intent`,
      { amount, id }
    );
  }
}
