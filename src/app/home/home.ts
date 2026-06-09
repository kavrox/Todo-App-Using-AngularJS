import { Component } from '@angular/core';
import { Tasks } from '../tasks/tasks';

@Component({
  selector: 'app-home',
  imports: [Tasks],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  taskTitle = "";
  takeInput(input: HTMLInputElement) {
    this.taskTitle = input.value;
    input.value = "";
  }
}
