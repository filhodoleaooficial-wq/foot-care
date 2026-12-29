# Manual do Administrador

Guia completo para gerenciar a plataforma: apps, produtos, aulas, vendas e configurações.

> Acesso: `/admin/login` — use o e-mail e senha da sua conta de administrador.

---

## 1. Acessar o painel

1. Abra `https://SEU-SITE/admin/login`
2. Digite **e-mail e senha** e entre
3. Você cai no **Painel (Dashboard)**

> Dica: a conta de admin é criada uma vez (signup ou reset de senha). Não é a mesma conta dos alunos.

## 2. Menu lateral — o que cada item faz

| Menu | Finalidade |
|---|---|
| **Meus Apps** | Lista todos os seus aplicativos. É aqui que você cria apps novos, publica/despublica (Deploy), copia o link para divulgar e acessa as telas de produtos e seções de cada app |
| **Produtos** | Lista **todos os produtos de todos os seus apps** numa tela só — dá pra editar, publicar/despublicar, gerenciar módulos e excluir sem entrar app por app |
| **Banners** | Gerencia os banners de divulgação que aparecem no topo da home dos apps (imagem + link de destino + ativo/inativo) |
| **Blog** | Publica artigos que aparecem na área do aluno |
| **Comunidade** | Gerencia as publicações da comunidade |
| **Quiz** | Edita as perguntas do questionário inicial que o aluno responde antes de entrar |
| **WhatsApp** | Configura o número de atendimento (formato: código do país + DDD + número, sem espaços) |
| **Vendas** | Acompanha pagamentos e assinaturas |
| **Integrações** | Chaves e credenciais de serviços externos (Stripe etc.) |
| **Meus Clientes** | Lista de alunos cadastrados |
| **Suporte** | Mensagens/ajuda recebidas |
| **Configurações** | Ajustes gerais da conta |

## 3. Criar um aplicativo

1. No painel, clique em **"Criar Novo App"**
2. O wizard tem **6 etapas**:
   1. **Visual Login** — logo, cor e fundo da tela de login
   2. **Visual Home** — visual da página inicial
   3. **Dados Gerais** — nome do app e tipo de login:
      - **Completo** → E-mail + Senha (recomendado: mais seguro)
      - **Facilitado** → Apenas e-mail
      - **Direto** → Sem login
   4. **Produtos** — o que será vendido (ver seção 4)
   5. **Módulos** — o conteúdo das aulas (ver seção 5)
   6. **Integrações** — Stripe e outros
3. Salve. O app aparece no painel com status **Rascunho**
4. Clique em **"Deploy"** para alternar entre **Rascunho** e **Publicado**
   - Só os apps **publicados** aparecem para os alunos
5. Clique em **"Link"** para copiar o link do app e divulgar

## 4. Produtos

Existem **duas formas** de gerenciar produtos:

- **Por app**: no card do app (Meus Apps) → botão **"Produtos"** → tela com ordenação por arrastar
- **Visão geral**: menu **"Produtos"** → todos os produtos de todos os apps, com busca visual por app

### Criar um produto

1. Entre em **Produtos** (do app ou visão geral) → **"Novo Produto"**
2. Preencha:
   - **Nome** e **Preço** (vazio ou 0 = gratuito/bônus)
   - **Produto Recorrente** → vira assinatura; exige **ID do Preço no Stripe** (`price_...`)
   - **Tipo da Oferta**: Principal, Order Bump, Upsell ou Bônus
   - **Seção na Home**: em qual vitrine o produto aparece
   - **Quando liberar acesso**: Imediato, X dias após compra ou data exata
   - **Colunas**: como os módulos aparecem (1, 2 ou 3 colunas)
   - **Ocultar nome**, **ID do produto na plataforma de vendas** (Hotmart/Kiwify), **redirecionar para vendas se bloqueado**
   - **Capa** e **logos** (liberado/bloqueado): imagens quadradas 200×200 ou capa 400×600
3. Salve

> **Atenção:** o campo de preço do Stripe aceita apenas **ID de preço** (`price_...`), nunca ID de produto (`prod_...`). Para assinatura, o preço no Stripe precisa ser **recorrente**.

### Produto gratuito/bônus

Deixe o **Preço vazio ou 0** → o produto fica **sem cadeado para todos** (não precisa de compra nem Stripe). Ex.: bônus com `offer_type = bonus` e preço 0.

### Publicar / despublicar

Use o **ícone de olho** no card do produto. Rascunho não aparece para o aluno.

## 5. Módulos e aulas (o conteúdo)

1. No produto → botão **"Módulos"** (ícone de camadas)
2. Crie um **módulo** (ex.: "Módulo 1 — Introdução")
3. O conteúdo pode ficar **no módulo** ou **dentro das aulas**:
   - **Vídeo** (MP4 ou HLS `.m3u8`) → o aluno assiste **e pode baixar**
   - **Vídeo hospedado** (tipo `vturb`, ex.: Gumlet `.m3u8`) → também toca e baixa
   - **Áudio** → o aluno ouve **e baixa**; aceita **URL externa** (JukeHost, VPS etc.)
   - **PDF / arquivo** → o aluno abre **e baixa** (botão "Baixar PDF")
4. Publique módulos e aulas com o **ícone de olho** — senão o aluno vê "Este conteúdo será disponibilizado em breve"
5. **Importante:** ao salvar, o arquivo vai para o storage do Supabase. Se depois for apagado, o aluno vê erro `NoSuchKey` — nesse caso **reenvie o arquivo** (editar → anexar de novo → salvar)

