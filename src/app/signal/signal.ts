import { Component, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.html',
  styleUrl: './signal.css',
})
export class SignalComponent {
  count = signal(0);
  student = signal({
    name: 'Akhil',
    surname: 'Alangeri',
    age: 24,
  });

  role: WritableSignal<String> = signal('Admin');

  constructor() {
    console.log("befeore", this.role())
    setTimeout(() => {
      this.role.set("Employee")
      this.count.set(this.count() + 1);
      console.log("After",this.role())
    }, 2000);
  }
}
