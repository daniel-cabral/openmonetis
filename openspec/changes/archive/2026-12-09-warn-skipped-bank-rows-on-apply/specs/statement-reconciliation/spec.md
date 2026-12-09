## ADDED Requirements

### Requirement: Confirmação ao aplicar com linhas puladas
Ao clicar em "Aplicar", se ao menos uma linha do balde "Só no banco" estiver em "Pular" e o valor
previsto da barra fixa for diferente do valor do arquivo (saldo final do extrato ou total da
fatura), o sistema SHALL abrir uma confirmação em vez de aplicar. A confirmação SHALL informar
quantas linhas não serão criadas, listar as cinco primeiras com data, descrição e valor com sinal
(e "e mais N" quando houver mais), e informar a diferença resultante e se o app ficará acima ou
abaixo do arquivo. A confirmação SHALL oferecer "Voltar e revisar", que fecha sem gravar nada;
"Aplicar mesmo assim", que aplica as decisões atuais; e "Criar todas e aplicar", que muda para
"Criar" todas as linhas do balde que estão em "Pular", preservando as demais decisões, e aplica.
O sistema MUST NOT abrir a confirmação quando o valor previsto bate com o do arquivo, quando
nenhuma linha "Só no banco" está em "Pular", ou quando o valor do arquivo não está disponível.
O padrão de cada linha "Só no banco" SHALL continuar sendo "Pular".

#### Scenario: Linhas puladas e saldo diferente
- **WHEN** a revisão tem 9 linhas "Só no banco" em "Pular", o saldo previsto é R$ 3.902,63, o saldo final do extrato é R$ 2.699,62 e o usuário clica em "Aplicar"
- **THEN** nada é gravado e abre a confirmação dizendo que 9 linhas não serão criadas e que o app ficará R$ 1.203,01 acima do extrato, listando 5 linhas e "e mais 4"

#### Scenario: Voltar e revisar
- **WHEN** a confirmação está aberta e o usuário escolhe "Voltar e revisar"
- **THEN** a confirmação fecha, nada é gravado e as decisões da revisão continuam como estavam

#### Scenario: Aplicar mesmo assim
- **WHEN** a confirmação está aberta e o usuário escolhe "Aplicar mesmo assim"
- **THEN** a aplicação roda com as decisões atuais e as linhas em "Pular" não geram lançamento

#### Scenario: Criar todas e aplicar
- **WHEN** a confirmação está aberta, uma linha "Só no banco" está em "Vincular", outra em "Ignorar" e 9 em "Pular", e o usuário escolhe "Criar todas e aplicar"
- **THEN** as 9 linhas passam a "Criar", a de "Vincular" e a de "Ignorar" ficam como estavam, e a aplicação roda com essas decisões

#### Scenario: Saldo bate
- **WHEN** há linhas "Só no banco" em "Pular" mas o valor previsto é igual ao do arquivo e o usuário clica em "Aplicar"
- **THEN** a aplicação roda direto, sem confirmação

#### Scenario: Nenhuma linha pulada
- **WHEN** nenhuma linha "Só no banco" está em "Pular", o valor previsto difere do arquivo e o usuário clica em "Aplicar"
- **THEN** a aplicação roda direto, sem confirmação

#### Scenario: Valor do arquivo indisponível
- **WHEN** a barra não tem o valor do arquivo (texto de indisponível) e há linhas em "Pular"
- **THEN** a aplicação roda direto, sem confirmação
