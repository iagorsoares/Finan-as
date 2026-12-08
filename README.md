# Finanças

App do casal para salários, contas, cartões e cofrinhos. Funciona no celular (PWA), com login Google para duas pessoas.

Enquanto a configuração do Firebase estiver vazia, o app roda em modo demonstração, com dados de exemplo salvos só no navegador.

## Colocar no ar

1. **GitHub Pages:** Settings > Pages > Branch `main`, pasta `/ (root)`. O endereço será `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.
2. **Firebase:** em console.firebase.google.com crie um projeto, registre um app Web e copie o `firebaseConfig`.
3. **Login:** Authentication > Método de login > ative o Google. Em Configurações > Domínios autorizados, adicione `SEU-USUARIO.github.io`.
4. **Banco:** Firestore Database > criar banco em `southamerica-east1`. Na aba Regras, cole o `firestore.rules` com os dois e-mails trocados e publique.
5. **index.html:** preencha `CONFIG.firebase` e `CONFIG.membros` (os mesmos dois e-mails das regras, em minúsculas).
6. **Celular:** abra o endereço no Chrome > Adicionar à tela inicial.

A cada mudança nos arquivos, aumente `VERSAO` em `sw.js` para os celulares pegarem a nova versão.