## 6. Seções e Banners

- **Seções** (`/admin/app/{appId}/sections`): organizam como os produtos aparecem na home (vitrines)
- **Banners** (`/admin/banners`): crie imagem + link de destino, escolha o app e ative/desative. Aparecem no topo da home

## 7. Blog, Comunidade, Quiz, WhatsApp

- **Blog** (`/admin/blog`): artigos visíveis na área do aluno
- **Comunidade** (`/admin/community`): publicações da comunidade
- **Quiz** (`/admin/quiz`): perguntas do questionário inicial
- **WhatsApp** (`/admin/whatsapp`): número de atendimento (DDI + DDD + número, sem espaços)

## 8. Vendas, Clientes, Suporte, Configurações

- **Vendas** (`/admin/sales`): pagamentos e assinaturas
- **Meus Clientes** (`/admin/clients`): alunos cadastrados
  - Requer a migration RLS aplicada uma vez (ver seção 10)
- **Suporte** (`/admin/support`): mensagens recebidas
- **Configurações** (`/admin/settings`): ajustes gerais da conta

## 9. Publicar e divulgar

1. Termine de criar app, produtos, módulos e banners
2. No Dashboard, clique em **"Deploy"** no app → status **Publicado**
3. Copie o **"Link"** e compartilhe (WhatsApp, Instagram etc.)
4. O fluxo do aluno: **quiz → criar conta → comprar → acessar aulas**

## 10. Configuração técnica (fazer UMA vez)

1. **E-mail de verificação (Supabase)** — painel do projeto → **Authentication**:
   - "Confirm email" **ATIVADO**
   - Em **URL Configuration**, preencha **Site URL** e **Redirect URLs** com o endereço publicado — senão o link de confirmação falha
2. **Permissão para listar clientes (RLS)** — painel → **SQL Editor**:
   - Rode `supabase/migrations/20260728180620_allow_app_owners_view_all_clients.sql`
3. **Mesclar clientes duplicados** — painel → **SQL Editor**:
   - Se um aluno comprar e depois perder o acesso ao refazer login, existem registros duplicados. Rode `supabase/migrations/20260908090000_merge_duplicate_clients.sql`
4. **ReCAPTCHA** (opcional): exige chaves do Google na seção **Auth** do Supabase

## 11. Stripe (configuração)

1. Crie conta em [stripe.com](https://stripe.com)
2. Em **modo de teste**, chaves começam com `sk_test_`/`pk_test_`; para produção, ative o modo live (`sk_live_`/`pk_live_`)
3. A **Secret Key** fica no ambiente do Supabase: `supabase secrets set STRIPE_SECRET_KEY=sk_...`
4. **Webhook** (avisos de pagamento):
   - Endpoint: `https://ygimcsqxykbyrtnpygss.supabase.co/functions/v1/stripe-webhook`
   - Eventos: `checkout.session.completed`, `invoice.payment_succeeded`, `customer.subscription.updated`, `customer.subscription.deleted`
   - Segredo salvo como `STRIPE_WEBHOOK_SECRET` no Supabase
   - Teste em: Stripe → Desenvolvedores → Webhooks → "Enviar teste de evento"

> **Go-live:** troque para `sk_live_...`, use preços ao vivo (`price_...`) e crie um **novo endpoint de webhook no modo Live**, atualizando `STRIPE_WEBHOOK_SECRET`. Cartão de teste `4242 4242 4242 4242` só funciona em modo teste.

## 12. Problemas comuns (administrador)

| Problema | Causa | Solução |
|---|---|---|
| Produto/aula mostra "disponibilizado em breve" | Módulos/aulas com status Rascunho | Abra o produto → Módulos → ícone de olho para publicar |
| Produto sem cadeado mas volta pra Home | Verificação de compra (já corrigido) | Recarregue; se persistir, atualize a página |
| Download de PDF → `NoSuchKey` (404) | Arquivo apagado do storage | Reenviar o arquivo no módulo/aula |
| PDF não renderiza | Arquivo quebrado | Reenviar o arquivo |
| Vídeo não toca | Tipo/link não reconhecido | Conferir link e tipo (`vturb`/`.m3u8` reconhecidos) |
| Menu "Produtos" ou "Banners" não abre nada | Versão antiga do site em cache | Recarregue com Ctrl+F5 ou acesse `foot-care.vercel.app` |
| Tela branca ao editar produto | Bug já corrigido (Select vazio) | Se ocorrer, reporte — atualize a página |

## 13. Checklist de lançamento (go-live)

- [ ] Painel do admin funcionando (`/admin/login`)
- [ ] App criado, **publicado** (Deploy) e com **link** copiado
- [ ] Produto criado com **preço do Stripe** correto (`price_...`)
- [ ] Módulos e aulas publicados com conteúdo (vídeo/áudio/PDF)
- [ ] Stripe em **modo live** com `sk_live_...` + **webhook** configurado
- [ ] Supabase: **Confirm email** ativado + **URL Configuration** preenchida
- [ ] Migration RLS aplicada no **SQL Editor** (clientes no painel)
- [ ] Migration de clientes duplicados aplicada (acesso estável pós-login)
- [ ] Teste E2E: criar conta → verificar e-mail → **comprar** → abrir e baixar aula → sair e entrar de novo (cadeado deve continuar aberto)
