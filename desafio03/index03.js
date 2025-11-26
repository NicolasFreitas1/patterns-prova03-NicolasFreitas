/**
 * GRASP - Information Expert (Especialista em Informação)
 * 
 * Atribua a responsabilidade à classe que possui a informação necessária
 * para cumprir essa responsabilidade.
 * 
 * Este exemplo demonstra:
 * 1. Uma classe que VIOLA o princípio (responsabilidade fora da classe que tem os dados)
 * 2. Uma refatoração que SEGUE o princípio (responsabilidade na classe que tem os dados)
 */

console.log("=".repeat(60));
console.log("GRASP - Information Expert (Especialista em Informação)");
console.log("=".repeat(60));
console.log();

console.log("❌ EXEMPLO 1: Violando o Information Expert");
console.log("-".repeat(60));

class PedidoViolacao {
  constructor(id, cliente, itens) {
    this.id = id;
    this.cliente = cliente;
    this.itens = itens;
    console.log(`[PedidoViolacao] Pedido ${id} criado para ${cliente}`);
  }

  obterItens() {
    return this.itens;
  }
}

class CalculadoraPedido {
  calcularTotal(pedido) {
    console.log(`[CalculadoraPedido] Calculando total do pedido ${pedido.id}...`);
    console.log(`[CalculadoraPedido] Acessando itens do pedido externamente...`);
    const itens = pedido.obterItens();
    console.log(`[CalculadoraPedido] Itens recebidos: ${itens.length}`);
    
    let total = 0;
    itens.forEach((item, index) => {
      console.log(`[CalculadoraPedido] Processando item ${index + 1}: ${item.nome} - R$ ${item.preco} x ${item.quantidade}`);
      total += item.preco * item.quantidade;
    });
    
    console.log(`[CalculadoraPedido] Total calculado: R$ ${total.toFixed(2)}`);
    return total;
  }

  calcularDesconto(pedido, percentual) {
    console.log(`[CalculadoraPedido] Calculando desconto de ${percentual}%...`);
    const total = this.calcularTotal(pedido);
    console.log(`[CalculadoraPedido] Total antes do desconto: R$ ${total.toFixed(2)}`);
    const desconto = total * (percentual / 100);
    console.log(`[CalculadoraPedido] Valor do desconto: R$ ${desconto.toFixed(2)}`);
    const totalComDesconto = total - desconto;
    console.log(`[CalculadoraPedido] Total com desconto: R$ ${totalComDesconto.toFixed(2)}`);
    return totalComDesconto;
  }

  calcularFrete(pedido, distancia) {
    console.log(`[CalculadoraPedido] Calculando frete para distância de ${distancia}km...`);
    const total = this.calcularTotal(pedido);
    console.log(`[CalculadoraPedido] Total do pedido: R$ ${total.toFixed(2)}`);
    const frete = distancia * 2.5;
    console.log(`[CalculadoraPedido] Frete calculado: R$ ${frete.toFixed(2)}`);
    const totalComFrete = total + frete;
    console.log(`[CalculadoraPedido] Total com frete: R$ ${totalComFrete.toFixed(2)}`);
    return totalComFrete;
  }
}

console.log("\n📝 Criando pedido e calculadora separadas:");
const pedido1 = new PedidoViolacao(1, "João Silva", [
  { nome: "Notebook", preco: 2500.00, quantidade: 1 },
  { nome: "Mouse", preco: 50.00, quantidade: 2 }
]);
console.log();

const calculadora = new CalculadoraPedido();
console.log("🔍 Testando cálculos com classe externa:");
calculadora.calcularTotal(pedido1);
console.log();
calculadora.calcularDesconto(pedido1, 10);
console.log();
calculadora.calcularFrete(pedido1, 15);
console.log();

console.log("⚠️  PROBLEMA: A CalculadoraPedido precisa ACESSAR dados do Pedido!");
console.log("   - CalculadoraPedido não tem acesso direto aos itens");
console.log("   - Precisa pedir os itens ao Pedido toda vez");
console.log("   - A informação está no Pedido, mas a responsabilidade está na Calculadora");
console.log("   - Violação do Information Expert: quem tem a informação não tem a responsabilidade");
console.log();

console.log("=".repeat(60));
console.log("✅ EXEMPLO 2: Seguindo o Information Expert");
console.log("-".repeat(60));

class ItemPedido {
  constructor(nome, preco, quantidade) {
    this.nome = nome;
    this.preco = preco;
    this.quantidade = quantidade;
    console.log(`[ItemPedido] Item criado: ${nome} - R$ ${preco} x ${quantidade}`);
  }

  calcularSubtotal() {
    const subtotal = this.preco * this.quantidade;
    console.log(`[ItemPedido] Calculando subtotal de ${this.nome}: R$ ${this.preco} x ${this.quantidade} = R$ ${subtotal.toFixed(2)}`);
    return subtotal;
  }

