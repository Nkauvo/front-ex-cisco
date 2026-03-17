let contatos = [
    { name: "Maxwell Wright", phone: "(0191) 719 6495", email: "Suidae@nunc.co.uk" },
    { name: "Rene Valens", phone: "0800 1111", email: "nullam.enim@felis.com" },
    { name: "Clement Duval", phone: "011 32 322 233", email: "pellentesque@nec.net" }
];

contatos.push({ name: "Maisie Haley", phone: "0913 531 3030", email: "risus.Quisque@urna.ca" });

let ultimo = contatos.length - 1;

document.getElementById('output').innerHTML = `
    <div class="contatos-card">
        <strong>Primeiro Contato:</strong>
        ${contatos[0].name} / ${contatos[0].phone} / ${contatos[0].email}
    </div>
    <div class="contatos-card">
        <strong>Último Contato:</strong>
        ${contatos[ultimo].name} / ${contatos[ultimo].phone} / ${contatos[ultimo].email}
    </div>
`;