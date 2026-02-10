import { Component, Input, OnInit } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-input-error',
  templateUrl: './input-error.component.html',
  styleUrls: ['./input-error.component.css']
})
export class InputErrorComponent implements OnInit {
  @Input() minMsg?: string;
  @Input() maxMsg?: string;
  @Input() minLengthMsg?: string;
  @Input() maxLengthMsg?: string;
  @Input() requredMsg?: string;
  @Input() invalidMsg?: string;
  @Input() emailMsg?: string;
  @Input() patternMsg?: string;
  @Input() passwordPatternMsg?: string;
  @Input() digitsOrCharMsg?: string;

  @Input() control!: AbstractControl;
  @Input() MsgKey!: string;
  @Input() max?: number;
  @Input() min?: number;
  @Input() maxLength?: string;
  @Input() minLength?: string;
  @Input() showOnlyError?: boolean = false;
  @Input() showMsg?: boolean = true;

  constructor() {}

  ngOnInit(): void {}

  getMessage(field:string){
    if (
      this.control.hasError('required') ||
      this.control.hasError('notEmpty')
    ) {
      return this.requredMsg
        ? this.requredMsg
        : this.MsgKey + ' is required!';
    }

    if (this.control.hasError('email')) {
      return this.invalidMsg
        ? this.invalidMsg
        : this.MsgKey + ' is invalid!';
    }

    if (this.control.hasError('invalid')) {
      return this.invalidMsg
        ? this.invalidMsg
        : this.MsgKey + ' is invalid!';
    }

    if (this.control.hasError('pattern')) {
      return this.patternMsg
        ? this.patternMsg
        : ' Please Enter Valid ' + this.MsgKey + ' Id!';
    }

    // if (this.control.hasError('pattern')) {
    //   return this.passwordPatternMsg
    //     ? this.passwordPatternMsg
    //     : this.MsgKey + ' must be one upperCase, one lowerCase, one numeral and one special character along with ' + this.MsgKey + ' charcters!';
    // }

    if (this.control.hasError('min')) {
      return this.minMsg
        ? this.minMsg
        : this.MsgKey +
            ' must be greater than or equal to ' +
            this.min +
            '!';
    }

    if (this.control.hasError('matDatepickerMin')) {
      return this.minMsg
        ? this.minMsg
        : this.MsgKey + ' must be greater than or equal to start date!';
    }

    if (this.control.hasError('max')) {
      return this.maxMsg
        ? this.maxMsg
        : this.MsgKey + ' must be less than or equal to ' + this.max + '!';
    }

    if (this.control.hasError('minlength')) {
      return this.minLengthMsg
        ? this.minLengthMsg
        : this.MsgKey +
            ' length must be between ' +
            this.minLength +
            ' ' + this.digitsOrCharMsg;
    }

    if (this.control.hasError('maxlength')) {
      return this.maxLengthMsg
        ? this.maxLengthMsg
        : this.MsgKey +
            ' length must be between ' +
            this.maxLength +
            ' ' +this.digitsOrCharMsg;
    }

    if (this.control.hasError('uriError')) {
      return this.control.errors!['uriError']['msg'];
    }

    if (this.control.hasError('mobileError')) {
      return this.control.errors!['mobileError']['msg'];
    }

    if (
      this.control.hasError('addressErr') &&
      !(this.control.hasError('addressErr') as any)['valid']
    ) {
      return this.control.errors!['addressErr']['msg'];
    }

    if (
      this.control.hasError('gstOrPanError') &&
      !(this.control.hasError('gstOrPanError') as any)['valid']
    ) {
      return this.control.errors!['gstOrPanError']['msg'];
    }

    return;
  }

}
