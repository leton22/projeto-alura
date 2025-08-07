// Elementos DOM
const numeroSenha = document.querySelector('.parametro-senha__texto');
const campoSenha = document.querySelector('#campo-senha');
const botoes = document.querySelectorAll('.parametro-senha__botao');

// Configurações
const config = {
  tamanhoMinimo: 1,
  tamanhoMaximo: 20,
  tamanhoPadrao: 5,
  caracteres: {
    maiusculas: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    minusculas: 'abcdefghijklmnopqrstuvwxyz',
    numeros: '0123456789',
    simbolos: '!@#$%^&*()_+-=[]{}|;:,.<>?'
  }
};

// Estado da aplicação
let estado = {
  tamanhoSenha: config.tamanhoPadrao,
  usarMaiusculas: true,
  usarMinusculas: false,
  usarNumeros: false,
  usarSimbolos: false
};

// Inicialização
function init() {
  numeroSenha.textContent = estado.tamanhoSenha;
  botoes[0].addEventListener('click', diminuiTamanho);
  botoes[1].addEventListener('click', aumentaTamanho);
  
  // Configura eventos para checkboxes (adicionar no HTML)
  document.querySelectorAll('.checkbox-parametro').forEach(checkbox => {
    checkbox.addEventListener('change', atualizaConfiguracao);
  });
  
  geraSenha();
}

// Atualiza configurações
function atualizaConfiguracao(e) {
  const { name, checked } = e.target;
  estado[name] = checked;
  geraSenha();
}

// Controles de tamanho
function diminuiTamanho() {
  if (estado.tamanhoSenha > config.tamanhoMinimo) {
    estado.tamanhoSenha--;
    numeroSenha.textContent = estado.tamanhoSenha;
    geraSenha();
  }
}

function aumentaTamanho() {
  if (estado.tamanhoSenha < config.tamanhoMaximo) {
    estado.tamanhoSenha++;
    numeroSenha.textContent = estado.tamanhoSenha;
    geraSenha();
  }
}

// Geração de senha
function geraSenha() {
  let caracteresPermitidos = '';
  
  if (estado.usarMaiusculas) caracteresPermitidos += config.caracteres.maiusculas;
  if (estado.usarMinusculas) caracteresPermitidos += config.caracteres.minusculas;
  if (estado.usarNumeros) caracteresPermitidos += config.caracteres.numeros;
  if (estado.usarSimbolos) caracteresPermitidos += config.caracteres.simbolos;
  
  // Fallback se nenhum conjunto estiver selecionado
  if (!caracteresPermitidos) {
    caracteresPermitidos = config.caracteres.maiusculas;
  }
  
  let senha = '';
  const arrayCaracteres = new Uint32Array(estado.tamanhoSenha);
  window.crypto.getRandomValues(arrayCaracteres);
  
  for (let i = 0; i < estado.tamanhoSenha; i++) {
    const indice = arrayCaracteres[i] % caracteresPermitidos.length;
    senha += caracteresPermitidos[indice];
  }
  
  campoSenha.value = senha;
  atualizaForcaSenha(senha);
}

// Avaliação da força da senha
function atualizaForcaSenha(senha) {
  const forca = calcularForcaSenha(senha);
  const barraForca = document.querySelector('.forca');
  
  // Reset classes
  barraForca.className = 'forca';
  
  // Adiciona classe baseada na força
  if (forca === 'fraca') {
    barraForca.classList.add('fraca');
  } else if (forca === 'media') {
    barraForca.classList.add('media');
  } else {
    barraForca.classList.add('forte');
  }
}

function calcularForcaSenha(senha) {
  // Lógica simples de cálculo de força
  // Implementação mais robusta pode usar zxcvbn ou similar
  const temMaiuscula = /[A-Z]/.test(senha);
  const temMinuscula = /[a-z]/.test(senha);
  const temNumero = /[0-9]/.test(senha);
  const temSimbolo = /[^A-Za-z0-9]/.test(senha);
  
  let complexidade = 0;
  if (temMaiuscula) complexidade++;
  if (temMinuscula) complexidade++;
  if (temNumero) complexidade++;
  if (temSimbolo) complexidade++;
  
  if (senha.length < 6 || complexidade < 2) return 'fraca';
  if (senha.length < 10 || complexidade < 3) return 'media';
  return 'forte';
}

// Copiar para área de transferência
function copiarSenha() {
  campoSenha.select();
  document.execCommand('copy');
  
  // Feedback visual
  const feedback = document.createElement('div');
  feedback.textContent = 'Senha copiada!';
  feedback.className = 'feedback-copiado';
  document.body.appendChild(feedback);
  
  setTimeout(() => {
    feedback.remove();
  }, 2000);
}

// Inicia a aplicação
document.addEventListener('DOMContentLoaded', init);