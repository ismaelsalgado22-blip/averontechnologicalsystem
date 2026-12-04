# Roadmap

## Personalização de todos os módulos
- [ ] Campos personalizados e configuração dos campos nativos, preservando dados ocultos e validação no banco.
- [ ] Listas com colunas configuráveis, ordenação e filtros persistentes por usuário.
- [ ] PDFs com informações selecionáveis e textos padrão por módulo.
- [ ] Permissões por usuário, módulo e ação, verificadas no banco sem compartilhar registros.
- [ ] Verificar configuração, salvamento, leitura e bloqueios com testes e sessão autorizada.

## Prioridades do documento de configurações
- [x] Disponibilizar edição completa em Orçamentos, Garantias e Financeiro.
- [ ] Validar o salvamento dessas três edições pela interface: a autorização para criar uma conta de teste foi recusada.
- [x] Estrutura persistente de campos personalizados integrada a criação/edição de Clientes e Laudos e ao PDF do laudo.
- [ ] Validar criação, edição, ocultação e reordenação de campos pela interface: depende de sessão autorizada de administrador; conta do solicitante é Administrativo.
- [ ] Expandir configurações aos demais módulos, campos nativos, filtros e outros PDFs.
- [x] Corrigir laudo PDF: documento e endereço completos, remover valores/seções vazias; download real parcial e teste automatizado multipágina passaram.
- [ ] Validar PDF real com formulário completo e quase vazio; apenas formulário parcial foi exercitado nesta etapa.
- [ ] Categorias persistentes de Serviços com edição, ativação e ordenação.
- [ ] Permissões por ação e módulo: manter técnicos e administrativos restritos aos próprios registros, conforme resposta confirmada.
- [ ] Regressão de orçamento, OS, agenda, estoque, financeiro e registros antigos.
- [x] Verificar padrões de chaves privadas nos arquivos rastreados e variáveis locais: nenhuma encontrada nos padrões examinados; chave de acesso local é pública.
- [x] Corrigir colisão de numeração entre contas e validar emissão real de laudo após a correção.
- [x] Confirmar que Administrativo não cria campos por chamada direta e não lê Clientes/Laudos de outras contas.

## Evolução profissional solicitada
- [x] Validar integração de agendamento sem cadastro ao painel: criar, consultar e excluir pela interface.
- [x] Corrigir próximos atendimentos, mês local, garantias futuras e tratamento de erro no painel.
- [x] Executar quatro testes de regras do painel e verificar computador/celular.
- [ ] Auditar módulos, autenticação, permissões, documentos e integrações.
- [ ] Corrigir falhas de segurança e integridade confirmadas sem apagar dados.
- [ ] Central de notificações com histórico, leitura, preferências individuais e sons por evento.
- [ ] Atualizações entre telas, indicadores reais e filtros por período.
- [ ] Validar formulários, navegação, desempenho e principais fluxos em computador e celular.
- [ ] Notificações push: depende de serviço externo configurado e permissões do navegador.
- [x] Ler resultado da análise aprofundada: nenhuma ocorrência na versão examinada; parte dos resultados não cobre alterações posteriores.
- [ ] Entregar relatório objetivo de resultados e limitações verificadas.

## Concluído
- [x] Atalho de Configurações no topo de todas as abas; abertura validada com sessão real no celular e computador, sem alterar permissões.
- [x] Marca do sistema apenas "Averon" (sem "Refrigeração")
- [x] Apresentação do app voltada a empresas de prestação de serviços
- [x] Valor total manual em ordens de serviço e orçamentos; itens editáveis ao editar uma OS
- [x] Visualizador de documentos dentro do sistema, com baixar e abrir em nova aba
- [x] Logomarca e dados da empresa de cada cliente no topo dos documentos
- [x] Problema relatado editável e visível na agenda, incluindo ordens agendadas
- [x] Campo correto “Problema relatado” preenchível, editável e sempre visível na agenda com e sem cadastro
