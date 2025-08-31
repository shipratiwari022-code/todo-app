import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
  @Output() formClose = new EventEmitter<void>();
  @Output() taskAdded = new EventEmitter<any>();

  task ={
    title: '',
    description: ''
  };

  onSubmit(){
    this.taskAdded.emit(this.task);
    this.task = { title:'', description:''};
    this.formCancel();
  }

  formCancel(){
    this.formClose.emit();
  }
}
