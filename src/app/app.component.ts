import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";
import { AppComponent as AppMobile} from './mobile/app/app.component';
import { IonRouterOutlet } from "@ionic/angular/standalone";

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonRouterOutlet,
    RouterOutlet,
    AppMobile
  ],
  standalone: true
})
export class AppComponent {
  constructor() {}
}
