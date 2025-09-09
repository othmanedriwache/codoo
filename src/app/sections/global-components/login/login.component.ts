import {Component, OnInit} from '@angular/core';


@Component({
  selector: 'app-login',
  styleUrls: [
    'login.component.scss'
  ],
  styles: [`
    :host ::ng-deep .pi-eye,
    :host ::ng-deep .pi-eye-slash {
      transform: scale(1.6);
      margin-right: 1rem;
      color: var(--primary-color) !important;
    }
  `],
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {

  valCheck: string[] = ['remember'];

  ngOnInit(): void {
  }

}
