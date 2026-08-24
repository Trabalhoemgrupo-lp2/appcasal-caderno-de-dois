# Ativação do Spotify OAuth

O botão **Entrar no Spotify** já inicia a autorização no Caderno de Dois e retorna ao domínio público `https://appcasal-kzzvckwa.manus.space`. Se o Supabase informar que o provedor não está habilitado, a configuração abaixo é obrigatória.

## Credenciais e callback

1. No [Spotify Developer Dashboard](https://developer.spotify.com/dashboard/), crie ou abra um aplicativo Spotify.
2. Em **Redirect URIs**, adicione exatamente:

```text
https://fysieyzyejnqosovgeyb.supabase.co/auth/v1/callback
```

3. Salve e copie o **Client ID** e o **Client Secret**. Nunca envie o segredo pelo chat ou registre-o no código.
4. No Supabase, abra **Authentication → Sign In / Providers → Spotify**, habilite **Spotify Enabled**, preencha os dois campos e salve.
5. Na mesma tela, em **User Signups**, habilite **Allow manual linking** e salve. O Caderno usa a vinculação manual de identidade para acrescentar o Spotify à sessão que já está autenticada, sem transformar esse login em uma nova conta no aplicativo.
6. Em **Authentication → URL Configuration**, mantenha `https://appcasal-kzzvckwa.manus.space` como Site URL e como Redirect URL permitido.

O callback do provedor precisa ser o endpoint do **Supabase**, enquanto o `redirectTo` usado pelo aplicativo precisa estar na lista de URLs permitidas do Supabase. Essa separação impede que o login retorne para uma origem não autorizada.

## Validação

Após salvar, entre no Caderno de Dois com uma conta real, abra **Música** e toque em **Entrar no Spotify**. A autorização deve abrir o Spotify e retornar à Sala Spotify no domínio público.

## Verificação de 21 de agosto de 2026

O painel do projeto **meu casal** indica que o provedor **Spotify está habilitado**, as credenciais da aplicação estão configuradas e **Allow manual linking** está ativo. Esses valores não são registrados neste repositório nem devem ser enviados pelo chat. Resta apenas a autorização real de uma conta Spotify pelo fluxo **Música → Entrar no Spotify**.

## Fontes oficiais

- [Supabase: Login com Spotify](https://supabase.com/docs/guides/auth/social-login/auth-spotify)
- [Supabase: Redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls)
