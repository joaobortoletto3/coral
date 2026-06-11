# Como rodar o projeto Coral Food

1. Apague a pasta `node_modules`, se existir.
2. Apague o arquivo `package-lock.json`, se existir.
3. Abra o terminal dentro da pasta do projeto, onde está o `package.json`.
4. Rode:

```bash
npm cache clean --force
npm install --registry=https://registry.npmjs.org/
npm run dev
```

Se estiver em rede de escola/empresa com proxy, use outra internet ou configure o proxy do npm.

O projeto usa `.env` para o MySQL e o banco está em `database/schema.sql`.
