// Miniteste 12 — APIs
// Gabarito e feedback conferidos com o Forms.
registrarTeste({
  "id": "apis",
  "titulo": "APIs",
  "novo": true,
  "questoes": [
    {
      "pergunta": "Ao cadastrar um livro, o cliente envia um corpo JSON e quer receber uma resposta JSON. Para que servem Content-Type e Accept nessa requisição?",
      "alternativas": [
        "Content-Type descreve o formato do corpo enviado. Accept indica o formato desejado na resposta.",
        "Content-Type indica o formato desejado na resposta. Accept descreve o formato do corpo enviado.",
        "Content-Type descreve o formato do corpo enviado. Accept informa o status de sucesso esperado.",
        "Content-Type informa o método HTTP. Accept descreve o formato do corpo enviado.",
        "Content-Type e Accept descrevem apenas o formato do corpo enviado."
      ],
      "correta": 0,
      "feedback": "Nesse caso o cliente pode usar application/json nos dois cabeçalhos. Content-Type descreve os dados que ele envia e Accept declara o formato que deseja receber."
    },
    {
      "pergunta": "Que informação o arquivo OpenAPI da biblioteca oferece a quem vai consumir a API?",
      "alternativas": [
        "O código que executa o CRUD e escolhe as regras de autorização.",
        "A lista dos livros que estão cadastrados no banco no momento da consulta.",
        "A configuração que libera a leitura de respostas no navegador entre origens.",
        "O token já emitido que cada usuário deve enviar nos próximos pedidos.",
        "Os caminhos, os métodos, os dados esperados nos pedidos e as respostas previstas."
      ],
      "correta": 4,
      "feedback": "OpenAPI descreve o contrato em YAML ou JSON. O cliente consulta a descrição para saber como fazer as chamadas e interpretar as respostas."
    },
    {
      "pergunta": "Na API da biblioteca, o cliente quer atualizar o livro 42 e vai enviar todos os campos editáveis. Qual endpoint deve chamar?",
      "alternativas": [
        "GET /api/books/42",
        "POST /api/books",
        "PATCH /api/books/42",
        "PUT /api/books/42",
        "DELETE /api/books/42"
      ],
      "correta": 3,
      "feedback": "O caminho /api/books/42 identifica o livro. O contrato desta API usa PUT para atualizar todos os campos editáveis desse recurso."
    },
    {
      "pergunta": "O aplicativo já fez login e recebeu um token. Como deve enviá-lo para consultar a lista protegida de livros?",
      "alternativas": [
        "No cabeçalho Content-Type, usando o token no lugar de application/json.",
        "No cabeçalho Authorization, usando o formato Bearer <token>.",
        "No cabeçalho Accept, enviando o token junto ao tipo de resposta desejado.",
        "No corpo JSON de GET /api/books, no campo que receberia a senha.",
        "Em uma nova requisição de login antes de cada consulta, sem levar a credencial para GET /api/books."
      ],
      "correta": 1,
      "feedback": "O cliente reutiliza o token recebido no login. Cada chamada a uma rota protegida leva a credencial em Authorization: Bearer <token>."
    },
    {
      "pergunta": "Ao receber uma chamada para alterar um livro, como o exemplo divide o trabalho entre auth:sanctum e BookPolicy?",
      "alternativas": [
        "auth:sanctum verifica o token e identifica o usuário. BookPolicy verifica se ele pode alterar o livro.",
        "auth:sanctum decide se o usuário pode alterar o livro. BookPolicy identifica o usuário a partir do token.",
        "auth:sanctum gera um token novo a cada alteração. BookPolicy define os campos do livro na resposta.",
        "auth:sanctum valida os dados do livro. BookPolicy define quais origens podem ler a resposta.",
        "auth:sanctum valida a sessão do Blade. BookPolicy verifica a senha que acompanha cada pedido da API."
      ],
      "correta": 0,
      "feedback": "O middleware do Sanctum autentica o usuário com o token Bearer. A BookPolicy aplica as regras da biblioteca à operação solicitada."
    },
    {
      "pergunta": "No exemplo, BookResource escolhe os campos do livro que entram na resposta, e o resultado aparece na chave data.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 0,
      "feedback": "BookResource monta a representação do livro usada na resposta da API. O cliente encontra essa representação na chave data."
    },
    {
      "pergunta": "Uma conta com o papel cliente envia um token válido e solicita a exclusão de um livro que existe. Qual status a biblioteca deve devolver?",
      "alternativas": [
        "401, pois a conta precisa de um novo token para qualquer operação de exclusão.",
        "404, pois uma conta que só consulta livros deixa de localizar o livro.",
        "403, pois a API reconhece a conta, mas a regra de autorização nega a exclusão.",
        "422, pois a API exige um corpo JSON com os dados do livro para excluí-lo.",
        "204, pois um token válido já permite concluir a exclusão."
      ],
      "correta": 2,
      "feedback": "O token identifica a conta. A autorização limita a exclusão a administradores, então a API responde com 403 para a conta cliente."
    },
    {
      "pergunta": "No exemplo, permitir a origem da interface no CORS já dispensa a verificação do token nas rotas protegidas.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 1,
      "feedback": "Falso. O CORS define se o navegador pode ler a resposta entre origens. O token continua sendo verificado para identificar o usuário."
    },
    {
      "pergunta": "Um aplicativo de entrega envia um CEP a um serviço de endereços e usa a resposta para preencher o formulário. Quem consome e quem fornece a API nessa interação?",
      "alternativas": [
        "O serviço consome a API porque recebe o CEP, e o aplicativo fornece a API porque inicia a requisição.",
        "O aplicativo consome a API ao fazer a requisição, e o serviço fornece a API ao definir a operação e responder.",
        "O aplicativo fornece a API ao preencher o formulário, e o serviço consome a API ao procurar o endereço.",
        "O aplicativo e o serviço fornecem a API porque ambos enviam dados na interação.",
        "O aplicativo e o serviço consomem a API porque ambos usam HTTP para trocar mensagens."
      ],
      "correta": 1,
      "feedback": "O fornecedor implementa a operação e publica o contrato. O aplicativo consumidor monta a requisição conforme o contrato e usa o resultado."
    },
    {
      "pergunta": "No exemplo da apostila, qual caminho os dados percorrem quando a lista de livros aparece na interface servida por Node.js?",
      "alternativas": [
        "O Node.js consulta diretamente o banco e entrega a lista pronta ao navegador.",
        "O Laravel entrega a interface ao navegador, e o Node.js fornece os livros em JSON.",
        "O navegador chama o Node.js para cada consulta, e ele repassa a chamada à API.",
        "O Node.js entrega os arquivos da interface, e o JavaScript no navegador consulta diretamente a API Laravel.",
        "O navegador consulta diretamente o banco, e o Laravel apenas formata a página da interface."
      ],
      "correta": 3,
      "feedback": "O servidor Node.js entrega o HTML, o CSS e o JavaScript. O fetch() roda no navegador, pede os dados ao Laravel e recebe a resposta em JSON."
    },
    {
      "pergunta": "Uma API pode guardar livros e contas no banco mesmo quando cada requisição traz as informações necessárias para ser interpretada por conta própria.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 0,
      "feedback": "A comunicação sem estado se refere à interpretação de cada pedido. A API pode manter os dados do sistema, como os livros e as contas."
    },
    {
      "pergunta": "Quando DELETE /api/tokens/current responde com status 204, a API envia no corpo um JSON com o token revogado.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 1,
      "feedback": "Falso. O status 204 indica que a revogação foi concluída e que a resposta vem sem corpo."
    }
  ]
});