  obterDados() {
    return { nome: this.nome, preco: this.preco, quantidade: this.quantidade };
  }
}

class Pedido {
  constructor(id, cliente, itens) {
    this.id = id;
    this.cliente = cliente;
    this.itens = itens;
    console.log(`[Pedido] Pedido ${id} criado para ${cliente}`);
    console.log(`[Pedido] Total de itens: ${itens.length}`);
  }

  calcularTotal() {
    console.log(`[Pedido] Calculando total do pedido ${this.id}...`);
    console.log(`[Pedido] Processando ${this.itens.length} itens...`);
    
    let total = 0;
    this.itens.forEach((item, index) => {
      console.log(`[Pedido] Item ${index + 1}: ${item.nome}`);
      const subtotal = item.calcularSubtotal();
      total += subtotal;
      console.log(`[Pedido] Subtotal acumulado: R$ ${total.toFixed(2)}`);
    });
    
    console.log(`[Pedido] ✅ Total do pedido: R$ ${total.toFixed(2)}`);
    return total;
  }

  calcularDesconto(percentual) {
    console.log(`[Pedido] Aplicando desconto de ${percentual}% no pedido ${this.id}...`);
    const total = this.calcularTotal();
    console.log(`[Pedido] Total antes do desconto: R$ ${total.toFixed(2)}`);
    const desconto = total * (percentual / 100);
    console.log(`[Pedido] Valor do desconto: R$ ${desconto.toFixed(2)}`);
    const totalComDesconto = total - desconto;
    console.log(`[Pedido] ✅ Total com desconto: R$ ${totalComDesconto.toFixed(2)}`);
    return totalComDesconto;
  }

  calcularFrete(distancia) {
    console.log(`[Pedido] Calculando frete para pedido ${this.id}...`);
    const total = this.calcularTotal();
    console.log(`[Pedido] Total do pedido: R$ ${total.toFixed(2)}`);
    console.log(`[Pedido] Distância: ${distancia}km`);
    const frete = distancia * 2.5;
    console.log(`[Pedido] Frete calculado: R$ ${frete.toFixed(2)}`);
    const totalComFrete = total + frete;
    console.log(`[Pedido] ✅ Total com frete: R$ ${totalComFrete.toFixed(2)}`);
    return totalComFrete;
  }

  obterResumo() {
    console.log(`[Pedido] Gerando resumo do pedido ${this.id}...`);
    const total = this.calcularTotal();
    console.log(`[Pedido] Cliente: ${this.cliente}`);
    console.log(`[Pedido] Quantidade de itens: ${this.itens.length}`);
    console.log(`[Pedido] Total: R$ ${total.toFixed(2)}`);
    return {
      id: this.id,
      cliente: this.cliente,
      quantidadeItens: this.itens.length,
      total: total
    };
  }
}

console.log("\n📝 Criando pedido seguindo Information Expert:");
const item1 = new ItemPedido("Notebook", 2500.00, 1);
const item2 = new ItemPedido("Mouse", 50.00, 2);
const item3 = new ItemPedido("Teclado", 120.00, 1);
console.log();

const pedido2 = new Pedido(2, "Maria Santos", [item1, item2, item3]);
console.log();

console.log("🔍 Testando cálculos - responsabilidade está na classe que tem a informação:");
pedido2.calcularTotal();
console.log();
pedido2.calcularDesconto(15);
console.log();
pedido2.calcularFrete(20);
console.log();
pedido2.obterResumo();
console.log();

console.log("=".repeat(60));
console.log("✨ BENEFÍCIOS do Information Expert:");
console.log("-".repeat(60));
console.log("1. ✅ Encapsulamento: Dados e operações relacionadas ficam juntos");
console.log("2. ✅ Menor acoplamento: Não precisa expor dados para classes externas");
console.log("3. ✅ Maior coesão: Responsabilidades ficam onde fazem mais sentido");
console.log("4. ✅ Reutilização: Métodos podem ser reutilizados sem depender de classes externas");
console.log("5. ✅ Manutenibilidade: Mudanças nos dados afetam apenas a classe que os possui");
console.log("6. ✅ Clareza: Fica claro qual classe é responsável por cada operação");
console.log();

console.log("📊 COMPARAÇÃO:");
console.log("   ❌ SEM Information Expert: CalculadoraPedido precisa acessar dados do Pedido");
console.log("   ✅ COM Information Expert: Pedido calcula seu próprio total (tem os dados)");
console.log("   ❌ SEM Information Expert: ItemPedido não calcula seu subtotal");
console.log("   ✅ COM Information Expert: ItemPedido calcula seu próprio subtotal (tem os dados)");
console.log();

console.log("=".repeat(60));
console.log("✅ Exemplo do Information Expert concluído!");
console.log("=".repeat(60));
