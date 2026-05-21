import { Component } from '@angular/core';
import { NgClass, NgIf, NgForOf, NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-about',
  imports: [NgClass, FormsModule, NgIf, NgForOf, NgStyle],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  isActive: boolean = false;
  myClassName: string = 'bg-success';
  price: number = 500;
  bgColor = {
    color: 'black',
    'font-size': '28px',
    'font-weight': 800,
  };
  studentsList: any[] = [
    { id: 1, name: 'Akhil' },
    { id: 2, name: 'Chinni' },
    { id: 3, name: 'Rishit' },
  ];
  trackbyStudent(index: number, student: any) {
    return student.id;
  }

  toggle() {
    this.isActive = !this.isActive;
  }
}
