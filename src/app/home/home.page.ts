import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonList, IonLabel, IonFab, IonFabButton, IonIcon, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonTextarea } from '@ionic/angular/standalone';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
  ],
  standalone: true
})

export class HomePage {
  constructor(
  ) {}

  private http = inject(HttpClient);

  useFrontEndUrl = environment.useFrontEndUrl

  book: any;

  get qrCode (): string {
    if (this.book !== undefined) {
      return "'" + this.book.title + "' de " + this.book.authors[0] +
                   "\nEditeur : " + this.book.publisher +
                   "\nGenre : " + this.book.subjects[0] +
                   "\nDate de parution : " + this.book.date_published;
    } else {
      return 'Pas de livre scanné.';
    }
  };

  ngOnInit() {
    this.getBook("9782226471413");
  }

  getBook (isbn: string) : void {

    const headers = new HttpHeaders()
      .set('Content-Type', 'application/json')
      .set('Authorization', '62664_4634df0247aad877162f10c0a8c338d9');

    this.http.get(
      `https://api2.isbndb.com/book/${isbn}`,
      {
        headers
      }
    ).subscribe({
      next: (res: any) => {
        this.book = res.book;
      },
        error: (error: { error: { message: any; }; }) => {
      }
    })
  }

}
