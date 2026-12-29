# Manual do Usuário (Aluno)

Guia para quem usa o app: questionário inicial, cadastro, compra e acesso às aulas.

> O aluno acessa pelo link do app (`/app/{appId}`) ou pelo site principal (`/`).

---

## 1. Chegada (quiz)

1. O aluno abre o link do app → cai no **questionário** ("O que você espera do app?")
2. Responde as perguntas (botão **Próxima / Ver resultado**)
3. Se já tiver sessão, vai direto para a **Home**; se não, vai para a tela de **login**

## 2. Criar conta

1. Na tela "Acesse o app", clique em **"Criar conta"**
2. **Passo 1 — Dados**:
   - **Nome completo**, **Sexo**, **E-mail**, **Data de nascimento**, **WhatsApp** (+55 + DDD + número)
   - Clique em **Continuar**
3. **Passo 2 — Conta**:
   - **Senha** (mín. 6 caracteres) e **Confirmar senha**
   - Clique em **"Criar conta"**

## 3. Verificar o e-mail

1. O app mostra a tela **"Verifique seu e-mail"**
2. O aluno abre a caixa de entrada (e o **spam/promoções**) e clica no **link de confirmação**
3. Volta ao app e clica em **"Já verifiquei — fazer login"**
4. Esqueceu / não recebeu? Use **"Reenviar e-mail de verificação"**

## 4. Entrar

1. Na tela de login, escolha a aba:
   - **"E-mail + senha"** (recomendada) → e-mail e senha criados no cadastro
   - **"E-mail simples"** (acesso rápido) → basta o e-mail, telefone opcional
2. Clique em **Entrar** → vai para a **Home**

> Se digitar a senha errada: "E-mail ou senha incorretos. Verifique seus dados ou crie uma conta."

## 5. Trocar ou recuperar a senha

- **Trocar senha**: no menu lateral do app, **"Alterar senha"** → informe a nova senha (mín. 6) e salve. Funciona para quem usa **e-mail + senha** (quem entra só por "e-mail simples" precisa logar com senha antes)
- **Esqueci a senha**: no login, aba "E-mail + senha" → **"Esqueci minha senha"** → informe o e-mail. Chegará um link de recuperação; ao abrir, o app pede a nova senha
- Se o e-mail de recuperação não chegar, confira spam/promoções

## 6. Home e Loja

- No topo, **banners** de divulgação
- **Seções** com os produtos (cursos/assinaturas), organizados em vitrines
- Toque num produto para ver a página dele (descrição, preço e botão de compra)

## 7. Comprar / Assinar

1. Na página do produto ou na home, clique em **"Comprar por R$ X"** ou **"Assinar por R$ X/mês"**
2. Abre uma **janela (bottom sheet)** com o resumo e o botão grande de pagamento
3. O aluno é levado ao **Stripe Checkout**: preenche e-mail e dados do cartão
   - **Cartão de teste:** `4242 4242 4242 4242`, validade futura, CVC qualquer
4. Após pagar → página **"Pagamento aprovado"**
5. O acesso é **liberado automaticamente** (o sistema confirma o pagamento e registra no app)

## 8. Acessar as aulas e baixar conteúdo

1. Na Home, toque no produto comprado para abrir a página do curso
2. Veja a lista de **módulos e aulas**
3. Ao abrir uma aula:
   - **Vídeo (MP4)** → player com botão de **download**
   - **Vídeo (HLS .m3u8 / vturb)** → player com **download** do arquivo de mídia
   - **Áudio** → player com **download**
   - **PDF** → visualiza na tela, com botão **"Baixar PDF"** (e ícone de download no canto)

> Se um arquivo não abrir logo após desbloquear, **recarregue a página** uma vez antes de reportar.

## 9. Navegação (menu inferior)

Pela barra inferior o aluno acessa:

- **Loja** — produtos à venda
- **Comunidade** — publicações da comunidade
- **Feed** — novidades e conteúdos
- **Salvos** — aulas/módulos salvos
- **Pesquisar** — busca por produto, módulo e aula
- **Blog** — artigos
- **Profissionais** — diretório (e cadastro de profissional, se integrante premium)
- **IMC** — calculadora de IMC com classificação
- **Instalar o app** — instala como aplicativo no celular (PWA)

## 10. Instalar o app no celular

1. Entre no app pelo navegador do celular
2. Abra a página **/instalar**
3. Siga o passo a passo para **Adicionar à tela inicial** (Android) ou **Compartilhar → Adicionar à tela de início** (iPhone)
4. Pronto: o app abre como um aplicativo de verdade

## 11. Problemas comuns (aluno)

| Problema | Solução |
|---|---|
| Não recebeu o e-mail de verificação | Cheque spam/promoções; use "Reenviar e-mail de verificação" |
| Link do e-mail não funciona / volta para a home | Peça ao administrador para conferir a configuração de e-mail |
| Erro ao pagar | Confirme os dados do cartão; em teste, o site precisa estar em **modo teste** |
| Comprei, o produto perdeu o cadeado, mas ao abrir volta para a Home | Atualize a página; se persistir, reporte ao administrador |
| Cadeado fechado na home mesmo depois de comprar (após refazer login) | Problema de cadastro duplicado — reporte ao administrador |
| Aula/PDF não abre depois do pagamento | Recarregue a página; se persistir, reporte o texto do erro ao administrador |
| PDF dá "Não foi possível renderizar o PDF" ou download com `NoSuchKey` (404) | O arquivo foi removido do servidor — reporte ao administrador para reenviar |
| Vídeo não toca | Confirme que o produto foi comprado e atualize a página; se persistir, reporte ao administrador |
| Não consigo baixar uma aula | Verifique se o produto foi comprado (download é liberado após compra) |
