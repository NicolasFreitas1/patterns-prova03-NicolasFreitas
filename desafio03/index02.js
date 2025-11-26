/**
 * SOLID - Princípio D (Dependency Inversion Principle)
 * 
 * Módulos de alto nível não devem depender de módulos de baixo nível.
 * Ambos devem depender de abstrações.
 * Abstrações não devem depender de detalhes. Detalhes devem depender de abstrações.
 * 
 * Este exemplo demonstra:
 * 1. Uma classe que VIOLA o princípio (depende diretamente de implementações concretas)
 * 2. Uma refatoração que SEGUE o princípio (depende de abstrações)
 */

console.log("=".repeat(60));
console.log("SOLID - Princípio D: Dependency Inversion Principle");
console.log("=".repeat(60));
console.log();

console.log("❌ EXEMPLO 1: Violando o Princípio D");
console.log("-".repeat(60));

class BancoMySQL {
  conectar() {
    console.log("[BancoMySQL] Conectando ao banco MySQL...");
    console.log("[BancoMySQL] Usando driver mysql2");
    console.log("[BancoMySQL] ✅ Conexão estabelecida com MySQL!");
    return { status: "conectado", tipo: "MySQL" };
  }

  inserir(tabela, dados) {
    console.log(`[BancoMySQL] Inserindo dados na tabela '${tabela}'...`);
    console.log(`[BancoMySQL] INSERT INTO ${tabela} (${Object.keys(dados).join(", ")}) VALUES (${Object.values(dados).map(v => `'${v}'`).join(", ")})`);
    console.log(`[BancoMySQL] ✅ Dados inseridos no MySQL!`);
    return { id: 1, ...dados };
  }

  buscar(tabela, id) {
    console.log(`[BancoMySQL] Buscando registro na tabela '${tabela}' com ID ${id}...`);
    console.log(`[BancoMySQL] SELECT * FROM ${tabela} WHERE id = ${id}`);
    console.log(`[BancoMySQL] ✅ Dados encontrados no MySQL!`);
    return { id, nome: "Exemplo", tabela };
  }

  desconectar() {
    console.log("[BancoMySQL] Desconectando do banco MySQL...");
    console.log("[BancoMySQL] ✅ Desconexão realizada!");
  }
}

class ServicoUsuarioViolacao {
  constructor() {
    this.banco = new BancoMySQL();
    console.log("[ServicoUsuarioViolacao] Criado com dependência direta de BancoMySQL");
  }

  criarUsuario(nome, email) {
    console.log("[ServicoUsuarioViolacao] Criando novo usuário...");
    console.log(`[ServicoUsuarioViolacao] Nome: ${nome}, Email: ${email}`);
    
    this.banco.conectar();
    console.log();
    
    const usuario = this.banco.inserir("usuarios", { nome, email });
    console.log();
    
    this.banco.desconectar();
    console.log();
    
    console.log(`[ServicoUsuarioViolacao] ✅ Usuário criado com sucesso! ID: ${usuario.id}`);
    return usuario;
  }

  buscarUsuario(id) {
    console.log(`[ServicoUsuarioViolacao] Buscando usuário com ID: ${id}`);
    
    this.banco.conectar();
    console.log();
    
    const usuario = this.banco.buscar("usuarios", id);
    console.log();
    
    this.banco.desconectar();
    console.log();
    
    console.log(`[ServicoUsuarioViolacao] ✅ Usuário encontrado: ${usuario.nome}`);
    return usuario;
  }
}

console.log("\n📝 Criando serviço que viola o princípio D:");
const servicoUsuario1 = new ServicoUsuarioViolacao();
console.log();

console.log("🔍 Testando serviço com dependência direta:");
servicoUsuario1.criarUsuario("João Silva", "joao@email.com");
console.log();

console.log("⚠️  PROBLEMA: O ServicoUsuario está ACOPLADO ao BancoMySQL!");
console.log("   - Se quisermos trocar para PostgreSQL, precisamos MODIFICAR o ServicoUsuario");
console.log("   - Se quisermos usar MongoDB, precisamos MODIFICAR o ServicoUsuario");
console.log("   - Classe de ALTO NÍVEL depende diretamente de classe de BAIXO NÍVEL");
console.log("   - Qualquer mudança no banco de dados afeta o serviço de usuários");
console.log();

console.log("=".repeat(60));
console.log("✅ EXEMPLO 2: Seguindo o Princípio D");
console.log("-".repeat(60));

console.log("\n📋 Passo 1: Definindo ABSTRAÇÃO (contrato)");
console.log("-".repeat(60));

