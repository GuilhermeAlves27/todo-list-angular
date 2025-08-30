import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { Task } from '../../../type';


@Component({
  selector: 'app-task-list',
  imports: [MatChipsModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  @Input() listaTarefas: Task[] = [];
  @Output() tarefaAlternada = new EventEmitter<Task>();

  alternarConclusaoTarefa(tarefa: Task) {
    console.log(`Alternando conclusão da tarefa: "${tarefa.nome}"`);
    this.tarefaAlternada.emit(tarefa);
  }
}
