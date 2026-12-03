# Treino Laravel

Telinha de treino dos minitestes de Laravel (IFPE Igarassu). Funciona offline: basta abrir o `index.html` no navegador.

## Estrutura

```
treino-laravel/
├── index.html          # página única; carrega CSS, dados e lógica
├── css/
│   └── style.css       # visual, tema claro/escuro e responsivo
├── js/
│   ├── banco.js        # registrarTeste(): lista central de minitestes
│   └── app.js          # telas, embaralhar, placar, refazer erradas
└── data/               # um arquivo por miniteste (01 a 13)
    ├── 01-primeiro-contato.js
    └── ...
```

## Progresso salvo

A rodada em andamento, os minitestes marcados e a opção de embaralhar ficam salvos no navegador (`localStorage`). Ao reabrir, a questão em que você parou aparece direto; em "← Início" há o botão "Continuar". O progresso vale por navegador/aparelho.

## Ranking online (opcional)

Sem configuração, o ranking fica desligado e o treino funciona normalmente. Para ligar na turma (GitHub Pages):

1. No [console do Firebase](https://console.firebase.google.com), crie um projeto e adicione um app **Web**.
2. Em **Authentication → Método de login**, ative **Anônimo**.
3. Em **Firestore Database**, crie o banco e, em **Regras**, cole:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /jogadores/{uid} {
      allow read: if true;
      allow create, update: if request.auth != null && request.auth.uid == uid
        && request.resource.data.keys().hasOnly(['apelido','dominadas','pontos','respondidas','certas','atualizado'])
        && request.resource.data.apelido is string
        && request.resource.data.apelido.size() >= 2 && request.resource.data.apelido.size() <= 20
        && request.resource.data.dominadas is list && request.resource.data.dominadas.size() <= 400
        && request.resource.data.pontos == request.resource.data.dominadas.size()
        && request.resource.data.certas <= request.resource.data.respondidas;
      allow delete: if false;
    }
  }
}
```
4. Em **Configurações do projeto → Seus apps**, copie o `firebaseConfig` e cole em `js/firebase-config.js` (a chave é pública por natureza; quem protege os dados são as regras acima).
5. Em **Authentication → Configurações → Domínios autorizados**, inclua `seu-usuario.github.io`.

Como funciona: cada aluno escolhe um apelido; os **pontos** são as questões diferentes já acertadas (repetir a mesma não soma), com desempate pela precisão. Não reordene nem apague questões dos arquivos de `data/` depois que a turma começar, porque os ids (`teste:posição`) ficariam fora de lugar.

Limite: sem servidor próprio, um aluno técnico ainda consegue forjar pontos pelo console do navegador. As regras só impedem valores absurdos. Serve para competição entre colegas, não para nota.

## Como adicionar um miniteste

1. Crie `data/14-nome.js` com `registrarTeste({ id, titulo, questoes: [...] })`.
2. Cada questão: `{ pergunta, alternativas: [...], correta: <índice 0..n>, feedback }`.
3. Inclua `<script src="data/14-nome.js"></script>` no `index.html`, antes do `app.js`.
4. (Opcional) Para mostrar o selo "Novo" na seleção, acrescente `novo: true` ao objeto do teste; para tirar, apague essa linha.
