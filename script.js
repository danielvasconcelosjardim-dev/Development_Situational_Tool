// Dados para preencher o modal
const cardData = {
    programming: {
        title: "Fundamentos de Programação",
        content: `
            <div class="detail-section">
                <h4><span class="card-icon">🧠</span> Lógica de Programação</h4>
                <div class="detail-content">
                    <ul>
                        <li><strong>Variáveis:</strong> Espaços de memória para armazenar dados. Permitem dar nomes a valores (ex: let nome = "João";).</li>
                        <li><strong>Condicionais (if/else):</strong> Estruturas de controle que executam um bloco de código apenas se uma condição for verdadeira.</li>
                        <li><strong>Laços de repetição (for/while):</strong> Usados para repetir a execução de um bloco de código até que uma condição seja satisfeita.</li>
                        <li><strong>Funções:</strong> Blocos de código reutilizáveis que realizam uma tarefa específica. São essenciais para organizar o código.</li>
                        <li><strong>Arrays:</strong> Estruturas de dados que armazenam uma coleção de itens em uma única variável. São úteis para listas de informações.</li>
                    </ul>
                </div>
            </div>
            <div class="detail-section">
                <h4><span class="card-icon">📦</span> Programação Orientada a Objetos (POO)</h4>
                <div class="detail-content">
                    <ul>
                        <li><strong>Conceito:</strong> Paradigma que organiza o código em objetos, que são instâncias de classes. Ajuda a criar sistemas modulares e reutilizáveis.</li>
                        <li><strong>Pilares:</strong>
                            <ul>
                                <li><strong>Herança:</strong> Uma classe pode herdar propriedades e métodos de outra.</li>
                                <li><strong>Encapsulamento:</strong> Oculta os detalhes internos de um objeto, controlando o acesso aos seus dados.</li>
                                <li><strong>Polimorfismo:</strong> Capacidade de um objeto assumir várias formas. Ex: uma função desenhar() pode se comportar de forma diferente para um Círculo ou um Quadrado.</li>
                                <li><strong>Abstração:</strong> Expor apenas a informação relevante, escondendo a complexidade.</li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
        `
    },
    languages: {
        title: "Tecnologias",
        content: `
            <div class="detail-section">
                <h4><span class="card-icon">🌱</span> Git e Versionamento</h4>
                <div class="detail-content">
                    <ul>
                        <li><strong>Git:</strong> Sistema de controle de versão distribuído que rastreia mudanças no código.</li>
                        <li><strong>Branch:</strong> Ramificação do código principal para desenvolvimento de novas funcionalidades.</li>
                        <li><strong>Commit:</strong> Registro de uma alteração no repositório.</li>
                        <li><strong>Push/Pull:</strong> Enviar e receber alterações de um repositório remoto.</li>
                    </ul>
                </div>
            </div>
            <div class="detail-section">
                <h4><span class="card-icon">🛠️</span> Ambientes de Desenvolvimento (IDEs)</h4>
                <div class="detail-content">
                    <ul>
                        <li><strong>VS Code:</strong> Editor de código leve e poderoso com vasta gama de extensões.</li>
                        <li><strong>Debug:</strong> Processo de identificar e corrigir erros no código.</li>
                        <li><strong>Extensões:</strong> Ferramentas que adicionam funcionalidades à IDE.</li>
                    </ul>
                </div>
            </div>
        `
    },
    database: {
        title: "Banco de Dados",
        content: `
            <div class="detail-section">
                <h4><span class="card-icon">🔍</span> SQL Básico</h4>
                <div class="detail-content">
                    <ul>
                        <li><strong>SELECT:</strong> Comando para consultar dados.</li>
                        <li><strong>INSERT:</strong> Comando para inserir novos dados.</li>
                        <li><strong>UPDATE:</strong> Comando para modificar dados existentes.</li>
                        <li><strong>DELETE:</strong> Comando para remover dados.</li>
                    </ul>
                </div>
            </div>
            <div class="detail-section">
                <h4><span class="card-icon">🔗</span> Banco de Dados e Conceitos</h4>
                <div class="detail-content">
                    <ul>
                        <li><strong>SQL:</strong> Linguagem para gerenciar dados em bancos relacionais (ex: MySQL, PostgreSQL).</li>
                        <li><strong>NoSQL:</strong> Bancos de dados não relacionais, ideais para grandes volumes de dados não estruturados (ex: MongoDB, Redis).</li>
                        <li><strong>Chave Primária (PK):</strong> Identificador único para cada registro em uma tabela.</li>
                        <li><strong>Chave Estrangeira (FK):</strong> Campo que liga uma tabela a outra, referenciando uma PK.</li>
                        <li><strong>Modelagem:</strong> Processo de planejar a estrutura do banco de dados para representar as informações de um sistema.</li>
                    </ul>
                </div>
            </div>
        `
    },
    web: {
        title: "Desenvolvimento Web",
        content: `
            <div class="detail-section">
                <h4><span class="card-icon">🎨</span> Frontend (HTML, CSS, JavaScript)</h4>
                <div class="detail-content">
                    <ul>
                        <li><strong>HTML Semântico:</strong> Uso de tags com significado (ex: header, nav, footer).</li>
                        <li><strong>Flexbox/Grid:</strong> Módulos do CSS para criar layouts responsivos.</li>
                        <li><strong>DOM (Document Object Model):</strong> Representação da estrutura do HTML, acessível pelo JavaScript.</li>
                    </ul>
                </div>
            </div>
            <div class="detail-section">
                <h4><span class="card-icon">📡</span> APIs e Requisições HTTP</h4>
                <div class="detail-content">
                    <ul>
                        <li><strong>API REST:</strong> Padrão de arquitetura para comunicação entre sistemas.</li>
                        <li><strong>Métodos (GET, POST, etc.):</strong> Ações a serem realizadas na API.</li>
                        <li><strong>Status Codes:</strong> Códigos numéricos que indicam o resultado de uma requisição (ex: 200 OK, 404 Not Found).</li>
                    </ul>
                </div>
            </div>
        `
    },
    methods: {
        title: "Metodologias",
        content: `
            <div class="detail-section">
                <h4><span class="card-icon">🚀</span> Metodologias Ágeis</h4>
                <div class="detail-content">
                    <ul>
                        <li><strong>Scrum:</strong> Framework ágil que usa ciclos curtos (Sprints).</li>
                        <li><strong>Daily Meeting:</strong> Reunião diária e rápida para sincronização da equipe.</li>
                        <li><strong>Planning:</strong> Reunião de planejamento do que será feito no próximo Sprint.</li>
                        <li><strong>Retrospectiva:</strong> Reunião para refletir sobre o que funcionou e o que pode melhorar.</li>
                    </ul>
                </div>
            </div>
            <div class="detail-section">
                <h4><span class="card-icon">🧪</span> Testes e Qualidade de Código</h4>
                <div class="detail-content">
                    <ul>
                        <li><strong>Testes Unitários:</strong> Avaliam se uma pequena parte do código funciona isoladamente.</li>
                        <li><strong>Testes de Integração:</strong> Verificam se diferentes partes do sistema funcionam juntas.</li>
                        <li><strong>Clean Code:</strong> Código limpo, legível, fácil de entender e manter.</li>
                    </ul>
                </div>
            </div>
        `
    },
    practical: {
        title: "Situações Práticas",
        content: `
            <div class="detail-section">
                <h4><span class="card-icon">🐛</span> Debugging</h4>
                <div class="detail-content">
                    <ul>
                        <li><strong>Console.log:</strong> Imprime mensagens no console para rastrear o fluxo do código.</li>
                        <li><strong>Breakpoints:</strong> Pontos de parada no código para inspecionar variáveis em tempo de execução.</li>
                        <li><strong>Análise de erro:</strong> Ler e interpretar as mensagens de erro para encontrar a causa.</li>
                    </ul>
                </div>
            </div>
            <div class="detail-section">
                <h4><span class="card-icon">🤝</span> Trabalho em Equipe</h4>
                <div class="detail-content">
                    <ul>
                        <li><strong>Code Review:</strong> Processo em que membros da equipe revisam o código uns dos outros.</li>
                        <li><strong>Pair Programming:</strong> Dois desenvolvedores trabalham juntos em um único computador.</li>
                        <li><strong>Comunicação:</strong> Habilidade essencial para alinhar expectativas e resolver problemas em conjunto.</li>
                    </ul>
                </div>
            </div>
            <div class="detail-section">
                <h4><span class="card-icon">📚</span> Aprendizado Contínuo</h4>
                <div class="detail-content">
                    <ul>
                        <li><strong>Documentação:</strong> Referência oficial para aprender sobre linguagens, frameworks e ferramentas.</li>
                        <li><strong>Stack Overflow:</strong> Fórum online para encontrar soluções e fazer perguntas sobre código.</li>
                        <li><strong>Cursos/Tutoriais:</strong> Fontes de aprendizado estruturadas.</li>
                    </ul>
                </div>
            </div>
        `
    }
};

const modal = document.getElementById('detailModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const backBtn = document.getElementById('backBtn');

function openModal(cardId) {
    const data = cardData[cardId];
    if (data) {
        modalTitle.innerHTML = data.title;
        modalBody.innerHTML = data.content;
        modal.style.display = 'block';
        backBtn.style.display = 'block';
    }
}

function closeModal() {
    modal.style.display = 'none';
    backBtn.style.display = 'none';
}

window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}