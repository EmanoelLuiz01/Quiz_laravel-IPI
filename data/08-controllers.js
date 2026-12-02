// Miniteste 08 — Controllers
// Gabarito e feedback conferidos com o Forms.
registrarTeste({
  "id": "controllers",
  "titulo": "Controllers",
  "questoes": [
    {
      "pergunta": "Durante a atualização de um livro, qual abordagem permite manter o próprio ISBN e ainda rejeitar o ISBN de outro livro?",
      "alternativas": [
        "Remover qualquer verificação de unicidade e utilizar diretamente $request->all().",
        "Validar somente no formulário HTML e enviar todos os dados ao Eloquent.",
        "Usar Rule::unique('books', 'isbn')->ignore($book) e atualizar o Model apenas com os dados validados.",
        "Excluir o livro atual antes de validar e criar um novo registro com o mesmo identificador."
      ],
      "correta": 2,
      "feedback": "ignore($book) desconsidera o registro que está sendo editado na verificação de unicidade, mas continua rejeitando valores usados por outros livros. Apenas $validated deve ser persistido."
    },
    {
      "pergunta": "O que acontece em public function show(Book $book) quando a rota contém /books/{book}?",
      "alternativas": [
        "O Laravel cria um novo livro e o insere antes de executar a action.",
        "O Laravel procura o registro correspondente, entrega o Model à action e responde com 404 se não o encontrar.",
        "O parâmetro sempre recebe apenas um texto, sendo obrigatório chamar new Book().",
        "A action pode receber qualquer nome de variável, mesmo sem correspondência com {book}."
      ],
      "correta": 1,
      "feedback": "No route model binding implícito, o Laravel usa o parâmetro da rota para buscar o Model. A correspondência entre {book}, $book e o tipo Book permite receber o objeto diretamente."
    },
    {
      "pergunta": "Qual alternativa descreve corretamente o papel de um Controller em uma aplicação Laravel?",
      "alternativas": [
        "Definir fisicamente as tabelas, colunas e chaves estrangeiras do banco.",
        "Receber os dados da requisição, coordenar a operação e devolver uma resposta adequada.",
        "Armazenar todo o HTML, as regras da entidade e os dados persistidos pela aplicação.",
        "Executar no navegador para capturar diretamente os eventos da interface."
      ],
      "correta": 1,
      "feedback": "O Controller atende requisições no servidor, coordena o trabalho com Models e serviços e escolhe a resposta. A estrutura do banco fica nas migrations e o HTML fica nas Views."
    },
    {
      "pergunta": "Quando o route model binding encontra um livro, isso também comprova automaticamente que o usuário atual possui permissão para editá-lo ou excluí-lo.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 1,
      "feedback": "Encontrar o registro e autorizar uma operação são verificações diferentes. A aplicação ainda precisa implementar o controle de acesso apropriado."
    },
    {
      "pergunta": "Em formulários Blade, @csrf inclui a proteção CSRF e @method('PUT') ou @method('DELETE') permite representar métodos que o formulário HTML não envia diretamente.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 0,
      "feedback": "Os formulários usam POST, e @method informa ao Laravel que a operação deve ser interpretada como PUT, PATCH ou DELETE. @csrf inclui o token de proteção."
    },
    {
      "pergunta": "Ao acessar /books?title=Laravel, qual abordagem é adequada dentro da action index?",
      "alternativas": [
        "Receber Request $request, ler $request->input('title') e usar filled('title') antes de aplicar o filtro.",
        "Criar manualmente new Request() e acessar o título por uma propriedade pública.",
        "Ler obrigatoriamente $_GET e ignorar o objeto fornecido pelo Laravel.",
        "Buscar o título na migration, pois parâmetros da URL não chegam ao Controller."
      ],
      "correta": 0,
      "feedback": "O Laravel injeta o objeto Request na action. input() recupera uma entrada e filled() permite verificar se ela possui valor antes de modificar a consulta."
    },
    {
      "pergunta": "Ao declarar Route::resource(), o Laravel implementa automaticamente as operações, cria as Views e gera as migrations do CRUD.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 1,
      "feedback": "Route::resource() registra as rotas convencionais. As actions, operações, Views e migrations ainda precisam ser implementadas pelo desenvolvedor."
    },
    {
      "pergunta": "Qual alternativa relaciona corretamente formas de resposta que uma action pode devolver?",
      "alternativas": [
        "view() solicita que o navegador apague um registro, enquanto redirect() produz exclusivamente JSON.",
        "compact() redireciona o navegador, enquanto response()->json() procura um arquivo Blade.",
        "view() prepara uma View com dados, redirect()->route() direciona o navegador e response()->json() devolve JSON.",
        "Toda action precisa devolver uma página HTML e não pode retornar texto, redirecionamento ou JSON."
      ],
      "correta": 2,
      "feedback": "A resposta depende da operação. O Controller pode devolver texto, uma View, um redirecionamento ou dados em JSON."
    },
    {
      "pergunta": "Qual alternativa descreve corretamente as actions convencionais de um resource controller?",
      "alternativas": [
        "create salva o novo livro, edit atualiza seus dados e index exclui registros.",
        "store exibe o formulário de cadastro, update mostra o formulário de edição e destroy lista os livros.",
        "show cadastra o livro, create consulta um registro e edit remove o livro.",
        "create e edit exibem formulários; store e update persistem dados; destroy realiza a exclusão."
      ],
      "correta": 3,
      "feedback": "No padrão resource, create e edit apenas apresentam os formulários. As alterações no banco são realizadas por store, update e destroy."
    },
    {
      "pergunta": "Qual alternativa cria corretamente BookController e liga GET /books à action index?",
      "alternativas": [
        "php artisan make:model BookController e Route::post('/books', 'index').",
        "php artisan make:route BookController e Route::resource('/books', 'index').",
        "php artisan make:controller books e Route::view('/books', BookController::class).",
        "php artisan make:controller BookController e Route::get('/books', [BookController::class, 'index'])."
      ],
      "correta": 3,
      "feedback": "make:controller cria a classe em app/Http/Controllers. A rota informa o método HTTP, o endereço, a classe e a action que atenderá a requisição."
    }
  ]
});
