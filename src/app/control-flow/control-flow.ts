import { Component, signal, Signal, WritableSignal } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-control-flow',
  imports: [FormsModule],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css',
})
export class ControlFlow {
  iscodeAvailable: boolean = false;

  isTogglevisi: WritableSignal<boolean> = signal(false);

  studentMarks:number=0

  itemsList:any[]=["Apple","Banana",5,"Dog"]

  togglebtn() {
    this.isTogglevisi.set(!this.isTogglevisi());
  }
}
