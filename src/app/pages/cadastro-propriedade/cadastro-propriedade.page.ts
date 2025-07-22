import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-cadastro-propriedade',
  standalone: true,
  imports: [IonicModule, FormsModule],
  templateUrl: './cadastro-propriedade.page.html',
})
export class CadastroPropriedadePage {
  nomePropriedade = '';
  municipio = '';
  regiao = '';
  erro = '';

  // constructor(private auth: AuthService, private router: Router) {}
  constructor() {}

  cadastrar() {
    if (!this.nomePropriedade || !this.municipio || !this.regiao ) {
      this.erro = 'Preencha todos os campos.';
      return;
    }

    const dados = {
      nomePropriedade: this.nomePropriedade,
      municipio: this.municipio,
      regiao: this.regiao,
    };

    console.log('Dados da propriedade:', dados);
    this.erro = '';
  }
}
