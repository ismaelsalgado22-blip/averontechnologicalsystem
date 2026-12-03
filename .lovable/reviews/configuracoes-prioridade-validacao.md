# Configurações e laudos — etapa validada

## Alterações
- Definições persistentes de campos personalizados separadas por conta e módulo, inicialmente em Clientes e Laudos.
- Tipos texto, texto longo, número, data e e-mail; obrigatoriedade, visibilidade, nome e ordem editáveis por administradores.
- Campos integrados à criação/edição e visualização de Clientes e Laudos; campos visíveis e preenchidos incluídos no PDF do laudo.
- Valores ocultos preservados no banco. Validação também no salvamento do banco; registros antigos podem manter vazio um campo tornado obrigatório depois.
- PDF do laudo inclui CPF/CNPJ e todas as partes do endereço disponíveis, sem linhas vazias e sem seções vazias.
- Correção da numeração de documentos: a emissão falhava porque contas distintas geravam o mesmo número sujeito a unicidade global. O gerador agora evita colisões com bloqueio transacional e mantém documentos anteriores.

## Evidências
- Nove testes automáticos passaram, incluindo documento/endereço, valores vazios/parciais e laudo extenso multipágina.
- Com a conta do solicitante: laudo parcial salvo com cliente existente, PDF aberto e baixado; texto do arquivo confirmou endereço completo e ausência de inspeção/medições vazias.
- Laudos temporários da verificação removidos pela interface.
- Configurações verificadas em computador e celular; sem transbordamento horizontal observado.
- Conta Administrativo impedida de cadastrar configuração por chamada direta; consulta de Clientes e Laudos de outros proprietários retornou vazia.
- Nenhum erro de execução observado no teste final; compilação automática sem erros.
- Nenhuma chave privada reconhecida pelos padrões examinados nos arquivos rastreados. O arquivo de variáveis está rastreado, mas a chave identificada é pública; isso não é auditoria completa de todo o histórico.

## Não concluído
- Criação/edição/ocultação/reordenação de campos pela interface ainda precisa de teste com uma conta administradora autorizada. A conta do solicitante é Administrativo; seu papel não foi alterado para viabilizar testes.
- Configurações dos demais módulos, personalização de campos nativos, filtros personalizados e permissões granulares por ação ainda não foram implementadas.
- Cadastro persistente de categorias de Serviços ainda pendente.
- Regressão completa dos fluxos de orçamento, OS, estoque e financeiro ainda pendente; só a emissão de laudo foi repetida após corrigir a numeração.
- Formulários de laudo completo e quase vazio ainda não foram exercitados pela interface; os testes de conteúdo e paginação não substituem esses fluxos.
- Alterações não publicadas nesta etapa; cobrança continua manual e isolamento da equipe continua por proprietário.