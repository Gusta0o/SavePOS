const supa_client = supabase.createClient(
    'https://exsrbhwcwqbffedtzsyg.supabase.co',
    'sb_publishable_CXVwY9rucYq2aHvnlPisRQ_GIM5q46H'
);

const LOJAS = [
    { id: 'l1', nome: 'Loja 1' },
    { id: 'l2', nome: 'Loja 2' },
    { id: 'l3', nome: 'Loja 3' },
    { id: 'l5', nome: 'Loja 5' },
    { id: 'l6', nome: 'Loja 6' },
    { id: 'l7', nome: 'Loja 7' },
    { id: 'l8', nome: 'Loja 8' },
];

const moeda = (n) =>
    Number(n).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const dataBR = (d) => (d ? d.split('-').reverse().join('/') : '-');

// Cria uma célula de texto
function celula(texto, classe) {
    const td = document.createElement('td');
    if (classe) td.className = classe;
    td.textContent = texto;
    return td;
}

// Cria um botão
function botao(texto, classe, onclick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn ' + classe;
    b.textContent = texto;
    b.onclick = onclick;
    return b;
}
