import { JsonPipe, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-users',
  imports: [FormsModule, NgIf],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {
  userObject = {
    id: 1,
    name: '',
    username: '',
    email: '',
    password: '',
    city: '',
    state: '',
  };
}
