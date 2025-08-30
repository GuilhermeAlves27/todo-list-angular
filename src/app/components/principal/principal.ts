import { Component, ViewChild, ElementRef, OnInit } from '@angular/core';
import { ActionBar } from '../action-bar/action-bar';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { TaskList } from '../task-list/task-list';
import { Task } from '../../../type';


@Component({
  selector: 'app-principal',
  imports: [
    MatCardModule,
    MatChipsModule,
    MatProgressBarModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatButtonModule,
    ActionBar,
    TaskList,
  ],
  templateUrl: './principal.html',
  styleUrl: './principal.css',
})
export class Principal implements OnInit {
  @ViewChild('campoTarefaRef') campoTarefaRef!: ElementRef<HTMLInputElement>;
  @ViewChild('componenteListaTarefas') componenteListaTarefas!: TaskList;
  listaTarefas: Task[] = [];
  private readonly CHAVE_LOCAL_STORAGE = 'minhasTarefas';

  ngOnInit() {
    this.carregarTarefasDoLocalStorage();
  }

  private carregarTarefasDoLocalStorage() {
    try {
      const tarefasSalvas = localStorage.getItem(this.CHAVE_LOCAL_STORAGE);
      if (tarefasSalvas) {
        this.listaTarefas = JSON.parse(tarefasSalvas);
      }
    } catch (erro) {
      console.error('Erro ao carregar tarefas do Local Storage:', erro);
      this.listaTarefas = [];
    }
  }

  private salvarTarefasNoLocalStorage() {
    try {
      localStorage.setItem(this.CHAVE_LOCAL_STORAGE, JSON.stringify(this.listaTarefas));
    } catch (erro) {
      console.error('Erro ao salvar tarefas no Local Storage:', erro);
    }
  }

  adicionarTarefa() {
    const valorInput = this.campoTarefaRef.nativeElement.value;

    if (!valorInput || valorInput.trim() === '') {
      alert('Por favor, digite uma tarefa antes de adicionar!');
      return;
    }

    const novaTarefa: Task = {
      id: this.gerarId().toString(),
      nome: valorInput.trim(),
      finish: false,
    };

    this.listaTarefas.push(novaTarefa);
    this.campoTarefaRef.nativeElement.value = '';

    this.salvarTarefasNoLocalStorage();
  }

  AlternarTarefa(tarefa: Task) {
    tarefa.finish = !tarefa.finish;
    this.salvarTarefasNoLocalStorage();
  }

  LimparLista() {
    this.listaTarefas = [];
    this.salvarTarefasNoLocalStorage();
  }

  LimparConcluidas() {
    this.listaTarefas = this.listaTarefas.filter((tarefa) => !tarefa.finish);
    this.salvarTarefasNoLocalStorage();
  }

  Salvar() {
    this.salvarTarefasNoLocalStorage();
    alert('Lista de tarefas salva com sucesso!');
  }

  private static ultimoId = 0;

  private gerarId(): number {
    return ++Principal.ultimoId;
  }
}
