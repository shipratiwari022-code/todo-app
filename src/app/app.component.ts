import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'todo-app';
  showform = false;

  onTaskAdded(task: any){
    console.log('Task received from child:', task);
    alert('Task Added: ' + task.title);
  }
}
