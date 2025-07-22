import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-cadastro-parametros',
  standalone: true,
  imports: [IonicModule, FormsModule], // Importante: ngModel exige FormsModule
  templateUrl: './cadastro-parametros.page.html',
})
export class CadastroParametrosPage {
  laticinio = '';
  mesReferencia: number | null = null;
  producaoLitros: number | null = null;
  precoLitro: number | null = null;
  ccs: number | null = null;
  cbt: number | null = null;
  gordura: number | null = null;
  proteina: number | null = null;

  erro = '';

  constructor() {}

  cadastrar() {
    // Aqui você pode enviar os dados para o backend
    if (!this.laticinio || !this.mesReferencia) {
      this.erro = 'Preencha os campos obrigatórios.';
      return;
    }

    const dados = {
      laticinio: this.laticinio,
      mesReferencia: this.mesReferencia,
      producaoLitros: this.producaoLitros,
      precoLitro: this.precoLitro,
      ccs: this.ccs,
      cbt: this.cbt,
      gordura: this.gordura,
      proteina: this.proteina,
    };

    console.log('Dados enviados:', dados);
    this.erro = ''; // limpar erro ao sucesso
  }
}
