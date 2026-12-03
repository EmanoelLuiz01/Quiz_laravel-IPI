// Configuração do ranking online (Firebase). Se for null, o ranking fica desligado
// e o treino funciona normalmente, só com o progresso salvo no próprio aparelho.
// A apiKey do Firebase é pública por natureza; quem protege os dados são as regras do Firestore.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyAWqfEDvCIequUyDZnUMG0iK8LQuRosnkY",
  authDomain: "quiz-laravell.firebaseapp.com",
  projectId: "quiz-laravell",
  storageBucket: "quiz-laravell.firebasestorage.app",
  messagingSenderId: "1076842465019",
  appId: "1:1076842465019:web:a09c618c1bdc7c8dd5d25e"
};
