// Miniteste 09 — Views e Blade
// Gabarito e feedback conferidos com o Forms.
registrarTeste({
  "id": "views-blade",
  "titulo": "Views e Blade",
  "questoes": [
    {
      "pergunta": "Como old() reapresenta valores e @error mostra mensagens, a validação no servidor pode ser removida dos formulários.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 1,
      "feedback": "old() e @error apenas ajudam a reapresentar o formulário. O Controller ainda precisa validar os dados no servidor, por exemplo com $request->validate()."
    },
    {
      "pergunta": "Qual alternativa descreve corretamente o Blade em uma aplicação Laravel?",
      "alternativas": [
        "É uma biblioteca JavaScript que executa as diretivas da View no navegador.",
        "É o mecanismo de templates do Laravel, processado no servidor para gerar o HTML enviado ao navegador.",
        "É uma ferramenta usada para criar tabelas e relacionamentos no banco de dados.",
        "É uma linguagem de estilos que substitui o CSS das páginas da aplicação."
      ],
      "correta": 1,
      "feedback": "Blade combina HTML com expressões e diretivas de apresentação. O Laravel processa os arquivos .blade.php no servidor, e o navegador recebe o HTML resultante."
    },
    {
      "pergunta": "Para simplificar o Controller, é recomendável fazer consultas, inserções e exclusões diretamente nos arquivos Blade.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 1,
      "feedback": "A View deve apresentar os dados recebidos. Consultas e alterações devem ser coordenadas pelo Controller e pelos componentes responsáveis, preservando a separação de responsabilidades."
    },
    {
      "pergunta": "Qual estrutura é apropriada para o formulário Blade que atualiza um livro existente?",
      "alternativas": [
        "Usar method='GET', a rota books.create e somente @csrf.",
        "Usar method='PUT' diretamente no HTML, sem @csrf, e a rota books.index.",
        "Usar method='POST', a rota books.update, @csrf e @method('PUT').",
        "Usar method='POST', a rota books.destroy e @method('DELETE')."
      ],
      "correta": 2,
      "feedback": "O formulário HTML envia POST. @csrf inclui a proteção da requisição, e @method informa ao Laravel que a operação deve ser tratada como PUT na rota de atualização."
    },
    {
      "pergunta": "O Laravel pode renderizar páginas com Blade sem um starter kit e também pode fornecer uma API para um front-end mantido em outro projeto.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 0,
      "feedback": "Blade pode ser usado diretamente, sem instalar um starter kit. Em outra arquitetura, o Laravel pode devolver dados, frequentemente em JSON, para uma interface separada."
    },
    {
      "pergunta": "Qual recurso do Blade é mais adequado para percorrer uma coleção de livros e também apresentar uma mensagem quando ela estiver vazia?",
      "alternativas": [
        "@foreach com @yield, pois o layout identifica automaticamente a coleção vazia.",
        "@forelse com @empty, pois combina a repetição com o tratamento da ausência de registros.",
        "@section com @endsection, pois cada registro deve ocupar uma seção do layout.",
        "@csrf com @method, pois essas diretivas controlam a exibição de listas."
      ],
      "correta": 1,
      "feedback": "@forelse percorre os registros disponíveis e @empty define o conteúdo mostrado quando a coleção não contém itens."
    },
    {
      "pergunta": "Cadastro e edição de livros compartilham os mesmos campos. Qual solução reaproveita o formulário e ajuda após uma falha de validação?",
      "alternativas": [
        "Duplicar todos os campos nas duas páginas e remover o atributo name dos inputs.",
        "Usar old() para salvar diretamente no banco e dispensar o Controller.",
        "Usar @error para validar os dados no navegador e eliminar a validação no servidor.",
        "Incluir um parcial com @include, usar old() para recuperar entradas e @error para apresentar a mensagem do campo."
      ],
      "correta": 3,
      "feedback": "O parcial evita duplicar os campos. old() reapresenta a entrada anterior e @error mostra a mensagem associada ao campo, enquanto a validação continua sendo realizada no servidor."
    },
    {
      "pergunta": "Como um layout e uma página se relacionam na herança de templates do Blade?",
      "alternativas": [
        "@include define o layout principal, e @error reserva a área de conteúdo.",
        "@section cria uma rota, e @extends executa o Controller dessa rota.",
        "O layout reserva áreas com @yield; a página usa @extends e preenche áreas correspondentes com @section.",
        "Cada página precisa repetir cabeçalho, menu e rodapé para que o Blade funcione."
      ],
      "correta": 2,
      "feedback": "O layout reúne a estrutura compartilhada e declara espaços com @yield. A página informa o layout com @extends e fornece o conteúdo desses espaços por meio de @section."
    },
    {
      "pergunta": "Ao executar return view('books.index', ['books' => $books]), o que o Controller faz?",
      "alternativas": [
        "Cria automaticamente a rota books.index e a tabela books.",
        "Envia o objeto para o navegador executar diretamente o código Blade.",
        "Procura uma View chamada books e transforma a variável em uma rota.",
        "Renderiza books.index e disponibiliza os dados na variável $books da View."
      ],
      "correta": 3,
      "feedback": "O primeiro argumento identifica resources/views/books/index.blade.php. A chave books do array torna os dados acessíveis como $books durante a renderização da View."
    },
    {
      "pergunta": "Qual é a forma mais segura de apresentar no Blade o título de um livro informado por um usuário?",
      "alternativas": [
        "Usar {{ $book->title }}, que escapa caracteres especiais do HTML.",
        "Usar {!! $book->title !!}, porque essa sintaxe sempre remove códigos perigosos.",
        "Executar uma consulta ao banco dentro da View antes de apresentar o título.",
        "Inserir o valor diretamente em uma tag script para o navegador validá-lo."
      ],
      "correta": 0,
      "feedback": "A sintaxe {{ ... }} apresenta o valor com escape de HTML, fazendo com que conteúdo como <script> apareça como texto. A saída {!! ... !!} não aplica esse escape e exige cuidado."
    },
    {
      "pergunta": "A View pode apresentar os links com $books->links('partials.pagination'), enquanto withQueryString() no Controller mantém o filtro de busca ao trocar de página.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 0,
      "feedback": "links() renderiza os controles do paginador, podendo usar uma View personalizada. withQueryString() preserva parâmetros como a busca por título nos links das outras páginas."
    },
    {
      "pergunta": "Qual alternativa representa corretamente os relacionamentos na interface da biblioteca?",
      "alternativas": [
        "O formulário pode enviar author_id; featured e position pertencem ao vínculo livro–categoria; desassociar remove o vínculo, não a categoria.",
        "O usuário deve digitar book_id para criar detalhes, mesmo quando o livro já veio pela URL.",
        "Os campos featured e position devem pertencer sempre à tabela books, pois não variam conforme a categoria.",
        "Remover uma categoria de um livro deve excluir a categoria e suas associações com todos os outros livros."
      ],
      "correta": 0,
      "feedback": "Na relação 1–N, o formulário envia o autor escolhido. Na relação N–N, featured e position descrevem cada associação. detach remove somente esse vínculo, preservando a categoria."
    }
  ]
});
