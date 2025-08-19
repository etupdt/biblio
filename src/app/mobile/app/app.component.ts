import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IonApp, IonToolbar, IonSplitPane, IonImg, IonContent, IonMenu, IonHeader, IonItem, IonTitle, IonListHeader, IonNote, IonList, IonMenuToggle, IonIcon, IonLabel, IonToggle, IonButtons, IonMenuButton, IonRouterOutlet, IonTabBar, IonTabs, IonTabButton, IonRange } from "@ionic/angular/standalone";

@Component({
  selector: 'app-mobile',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [
    IonTabButton,
    IonTabs, IonTabBar,
    IonRouterOutlet, IonButtons,
    IonLabel,
    IonIcon,
    IonList,
    IonTitle,
    IonItem,
    IonContent,
    IonImg,
    IonSplitPane,
    IonApp,
    IonToolbar,
    IonMenu,
    IonHeader,
    IonListHeader,
    IonNote,
    IonMenuToggle,
    IonMenuButton,
    CommonModule,
  ],
  standalone: true,
})
export class AppComponent  implements OnInit {

  tabIndex: number = 0;

  constructor() { }

  ngOnInit() {}

  setTabIndex = (index: number) => {
    this.tabIndex = index;
  }

}
