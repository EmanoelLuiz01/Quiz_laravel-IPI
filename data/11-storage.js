// Miniteste 11 — Storage
// Gabarito e feedback conferidos com o Forms.
registrarTeste({
  "id": "storage",
  "titulo": "Storage",
  "novo": true,
  "questoes": [
    {
      "pergunta": "Duas instâncias da biblioteca rodam em servidores com discos independentes. Qual mudança permite que as duas abram as mesmas capas recém-enviadas?",
      "alternativas": [
        "Criar public/storage em cada servidor e manter as capas em pastas locais independentes.",
        "Usar o mesmo nome de disco public em cada servidor e manter os arquivos separados.",
        "Configurar as duas instâncias para acessar o mesmo bucket em um serviço de armazenamento de objetos.",
        "Gravar as capas apenas no disco local da instância que recebe cada upload e compartilhar apenas os caminhos.",
        "Manter um bucket separado por servidor e salvar nas duas instâncias apenas o nome de cada arquivo."
      ],
      "correta": 2,
      "feedback": "O bucket compartilhado deixa os mesmos arquivos disponíveis às duas instâncias. Compartilhar apenas o caminho no banco ainda deixa os arquivos em discos separados."
    },
    {
      "pergunta": "Um livro já tem capa e recebe outra imagem na edição. Em que ordem o exemplo faz a troca quando todas as operações dão certo?",
      "alternativas": [
        "Excluir a capa antiga, gravar a nova e salvar o novo caminho.",
        "Gravar a nova capa, excluir a antiga e salvar o novo caminho.",
        "Salvar o novo caminho, excluir a capa antiga e gravar a nova.",
        "Gravar a nova capa, salvar o novo caminho e excluir a capa antiga.",
        "Salvar o novo caminho, gravar a nova capa e excluir a antiga."
      ],
      "correta": 3,
      "feedback": "A capa anterior permanece no disco até que a nova imagem esteja gravada e seu caminho tenha sido salvo no banco. Se a gravação no banco falhar, o exemplo remove o arquivo novo e preserva o anterior."
    },
    {
      "pergunta": "Se o usuário editar somente o título e deixar a capa como está no formulário, o exemplo mantém o caminho e o arquivo da capa atual.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 0,
      "feedback": "A edição mantém a capa atual quando o usuário não envia outra imagem nem marca a remoção."
    },
    {
      "pergunta": "Ao configurar um disco s3, o Laravel transfere automaticamente para o bucket as capas que já estavam no disco local.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 1,
      "feedback": "Falso. A configuração prepara o acesso ao bucket. Para migrar as capas existentes, é preciso copiar os arquivos e conferir caminhos e permissões."
    },
    {
      "pergunta": "Considere $disk = Storage::disk('public'). Qual chamada verifica se covers/abc.jpg existe nesse disco?",
      "alternativas": [
        "$disk->exists('covers/abc.jpg')",
        "$disk->url('covers/abc.jpg')",
        "$disk->download('covers/abc.jpg')",
        "$disk->delete('covers/abc.jpg')",
        "$disk->put('covers/abc.jpg', 'Conteúdo')"
      ],
      "correta": 0,
      "feedback": "exists() verifica a presença do arquivo. O caminho covers/abc.jpg é relativo à raiz do disco selecionado."
    },
    {
      "pergunta": "Na configuração da apostila, o que o comando php artisan storage:link faz?",
      "alternativas": [
        "Copia os arquivos de storage/app/public para a pasta public/storage.",
        "Move os arquivos de storage/app/public para a pasta public/images.",
        "Muda o disco padrão da aplicação para public no arquivo .env.",
        "Cria em public/storage um link simbólico que aponta para storage/app/public.",
        "Cria em storage/app/public um link simbólico que aponta para public/images."
      ],
      "correta": 3,
      "feedback": "O servidor Web atende o diretório public. O link public/storage aponta para storage/app/public, onde os arquivos continuam armazenados."
    },
    {
      "pergunta": "Quando cover é nulo, a biblioteca exibe a capa padrão que fica em public/images.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 0,
      "feedback": "A View parcial usa images/cover-default.svg quando o livro está sem capa. A imagem padrão faz parte da interface."
    },
    {
      "pergunta": "A biblioteca gravou uma capa em storage/app/public/covers/abc.jpg e o link de Storage já existe. Que valor deve ficar em cover e que endereço o navegador deve abrir?",
      "alternativas": [
        "Guardar /storage/covers/abc.jpg e abrir /covers/abc.jpg.",
        "Guardar storage/app/public/covers/abc.jpg e abrir /storage/app/public/covers/abc.jpg.",
        "Guardar abc.jpg e abrir /public/images/abc.jpg.",
        "Guardar covers/abc.jpg e abrir /public/storage/covers/abc.jpg.",
        "Guardar covers/abc.jpg e abrir /storage/covers/abc.jpg."
      ],
      "correta": 4,
      "feedback": "O campo cover guarda o caminho relativo à raiz do disco public. O navegador usa /storage/ antes desse caminho para acessar o arquivo pelo link simbólico."
    },
    {
      "pergunta": "Qual configuração no elemento form permite ao navegador enviar a imagem escolhida junto com os outros campos?",
      "alternativas": [
        "enctype=\"application/json\"",
        "enctype=\"multipart/form-data\"",
        "enctype=\"application/x-www-form-urlencoded\"",
        "enctype=\"text/plain\"",
        "accept=\"image/jpeg,image/png,image/webp\""
      ],
      "correta": 1,
      "feedback": "O formulário usa multipart/form-data para enviar os dados junto com o arquivo. O atributo accept pertence ao campo de seleção e ajuda o usuário a escolher o tipo de arquivo."
    },
    {
      "pergunta": "No exemplo, qual par de operações remove o livro do banco e a imagem da capa do disco? Considere que $path contém o caminho da capa.",
      "alternativas": [
        "$book->delete() e Storage::disk('public')->delete($path).",
        "$book->delete() e Storage::disk('public')->exists($path).",
        "$book->delete() e Storage::disk('public')->download($path).",
        "Salvar null em cover e chamar Storage::disk('public')->delete($path).",
        "Salvar null em cover e chamar Storage::disk('public')->url($path)."
      ],
      "correta": 0,
      "feedback": "A exclusão do Model remove o cadastro do banco. A operação delete() do disco remove o arquivo indicado pelo caminho da capa."
    },
    {
      "pergunta": "A biblioteca vai guardar comprovantes que apenas usuários autorizados podem abrir. Qual solução segue a orientação da apostila?",
      "alternativas": [
        "Salvar os comprovantes no disco public e exibir o link apenas na tela de quem tem acesso.",
        "Salvar os comprovantes em um disco privado e entregá-los por uma rota que verifica a permissão.",
        "Salvar os comprovantes em public/storage e exigir login apenas na página que lista os arquivos.",
        "Salvar os comprovantes no disco public e usar nomes gerados para controlar quem pode abri-los.",
        "Salvar os comprovantes em public/images e guardar o caminho de cada um no banco."
      ],
      "correta": 1,
      "feedback": "A rota de um arquivo privado verifica se o usuário pode recebê-lo. Um arquivo público pode ser aberto diretamente por quem tem a URL."
    },
    {
      "pergunta": "O atributo accept do campo de upload substitui a validação do tipo e do tamanho da imagem no servidor.",
      "alternativas": [
        "Verdadeiro",
        "Falso"
      ],
      "correta": 1,
      "feedback": "Falso. accept orienta a seleção de arquivos no navegador. O BookController confere no servidor se o arquivo é JPG, PNG ou WebP e se tem até 2 MB."
    }
  ]
});
