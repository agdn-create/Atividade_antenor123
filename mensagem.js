export function traduzirErro(codigo) {
  switch (codigo) {
    case "auth/email-already-in-use":
      return "Este email já está em uso.";

    case "auth/invalid-email":
      return "Email inválido.";

    case "auth/weak-password":
      return "A senha deve ter pelo menos 6 caracteres.";

    case "auth/user-not-found":
      return "Usuário não encontrado.";

    case "auth/wrong-password":
      return "Senha incorreta.";

    case "auth/invalid-credential":
      return "Email ou senha inválidos.";

    case "auth/network-request-failed":
      return "Erro de conexão. Verifique sua internet.";

    default:
      return "Ocorreu um erro. Tente novamente.";
  }
}