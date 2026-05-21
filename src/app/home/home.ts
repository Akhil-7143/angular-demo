import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  name: string = 'Akhil';
  age: number = 25;

  className = 'primary';

  showWelcomeMsg() {
    alert('Wel Come');
  }
  setname(text: string) {
    this.name=text
  }
}
