// Miniteste 10 — Autenticação e autorização
// Gabarito e feedback conferidos com o Forms.
registrarTeste({
  "id": "autenticacao-autorizacao",
  "titulo": "Autenticação e autorização",
  "novo": true,
  "questoes": [
    {
      "pergunta": "No AuthController da apostila, como a senha recebida do formulário deve ser usada na tentativa de login?",
      "alternativas": [
        "Aplicar Hash::make() à senha informada e enviar o resultado a Auth::attempt().",
        "Enviar a senha a Auth::attempt() e deixar a Policy verificar se o e-mail da conta existe.",
        "Enviar apenas o e-mail a Auth::attempt(), pois a validação do campo de senha já confirma a identidade.",
        "Comparar diretamente a senha digitada com o valor da coluna password antes de chamar Auth::attempt().",
        "Enviar o e-mail e a senha recebida a Auth::attempt(), que confere a senha usando o hash armazenado."
      ],
      "correta": 4,
      "feedback": "Auth::attempt() recebe as credenciais validadas e faz a verificação da senha. Hash::make() é usado quando a aplicação grava uma senha."
    },
    {
      "pergunta": "Na biblioteca da apostila, qual operação uma pessoa com o papel de bibliotecário pode realizar?",
      "alternativas": [
        "Cadastrar uma categoria no catálogo.",
        "Excluir um livro do catálogo.",
        "Associar a um livro uma categoria já cadastrada.",
        "Alterar o papel de uma conta de usuário.",
        "Editar o cadastro de um autor."
      ],
      "correta": 2,
      "feedback": "O bibliotecário pode editar livros e manter suas associações com categorias. Administrar as categorias, os autores e as contas, assim como excluir livros, exige o papel de administrador."
    },
    {
      "pergunta": "Qual chamada no Controller consulta a permissão para cadastrar um novo livro?",
      "alternativas": [
        "Gate::authorize('create', Book::class);",
        "Gate::authorize('create', $book);",
        "Gate::authorize('update', Book::class);",
        "Gate::authorize('viewAny', Book::class);",
        "Gate::authorize('create', User::class);"
      ],
      "correta": 0,
      "feedback": "A permissão create de BookPolicy trata do cadastro. Como o novo livro ainda não existe, o Controller passa Book::class."
    },
    {
      "pergunta": "A rota de atualização de livros está dentro de um grupo com middleware auth e usa can('update', 'book'). Qual é o papel de cada verificação?",
      "alternativas": [
        "auth exige o papel de administrador. can verifica se o livro existe.",
        "auth exige login. can verifica a permissão de atualizar o livro indicado por {book}.",
        "auth verifica a permissão de atualizar o livro. can exige login.",
        "auth valida os campos do formulário. can identifica o usuário pela sessão.",
        "auth exige login. can verifica uma permissão geral de catálogo, sem considerar a ação update."
      ],
      "correta": 1,
      "feedback": "auth encaminha visitantes para o login. can consulta a permissão update para o livro que o Laravel resolve a partir do parâmetro {book} da rota."
    },
    {
      "pergunta": "Uma pessoa entra na biblioteca com e-mail e senha válidos. Ao tentar excluir um livro, recebe a mensagem de acesso proibido. O que aconteceu?",
      "alternativas": [
        "A autenticação falhou, embora a exclusão do livro tenha sido autorizada.",
        "A autenticação foi bem-sucedida, mas a autorização para excluir o livro foi negada.",
        "A autenticação foi concluída e a exclusão de livros foi bloqueada para todos os papéis.",
        "A autenticação precisa ser repetida a cada exclusão, mesmo com a sessão ativa.",
        "A mensagem de acesso proibido indica que a aplicação encerrou a sessão da pessoa."
      ],
      "correta": 1,
      "feedback": "O login confirmou a identidade. A permissão para excluir livros é verificada separadamente, de acordo com as regras da biblioteca."
    },
    {
      "pergunta": "O campo role precisa estar em Fillable para que o Controller administrativo consiga atribuir um papel explicitamente a um usuário.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 1,
      "feedback": "Falso. O Controller administrativo valida o papel e o atribui explicitamente. O exemplo mantém role fora de Fillable para limitar seu preenchimento em conjunto."
    },
    {
      "pergunta": "No Blade, @can('update', $book) controla a exibição do botão Editar. Onde a aplicação deve verificar a permissão quando recebe a requisição que grava a alteração?",
      "alternativas": [
        "No layout Blade, envolvendo o botão Editar também com @auth.",
        "Somente na rota que abre o formulário de edição.",
        "No formulário, enviando o papel exibido no menu junto com os dados do livro.",
        "Na rota ou no Controller que recebe a requisição, consultando a permissão update para aquele livro.",
        "No grupo da rota, usando apenas o middleware auth."
      ],
      "correta": 3,
      "feedback": "O Blade usa a permissão para decidir o que mostrar. A consulta na rota ou no Controller aplica a regra também quando a requisição chega sem passar pelo botão."
    },
    {
      "pergunta": "Por que a apostila define um Gate chamado manage-catalog para os CRUDs de autores e categorias?",
      "alternativas": [
        "Para manter a sessão ativa enquanto o usuário alterna entre os cadastros.",
        "Para carregar o autor e a categoria de um livro antes de exibir a página.",
        "Para reutilizar nesses CRUDs a regra de exclusão de um livro específico.",
        "Para escolher qual Policy consultar a partir do livro exibido no catálogo.",
        "Para reunir uma regra de acesso administrativo que independe de um livro específico."
      ],
      "correta": 4,
      "feedback": "manage-catalog é uma permissão geral, concedida ao usuário com papel admin. A rota pode consultar esse Gate sem passar um registro de Book."
    },
    {
      "pergunta": "No exemplo da apostila, a action de logout invalida a sessão atual.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 0,
      "feedback": "Depois de Auth::logout(), a action chama $request->session()->invalidate() para invalidar a sessão."
    },
    {
      "pergunta": "Sem login, Auth::user() retorna uma conta padrão com o papel cliente.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 1,
      "feedback": "Falso. Sem login, Auth::user() retorna null. O papel cliente é um valor padrão para contas armazenadas na tabela users."
    },
    {
      "pergunta": "Antes de excluir um livro, a action destroy() executa Gate::authorize('delete', $book). Se a Policy negar a permissão, o que acontece?",
      "alternativas": [
        "A verificação retorna false e a action continua até a exclusão.",
        "A action busca outro livro para o qual o usuário tenha permissão.",
        "A requisição é redirecionada à lista com a mensagem de exclusão concluída.",
        "A requisição é interrompida com status 403 antes que o livro seja excluído.",
        "A sessão é encerrada e a action redireciona o usuário para o login."
      ],
      "correta": 3,
      "feedback": "Gate::authorize() exige a permissão e gera uma resposta 403 quando a regra nega o acesso. A linha que exclui o livro só é executada se a autorização for concedida."
    },
    {
      "pergunta": "Dentro de uma action autenticada, $request->user()->can('update', $book) devolve um valor booleano.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 0,
      "feedback": "can() devolve true ou false para que o código decida como continuar. Gate::authorize() interrompe a requisição se a permissão for negada."
    }
  ]
});
