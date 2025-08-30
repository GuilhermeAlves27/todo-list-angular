import { Component, Output, EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-action-bar',
  imports: [MatButtonModule, MatDividerModule],
  templateUrl: './action-bar.html',
  styleUrl: './action-bar.css',
})
export class ActionBar {
  @Output() acaoLimparLista = new EventEmitter<void>();
  @Output() acaoLimparConcluidas = new EventEmitter<void>();
  @Output() acaoSalvar = new EventEmitter<void>();

  dispararLimpezaLista() {
    console.log('Ação de limpar lista disparada');
    this.acaoLimparLista.emit();
  }

  dispararLimpezaConcluidas() {
    console.log('Ação de limpar concluídas disparada');
    this.acaoLimparConcluidas.emit();
  }

  dispararSalvar() {
    console.log('Ação de salvar disparada');
    this.acaoSalvar.emit();
  }
}
