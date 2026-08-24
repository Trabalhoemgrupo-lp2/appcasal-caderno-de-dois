# appCasal Web

Esta é a versão web responsiva do appCasal. Ela foi construída como um frontend React estático, com estética **Caderno de Dois**, e usa o Supabase como fonte de autenticação, dados do feed e chat em tempo real.

Consulte também o [guia de segurança e privacidade](docs/seguranca-e-privacidade.md) para os controles implementados, dados que só saem do app mediante escolha e recomendações de uso seguro.

## Experiência incluída

| Área | Comportamento na web |
|---|---|
| Login e cadastro | Usa Supabase Auth quando as variáveis públicas estiverem configuradas. |
| Feed privado | Carrega e cria registros na tabela `posts`, sempre filtrados pelo `couple_id` e pelas políticas RLS. |
| Chat | Carrega histórico de `messages` e assina novos inserts por Supabase Realtime. |
| Calendário compartilhado | Cria, lista e conclui planos na tabela `plans`, organizados por data e sincronizados em tempo real entre os membros do casal. |
| Avisos do casal | Ao criar uma tarefa ou iniciar/pausar a localização, o banco avisa apenas o outro membro do casal. A central marca leituras e pode mostrar alerta do navegador quando a aplicação está em segundo plano. |
| Rituais do casal | Reúne mêsversário no dia 23, aniversário de namoro em 23/06, datas especiais em 12/01 e 21/08, contador configurável, humor diário, desejos e presentes desejados. |
| Mapa afetivo | Cada pessoa escolhe se deseja enviar a posição atual. O mapa usa fotos de perfil privadas como marcadores, permite guardar, editar ou remover lugares e os organiza por encontros, viagens e favoritos. |
| Fotos no feed | Valida imagens JPG, PNG ou WebP de até 5 MB, envia ao bucket privado `memory-photos` e exibe URLs assinadas temporárias. |
| Convite do parceiro | Cria um link privado de uso único, válido por sete dias, para o parceiro entrar no casal usando as funções seguras do banco. |
| Prévia | Acesse `/?preview=1` ou clique em **Explorar a prévia** na tela de login para testar feed, chat, fotos, planos e convite localmente, sem credenciais. |

## Configuração do Supabase

Execute as migrations do diretório `supabase/migrations/` **na ordem indicada** no SQL Editor do mesmo projeto Supabase. Elas criam o espaço privado do casal, os recursos compartilhados, os avisos e os rituais afetivos.

| Ordem | Arquivo | Resultado |
|---:|---|---|
| 1 | `0001_appcasal.sql` | Cria `profiles`, `couples`, `couple_members`, `posts` e `messages`, com RLS e Realtime para chat. |
| 2 | `0002_shared_plans_media_invites.sql` | Cria `plans` e `partner_invites`, ajusta posts para fotos, habilita Realtime de planos e configura o bucket privado `memory-photos`. |
| 3 | `0003_plan_notifications.sql` | Cria `notifications`, as políticas de leitura por destinatário e o gatilho que alerta o parceiro ao inserir um plano. |
| 4 | `0004_couple_rituals.sql` | Cria configurações do casal, marcos recorrentes, humor diário, desejos e presentes desejados, todos protegidos por RLS e sincronizados em tempo real. |
| 5 | `0005_couple_locations.sql` | Cria a posição atual de cada membro, com RLS por casal, Realtime e regras que removem coordenadas quando o compartilhamento é pausado. |
| 6 | `0006_location_alerts_and_places.sql` | Amplia os avisos de localização e cria `favorite_places`, com RLS, Realtime e dados compartilhados apenas pelo casal. |
| 7 | `0007_map_places_categories_and_avatars.sql` | Adiciona categorias aos lugares, proteção de autoria durante edições e o bucket privado `profile-avatars`, com acesso limitado ao casal. |
| 8 | `0008_background_proximity_preferences.sql` | Cria preferências individuais e privadas por lugar para lembretes de proximidade, incluindo ativação, raio e mensagem opcional, sem guardar trajetos ou eventos de chegada. |
| 9 | `0009_couple_music_rooms.sql` | Cria a Sala Spotify e a fila afetiva do casal com RLS e Realtime, guardando somente links e metadados escolhidos pelo casal — nunca senhas, tokens, dispositivos ou dados de Wi‑Fi. |

Depois, registre apenas as duas variáveis públicas abaixo na área de configurações do projeto antes da publicação:

```bash
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sua_chave_publishable_ou_anon
```

> **Nunca** use uma chave `service_role` no navegador. A proteção do conteúdo privado deve permanecer nas políticas de Row Level Security do Supabase.

No painel do Supabase, também inclua o domínio publicado da aplicação na lista de **Redirect URLs** da autenticação. Assim, os links de confirmação de e-mail retornarão corretamente para a versão web.

### Uso dos novos fluxos

O primeiro usuário cadastrado pode abrir **Mais** e criar um convite. Essa ação cria o casal caso ele ainda não exista, gera um código de uso único e expira o convite após sete dias. O parceiro deve se cadastrar ou entrar, abrir o link recebido e aceitar o código. Somente após a aceitação os dois passam a visualizar as mesmas memórias, planos e mensagens.

