# VYNTARA — seu mundo, suas conexões

Portal pessoal e de entretenimento criado por JEFFEWX.

## Identidade
- Marca do projeto: **VYNTARA**
- Criador: **JEFFEWX**
- Instagram: https://www.instagram.com/jeffeewx/
- Visual: preto, vermelho, tipografia condensada e atmosfera cinematográfica.
- Responsivo: celular, tablet e computador.

## Recursos incluídos
- Página inicial com a imagem de referência enviada.
- Seções de música, anime, horários mundiais, conversa e trajetória do criador.
- Player incorporado para links de vídeo/playlist do YouTube.
- Relógios em tempo real para São Paulo, Nova York, Londres, Paris, Tóquio e Seul.
- Interface de chat demonstrativo local.
- Biografia em linha do tempo, baseada nas informações fornecidas pelo criador.
- Acesso à Pluto TV pelo site oficial.

## Importante sobre o nome
**VYNTARA está sendo usado como nome de trabalho do projeto.** Uma busca inicial encontrou o domínio `vyntara.com` já registrado e resultados públicos de empresas/projetos com esse nome. Também apareceu um pedido de marca no Brasil para VYNTARA na classe 41 (entretenimento), ainda sujeito à análise. Isso não é uma análise jurídica completa, mas significa que não devemos presumir que o nome ou domínio estejam livres para registro/uso exclusivo. Verifique no INPI e com orientação especializada antes de investir em identidade comercial ou registrar domínio.
Fontes da verificação inicial:
- https://www.whois.com/whois/vyntara.com
- https://www.guardamarca.com.br/marca/vyntara-945180217

## Publicar gratuitamente no GitHub Pages
1. Crie um repositório no GitHub.
2. Envie os arquivos e a pasta `assets`.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha `main` e `/ (root)` e salve.
6. Aguarde a publicação.

Não é necessário instalar dependências nem executar build.

## Música
Na aba Música, cole um link público de vídeo ou playlist do YouTube. Alguns vídeos podem bloquear incorporação por decisão do canal ou do detentor dos direitos.

## Pluto TV / Anime
O site disponibiliza acesso à Pluto TV. Não há player Pluto incorporado porque a incorporação de serviços de terceiros depende de autorização e das condições técnicas/contratuais da plataforma. Acesse pelo botão oficial.

## Chat público em tempo real
O chat incluído é demonstrativo local: as mensagens aparecem apenas na sessão atual do navegador. Para permitir que visitantes conversem entre si, configure Firebase:
1. Crie um projeto em https://console.firebase.google.com/.
2. Adicione um app Web.
3. Ative autenticação anônima.
4. Crie um Realtime Database.
5. Integre as credenciais ao `script.js` e implemente regras seguras, moderação e proteção contra spam.

Não use regras abertas de leitura/escrita em um chat público. Não solicite nem exponha dados pessoais.

## Editar conteúdo
- Texto da trajetória: seção `#historia` em `index.html`.
- Imagem principal: `assets/hero-ocean.jpg`.
- Cores e estilos: variáveis no início de `style.css`.
- Perfil do criador: link do Instagram no `index.html`.
