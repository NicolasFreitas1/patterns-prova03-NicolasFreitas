console.log("=".repeat(60));
console.log("SOLID - Princípio S: Single Responsibility Principle");
console.log("=".repeat(60));
console.log();

console.log("❌ EXEMPLO 1: Violando o Princípio S");
console.log("-".repeat(60));

class UsuarioViolacao {
  constructor(nome, email) {
    this.nome = nome;
    this.email = email;
    console.log(`[UsuarioViolacao] Criado: ${nome} (${email})`);
  }

  atualizarNome(novoNome) {
    console.log(`[UsuarioViolacao] Atualizando nome: ${this.nome} -> ${novoNome}`);
    this.nome = novoNome;
  }

  validarEmail() {
    console.log(`[UsuarioViolacao] Validando email: ${this.email}`);
    const emailValido = this.email.includes("@") && this.email.includes(".");
    console.log(`[UsuarioViolacao] Email válido? ${emailValido}`);
    return emailValido;
  }

  enviarEmail(assunto, mensagem) {
    console.log(`[UsuarioViolacao] Enviando email para: ${this.email}`);
    console.log(`[UsuarioViolacao] Assunto: ${assunto}`);
    console.log(`[UsuarioViolacao] Mensagem: ${mensagem}`);
    console.log(`[UsuarioViolacao] ✅ Email enviado com sucesso!`);
  }

  salvarNoBanco() {
    console.log(`[UsuarioViolacao] Salvando usuário no banco de dados...`);
    console.log(`[UsuarioViolacao] INSERT INTO usuarios (nome, email) VALUES ('${this.nome}', '${this.email}')`);
    console.log(`[UsuarioViolacao] ✅ Usuário salvo no banco!`);
  }
}

console.log("\n📝 Criando usuário com classe que viola o princípio:");
const usuario1 = new UsuarioViolacao("João Silva", "joao@email.com");
console.log();

console.log("🔍 Testando múltiplas responsabilidades na mesma classe:");
usuario1.validarEmail();
console.log();
usuario1.enviarEmail("Bem-vindo", "Olá, seja bem-vindo!");
console.log();
usuario1.salvarNoBanco();
console.log();

console.log("⚠️  PROBLEMA: Esta classe tem MÚLTIPLAS responsabilidades!");
console.log("   - Gerenciar dados do usuário");
console.log("   - Validar email");
console.log("   - Enviar emails");
console.log("   - Persistir no banco de dados");
console.log("   Se qualquer uma dessas responsabilidades mudar, a classe precisa ser modificada!");
console.log();

console.log("=".repeat(60));
console.log("✅ EXEMPLO 2: Seguindo o Princípio S");
console.log("-".repeat(60));

class Usuario {
  constructor(nome, email) {
    this.nome = nome;
    this.email = email;
    console.log(`[Usuario] Criado: ${nome} (${email})`);
  }

  atualizarNome(novoNome) {
    console.log(`[Usuario] Atualizando nome: ${this.nome} -> ${novoNome}`);
    this.nome = novoNome;
  }

  atualizarEmail(novoEmail) {
    console.log(`[Usuario] Atualizando email: ${this.email} -> ${novoEmail}`);
    this.email = novoEmail;
  }

  obterDados() {
    console.log(`[Usuario] Dados: ${this.nome} - ${this.email}`);
    return { nome: this.nome, email: this.email };
  }
}

class ValidadorEmail {
  validar(email) {
    console.log(`[ValidadorEmail] Validando email: ${email}`);
    const emailValido = email.includes("@") && email.includes(".") && email.length > 5;
    console.log(`[ValidadorEmail] Email válido? ${emailValido}`);
    return emailValido;
  }

  validarFormato(email) {
    console.log(`[ValidadorEmail] Validando formato do email: ${email}`);
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const formatoValido = regex.test(email);
    console.log(`[ValidadorEmail] Formato válido? ${formatoValido}`);
    return formatoValido;
  }
}

class ServicoEmail {
  enviar(destinatario, assunto, mensagem) {
    console.log(`[ServicoEmail] Preparando envio de email...`);
    console.log(`[ServicoEmail] Destinatário: ${destinatario}`);
    console.log(`[ServicoEmail] Assunto: ${assunto}`);
    console.log(`[ServicoEmail] Mensagem: ${mensagem}`);
    console.log(`[ServicoEmail] ✅ Email enviado com sucesso!`);
    return true;
  }

  enviarBemVindo(destinatario, nome) {
    console.log(`[ServicoEmail] Enviando email de boas-vindas...`);
    return this.enviar(
      destinatario,
      "Bem-vindo!",
      `Olá ${nome}, seja bem-vindo ao nosso sistema!`
    );
  }
}

class RepositorioUsuario {
  salvar(usuario) {
    console.log(`[RepositorioUsuario] Salvando usuário no banco de dados...`);
    const dados = usuario.obterDados();
    console.log(`[RepositorioUsuario] INSERT INTO usuarios (nome, email) VALUES ('${dados.nome}', '${dados.email}')`);
    console.log(`[RepositorioUsuario] ✅ Usuário salvo no banco!`);
    return { id: 1, ...dados };
  }

  buscarPorId(id) {
    console.log(`[RepositorioUsuario] Buscando usuário com ID: ${id}`);
    console.log(`[RepositorioUsuario] SELECT * FROM usuarios WHERE id = ${id}`);
    return { id, nome: "Usuário Exemplo", email: "exemplo@email.com" };
  }
}

console.log("\n📝 Criando usuário seguindo o princípio:");
const usuario2 = new Usuario("Maria Santos", "maria@email.com");
console.log();

console.log("🔍 Usando classes especializadas para cada responsabilidade:");
console.log();

const validador = new ValidadorEmail();
const emailValido = validador.validar(usuario2.email);
validador.validarFormato(usuario2.email);
console.log();

const servicoEmail = new ServicoEmail();
if (emailValido) {
  servicoEmail.enviarBemVindo(usuario2.email, usuario2.nome);
}
console.log();

const repositorio = new RepositorioUsuario();
repositorio.salvar(usuario2);
console.log();

console.log("=".repeat(60));
console.log("✨ BENEFÍCIOS do Princípio da Responsabilidade Única:");
console.log("-".repeat(60));
console.log("1. ✅ Código mais fácil de entender");
console.log("2. ✅ Código mais fácil de manter");
console.log("3. ✅ Código mais fácil de testar");
console.log("4. ✅ Mudanças isoladas (mudar validação não afeta envio de email)");
console.log("5. ✅ Reutilização de código (ValidadorEmail pode ser usado em outros lugares)");
console.log("6. ✅ Menor acoplamento entre componentes");
console.log();

console.log("=".repeat(60));
console.log("✅ Exemplo do Princípio S concluído!");
console.log("=".repeat(60));