Fotos não são públicas. Cada arquivo é salvo em um caminho iniciado pelo `couple_id`, e as políticas do bucket verificam se o usuário autenticado pertence àquele casal. O frontend gera uma URL assinada temporária apenas para renderizar a imagem dentro da sessão autorizada.

### Avisos e rituais do casal

Depois de executar as migrations 3 e 4, o aplicativo abre uma central de avisos no ícone de sino. Uma nova tarefa inserida por uma pessoa cria um aviso somente para a outra; quando o navegador está em segundo plano e a permissão foi concedida, o mesmo aviso também pode aparecer como notificação do sistema.

> O alerta do navegador depende de o aplicativo estar aberto em uma sessão autenticada. Notificações entregues com o navegador fechado exigem uma infraestrutura adicional de *push notifications*, que não faz parte desta versão estática.

O ícone de coração abre os **Rituais do casal**. Nele, a data de início alimenta a contagem de tempo juntos, enquanto os lembretes de 23/06, dia 23 de cada mês, 12/01 e 21/08 são exibidos como próximos capítulos. Cada pessoa pode registrar seu humor uma vez por dia e guardar desejos ou ideias de presentes; as regras do banco permitem leitura apenas aos dois membros do mesmo casal.

### Localização voluntária e mapa afetivo

Após executar as migrations 5, 6 e 7, o ícone de marcador abre o **Mapa afetivo**. A pessoa decide quando iniciar o compartilhamento, e o navegador solicita a autorização antes de enviar a primeira coordenada. Enquanto estiver ligado, o aplicativo atualiza apenas a posição mais recente em intervalos mínimos de um minuto; não há tabela de trajetos ou histórico de deslocamentos.

Ao iniciar ou pausar, a outra pessoa recebe um aviso visual na central do caderno e, se a permissão estiver concedida, no navegador em segundo plano. Pausar ou sair encerra a observação e remove as coordenadas armazenadas. Cada pessoa pode enviar uma foto JPG, PNG ou WebP de até 3 MB: o arquivo fica no bucket privado `profile-avatars` e vira o marcador circular no mapa; na ausência de foto, o aplicativo usa a inicial do nome.

Os lugares podem ser classificados em **Encontros**, **Viagens** e **Favoritos**. Qualquer membro do casal pode filtrar, editar ou remover um lugar compartilhado. A atualização preserva quem criou o marco originalmente, e as regras RLS continuam exigindo que a ação aconteça dentro do mesmo casal.

### Lembretes de proximidade

Depois de executar a migration 8, cada pessoa pode ativar lembretes privados para os lugares que desejar, escolher um raio entre 50 e 1.000 metros e escrever uma mensagem afetiva. No navegador, a checagem funciona somente enquanto o Caderno de Dois estiver aberto e a localização estiver autorizada; ela não grava rotas, posições extras nem um histórico de chegadas.

Para avisos com o aplicativo fechado, use o cliente móvel em `/home/ubuntu/work/app_namoro_supabase`. Ele registra regiões nativas no aparelho, solicita a permissão de localização em segundo plano e dispara uma notificação local ao entrar em um lugar escolhido. A plataforma limita o número de regiões ativas — o cliente considera até 20 no iOS e até 100 no Android — e o usuário pode desligar cada lembrete a qualquer momento.

> O geofencing deve ser testado em um aparelho físico, com a permissão de localização **sempre** autorizada e as notificações habilitadas. O sistema operacional pode atrasar ou limitar eventos para proteger bateria e privacidade; a experiência não deve ser usada como recurso de emergência ou segurança pessoal.

### Sala Spotify

Após executar a migration 9, a área **Sala Spotify** permite criar uma sala privada, colar o link de um Spotify Jam e compartilhar o QR ou o endereço apenas com o parceiro. As duas pessoas também podem guardar referências de faixas e pequenos bilhetes na fila afetiva. O appCasal não acessa senhas, tokens, aparelhos conectados, endereços IP ou a rede Wi‑Fi: a descoberta local, a entrada no Jam e a sincronização do áudio acontecem dentro do aplicativo Spotify.

> Para criar ou ouvir um Jam remoto, o Spotify informa que são necessárias contas Premium. O link deve ser criado no Spotify e depois colado no Caderno de Dois; ele pode ser removido a qualquer momento, encerrando o convite visível no casal.

## Responsividade

Em telas grandes, a experiência trabalha em três ritmos: trilho de identidade/navegação, coluna central de memória e coluna de contexto do casal. Em telas menores, o trilho vira menu lateral e a navegação principal passa para uma barra inferior fixa. O conteúdo de feed, chat, calendário e convite mantém dimensões de toque confortáveis no celular.

## Publicação

Após preencher as variáveis públicas, valide localmente com:

```bash
pnpm check
pnpm build
```

Em seguida, crie um checkpoint do projeto e use o botão **Publish** na interface de gerenciamento. A publicação serve somente o frontend; autenticação, banco, arquivos e Realtime continuam operando no Supabase.
