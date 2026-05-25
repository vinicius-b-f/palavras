let estoque = ["Madeira", "mouse", "teclaco"];
let NovoEstoque = [...estoque];
let funcionario = {
    nome: 'cleison',
    cargo: 'atendente',
    salario: 1550.00,
};
let NovoFuncinario = {...funcionario};
NovoFuncinario.salario = 3000.00;  


NovoEstoque[3] = 'notebook';

console.log("NovoEstoque", NovoEstoque);
console.log("estoque original:", estoque ,"Não ocorreu mudança");
console.log("Novo funcionario", NovoFuncinario);
console.log("funcionrio antigo", funcionario);
