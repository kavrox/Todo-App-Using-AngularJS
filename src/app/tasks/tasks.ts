import { Component, input, effect } from '@angular/core';
import { TaskBlueprint } from '../task-blueprint';
import { of } from 'rxjs';

@Component({
  selector: 'app-tasks',
  imports: [],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  fromHomeTitle = input.required<string>();
  constructor() {
    effect(
      () => {
        this.addTask(this.fromHomeTitle());
      }
    );
  }
  TasksList: TaskBlueprint[] = [];

  addTask(text: string) {
    if (text) {
      let t = {
      title: text,
      completed: false
      }
      this.TasksList.push(t);
    }
  }

  deleteTask(item:TaskBlueprint) {
    let indexToRemove = this.TasksList.indexOf(item);
    if (indexToRemove > -1) {
      this.TasksList.splice(indexToRemove,1);
    }
  }

  toggleCompletion(item:TaskBlueprint) {
    if (item.completed){
      item.completed = false;
    } else {
      item.completed = true;
    }
  }
}
