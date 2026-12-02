// Miniteste 13 — Transações
// Gabarito e feedback conferidos com o Forms.
registrarTeste({
  "id": "transacoes",
  "titulo": "Transações",
  "novo": true,
  "questoes": [
    {
      "pergunta": "A capa foi gravada no disco, mas o cadastro do livro falhou e a transação foi desfeita. Como o exemplo evita que o arquivo recém-enviado fique sem livro?",
      "alternativas": [
        "O rollback do banco remove automaticamente o arquivo da capa.",
        "O Controller apaga o arquivo recém-enviado no catch.",
        "O Controller mantém a capa para removê-la quando o livro for excluído.",
        "O Controller chama DB::rollBack() uma segunda vez para remover a imagem.",
        "O Controller espera que o próximo cadastro com o mesmo ISBN substitua o arquivo."
      ],
      "correta": 1,
      "feedback": "O rollback desfaz as gravações no banco. A capa foi gravada no disco, então o Controller a remove explicitamente ao tratar a falha."
    },
    {
      "pergunta": "Capturar uma exceção dentro da função de DB::transaction() e deixar a função terminar normalmente é suficiente para o Laravel executar o rollback automático.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 1,
      "feedback": "Falso. A transação automática confirma as alterações quando a função termina com sucesso. A exceção que deve cancelar o cadastro precisa sair da função."
    },
    {
      "pergunta": "No controle manual do exemplo, a transação foi iniciada com DB::beginTransaction(). Quando o código chama DB::commit() e DB::rollBack()?",
      "alternativas": [
        "Chama commit() depois de criar o livro, antes dos detalhes, e rollBack() se a gravação dos detalhes falhar.",
        "Chama commit() antes das duas gravações e rollBack() no catch.",
        "Chama rollBack() ao concluir as gravações e commit() ao entrar no catch.",
        "Chama commit() ao terminar o bloco, inclusive se entrar no catch e tratar o erro.",
        "Chama commit() após as duas gravações bem-sucedidas e rollBack() no catch, se uma delas lançar exceção."
      ],
      "correta": 4,
      "feedback": "No exemplo, as gravações ficam no try, seguidas pelo commit. Se ocorrer uma exceção, o catch chama rollBack() e repassa o erro."
    },
    {
      "pergunta": "Em que momento o Controller deve validar os dados do formulário de cadastro de um livro, conforme a apostila?",
      "alternativas": [
        "Dentro da função da transação, depois de gravar o livro e antes de gravar os detalhes.",
        "Depois de gravar o livro e seus detalhes, imediatamente antes de confirmar a transação.",
        "No tratamento do erro, depois que o Laravel fizer o rollback.",
        "Antes de abrir a transação que grava o livro e seus detalhes.",
        "Depois do commit, antes de redirecionar para a página do livro."
      ],
      "correta": 3,
      "feedback": "O Controller valida o formulário antes de abrir a transação. A função passada a DB::transaction() recebe os dados já validados para gravar."
    },
    {
      "pergunta": "Uma turma tem vagas limitadas. Quando um aluno se matricula, quais gravações devem ficar na mesma transação para manter a disponibilidade coerente?",
      "alternativas": [
        "Salvar o cadastro da turma e registrar a data da solicitação.",
        "Registrar a matrícula e gravar o horário em que o formulário foi aberto.",
        "Reduzir a quantidade de vagas e salvar o total de vagas inicial da turma.",
        "Atualizar o cadastro do aluno e registrar o horário do pedido.",
        "Registrar a matrícula do aluno e reduzir a quantidade de vagas disponíveis."
      ],
      "correta": 4,
      "feedback": "A matrícula registra o vínculo do aluno com a turma, e a baixa da vaga atualiza a disponibilidade. As duas gravações precisam ser confirmadas juntas."
    },
    {
      "pergunta": "Book::create() funcionou, mas a gravação dos detalhes lança uma exceção que sai da função de DB::transaction(). O que o Laravel faz?",
      "alternativas": [
        "Confirma o cadastro do livro e repassa o erro dos detalhes.",
        "Mantém a transação aberta para concluir os detalhes em outra requisição.",
        "Desfaz a gravação do livro e repassa a exceção para fora da transação.",
        "Desfaz a gravação do livro e continua o fluxo como se o cadastro tivesse dado certo.",
        "Tenta gravar os detalhes fora da transação e confirma o livro se a tentativa falhar."
      ],
      "correta": 2,
      "feedback": "Uma exceção que sai da função faz o Laravel executar o rollback e repassar o erro. O tratamento pode ser feito do lado de fora, depois que a gravação foi desfeita."
    },
    {
      "pergunta": "Uma loja registra o pedido, grava seus itens e reserva o estoque em uma transação. Qual resultado descreve a atomicidade?",
      "alternativas": [
        "O pedido é confirmado antes de registrar os itens e permanece mesmo se a reserva falhar.",
        "O pedido, os itens e a reserva são confirmados juntos. Se a operação falhar, são desfeitas as alterações da transação.",
        "Cada etapa é confirmada separadamente e a aplicação esconde os pedidos incompletos.",
        "Somente a última etapa é desfeita quando a operação falha.",
        "A reserva fica para outra requisição e o pedido é confirmado desde o início."
      ],
      "correta": 1,
      "feedback": "As operações formam uma unidade. O commit confirma o conjunto e o rollback desfaz as alterações feitas na transação."
    },
    {
      "pergunta": "No cadastro bem-sucedido da biblioteca, o Controller redireciona para a página do livro depois que a transação confirma as gravações.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 0,
      "feedback": "O commit acontece quando a função termina com sucesso. Depois disso, a página do livro pode exibir o cadastro e seus detalhes já gravados."
    },
    {
      "pergunta": "Na matrícula, colocar as gravações na mesma transação basta para evitar que duas solicitações simultâneas ocupem a última vaga, mesmo sem conferir a disponibilidade.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 1,
      "feedback": "Falso. As duas gravações podem ser confirmadas juntas, mas o sistema ainda precisa conferir a disponibilidade e proteger a última vaga contra solicitações simultâneas."
    },
    {
      "pergunta": "Depois de criar o livro, o código chama $book->detail()->create($detailData). Como o novo registro de detalhes fica vinculado ao livro?",
      "alternativas": [
        "O relacionamento preenche book_id com o ID do livro que acabou de ser criado.",
        "O formulário envia book_id em $detailData antes que o livro seja gravado.",
        "O commit encontra o livro pelo título e então preenche book_id nos detalhes.",
        "O ID do detalhe é gravado na coluna id do registro de books.",
        "O banco usa o ISBN como chave para ligar os dois registros."
      ],
      "correta": 0,
      "feedback": "A criação é feita pelo relacionamento detail() do objeto $book. O Laravel usa o ID desse livro para preencher book_id em book_details."
    },
    {
      "pergunta": "As operações de uma transação do Laravel podem usar Eloquent e o construtor de consultas quando usam a conexão da transação.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 0,
      "feedback": "DB::transaction() funciona com os dois recursos. A conexão da transação reúne as operações que serão confirmadas ou desfeitas."
    },
    {
      "pergunta": "Qual teste da apostila verifica se a gravação do livro é desfeita quando o cadastro é interrompido entre as duas gravações?",
      "alternativas": [
        "Lançar uma exceção antes de abrir a transação e conferir se aparece uma mensagem de erro.",
        "Lançar uma exceção depois do commit e conferir se aparece uma mensagem de erro.",
        "Completar um cadastro sem exceção e conferir se o livro e os detalhes aparecem na página.",
        "Lançar uma exceção dentro da transação, logo após gravar o livro, e conferir se ele ficou fora do catálogo.",
        "Enviar o formulário com erro de validação e verificar se o Controller devolveu os dados digitados."
      ],
      "correta": 3,
      "feedback": "O teste deixa a primeira gravação acontecer antes de provocar a falha. Se o cadastro ficar fora do catálogo, o rollback desfez a gravação do livro."
    }
  ]
});