class IRepositorioDados {
  inserir(tabela, dados) {
    throw new Error("Método inserir deve ser implementado");
  }

  buscar(tabela, id) {
    throw new Error("Método buscar deve ser implementado");
  }
}

console.log("[IRepositorioDados] Abstração definida - contrato para repositórios");
console.log("[IRepositorioDados] Métodos esperados: inserir(tabela, dados), buscar(tabela, id)");
console.log();

console.log("📋 Passo 2: Implementações CONCRETAS (baixo nível) seguindo a abstração");
console.log("-".repeat(60));

class RepositorioMySQL extends IRepositorioDados {
  constructor() {
    super();
    console.log("[RepositorioMySQL] Repositório MySQL criado");
  }

  conectar() {
    console.log("[RepositorioMySQL] Conectando ao banco MySQL...");
    console.log("[RepositorioMySQL] Usando driver mysql2");
    console.log("[RepositorioMySQL] ✅ Conexão estabelecida com MySQL!");
    return { status: "conectado", tipo: "MySQL" };
  }

  inserir(tabela, dados) {
    console.log(`[RepositorioMySQL] Inserindo dados na tabela '${tabela}'...`);
    this.conectar();
    console.log(`[RepositorioMySQL] INSERT INTO ${tabela} (${Object.keys(dados).join(", ")}) VALUES (${Object.values(dados).map(v => `'${v}'`).join(", ")})`);
    console.log(`[RepositorioMySQL] ✅ Dados inseridos no MySQL!`);
    return { id: 1, ...dados };
  }

  buscar(tabela, id) {
    console.log(`[RepositorioMySQL] Buscando registro na tabela '${tabela}' com ID ${id}...`);
    this.conectar();
    console.log(`[RepositorioMySQL] SELECT * FROM ${tabela} WHERE id = ${id}`);
    console.log(`[RepositorioMySQL] ✅ Dados encontrados no MySQL!`);
    return { id, nome: "Exemplo MySQL", tabela };
  }
}

class RepositorioPostgreSQL extends IRepositorioDados {
  constructor() {
    super();
    console.log("[RepositorioPostgreSQL] Repositório PostgreSQL criado");
  }

  conectar() {
    console.log("[RepositorioPostgreSQL] Conectando ao banco PostgreSQL...");
    console.log("[RepositorioPostgreSQL] Usando driver pg");
    console.log("[RepositorioPostgreSQL] ✅ Conexão estabelecida com PostgreSQL!");
    return { status: "conectado", tipo: "PostgreSQL" };
  }

  inserir(tabela, dados) {
    console.log(`[RepositorioPostgreSQL] Inserindo dados na tabela '${tabela}'...`);
    this.conectar();
    console.log(`[RepositorioPostgreSQL] INSERT INTO ${tabela} (${Object.keys(dados).join(", ")}) VALUES (${Object.values(dados).map(v => `'${v}'`).join(", ")})`);
    console.log(`[RepositorioPostgreSQL] ✅ Dados inseridos no PostgreSQL!`);
    return { id: 2, ...dados };
  }

  buscar(tabela, id) {
    console.log(`[RepositorioPostgreSQL] Buscando registro na tabela '${tabela}' com ID ${id}...`);
    this.conectar();
    console.log(`[RepositorioPostgreSQL] SELECT * FROM ${tabela} WHERE id = $1`);
    console.log(`[RepositorioPostgreSQL] ✅ Dados encontrados no PostgreSQL!`);
    return { id, nome: "Exemplo PostgreSQL", tabela };
  }
}

class RepositorioMongoDB extends IRepositorioDados {
  constructor() {
    super();
    console.log("[RepositorioMongoDB] Repositório MongoDB criado");
  }

  conectar() {
    console.log("[RepositorioMongoDB] Conectando ao banco MongoDB...");
    console.log("[RepositorioMongoDB] Usando driver mongodb");
    console.log("[RepositorioMongoDB] ✅ Conexão estabelecida com MongoDB!");
    return { status: "conectado", tipo: "MongoDB" };
  }

  inserir(tabela, dados) {
    console.log(`[RepositorioMongoDB] Inserindo dados na coleção '${tabela}'...`);
    this.conectar();
    console.log(`[RepositorioMongoDB] db.${tabela}.insertOne(${JSON.stringify(dados)})`);
    console.log(`[RepositorioMongoDB] ✅ Dados inseridos no MongoDB!`);
    return { id: 3, ...dados };
  }

  buscar(tabela, id) {
    console.log(`[RepositorioMongoDB] Buscando documento na coleção '${tabela}' com ID ${id}...`);
    this.conectar();
    console.log(`[RepositorioMongoDB] db.${tabela}.findOne({ _id: ObjectId("${id}") })`);
    console.log(`[RepositorioMongoDB] ✅ Dados encontrados no MongoDB!`);
    return { id, nome: "Exemplo MongoDB", tabela };
  }
}

console.log();

console.log("📋 Passo 3: Classe de ALTO NÍVEL que depende da ABSTRAÇÃO");
console.log("-".repeat(60));

class ServicoUsuario {
  constructor(repositorio) {
    if (!repositorio) {
      throw new Error("Repositório é obrigatório");
    }
    
    if (typeof repositorio.inserir !== "function" || typeof repositorio.buscar !== "function") {
      throw new Error("Repositório deve implementar os métodos inserir e buscar");
    }
    
    this.repositorio = repositorio;
    console.log(`[ServicoUsuario] Criado com repositório injetado: ${repositorio.constructor.name}`);
    console.log(`[ServicoUsuario] ✅ Dependendo da ABSTRAÇÃO, não de implementação concreta!`);
  }

  criarUsuario(nome, email) {
    console.log("[ServicoUsuario] Criando novo usuário...");
    console.log(`[ServicoUsuario] Nome: ${nome}, Email: ${email}`);
    
    const usuario = this.repositorio.inserir("usuarios", { nome, email });
    console.log();
    
    console.log(`[ServicoUsuario] ✅ Usuário criado com sucesso! ID: ${usuario.id}`);
    return usuario;
  }

  buscarUsuario(id) {
    console.log(`[ServicoUsuario] Buscando usuário com ID: ${id}`);
    
    const usuario = this.repositorio.buscar("usuarios", id);
    console.log();
    
    console.log(`[ServicoUsuario] ✅ Usuário encontrado: ${usuario.nome}`);
    return usuario;
  }
}

console.log();

console.log("=".repeat(60));
console.log("🧪 DEMONSTRAÇÃO: Mesmo serviço, diferentes implementações");
console.log("-".repeat(60));

console.log("\n📌 Teste 1: Serviço com Repositório MySQL");
console.log("-".repeat(60));
const repositorioMySQL = new RepositorioMySQL();
console.log();
const servicoUsuarioMySQL = new ServicoUsuario(repositorioMySQL);
console.log();
servicoUsuarioMySQL.criarUsuario("Maria Silva", "maria@email.com");
console.log();

console.log("📌 Teste 2: Serviço com Repositório PostgreSQL");
console.log("-".repeat(60));
const repositorioPostgreSQL = new RepositorioPostgreSQL();
console.log();
const servicoUsuarioPostgreSQL = new ServicoUsuario(repositorioPostgreSQL);
console.log();
servicoUsuarioPostgreSQL.criarUsuario("Pedro Santos", "pedro@email.com");
console.log();

console.log("📌 Teste 3: Serviço com Repositório MongoDB");
console.log("-".repeat(60));
const repositorioMongoDB = new RepositorioMongoDB();
console.log();
const servicoUsuarioMongoDB = new ServicoUsuario(repositorioMongoDB);
console.log();
servicoUsuarioMongoDB.criarUsuario("Ana Costa", "ana@email.com");
console.log();

console.log("=".repeat(60));
console.log("✨ BENEFÍCIOS do Princípio da Inversão de Dependência:");
console.log("-".repeat(60));
console.log("1. ✅ Desacoplamento: Classe de alto nível não depende de implementações específicas");
console.log("2. ✅ Flexibilidade: Fácil trocar implementações sem modificar código de alto nível");
console.log("3. ✅ Testabilidade: Pode injetar mocks/stubs para testar isoladamente");
console.log("4. ✅ Extensibilidade: Pode adicionar novas implementações sem modificar código existente");
console.log("5. ✅ Reutilização: Serviço de alto nível pode ser usado com qualquer implementação");
console.log("6. ✅ Manutenibilidade: Mudanças em implementações não afetam código de alto nível");
console.log();

console.log("📊 COMPARAÇÃO:");
console.log("   ❌ SEM DIP: ServicoUsuario → BancoMySQL (dependência direta)");
console.log("   ✅ COM DIP: ServicoUsuario → IRepositorioDados ← RepositorioMySQL/PostgreSQL/MongoDB");
console.log("   ^                  ^                        ^");
console.log("   |                  |                        |");
console.log("   Alto Nível    Abstração              Implementações");
console.log();

console.log("=".repeat(60));
console.log("✅ Exemplo do Princípio D concluído!");
console.log("=".repeat(60));
