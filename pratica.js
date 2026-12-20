// Cada alternativa descreve o que mudou e a consequência na simulação local.
const cenarios=`
Qual é a próxima etapa do relatório?|Pedido novo>Definir intenção>O que a equipe precisa conseguir fazer com o arquivo?|Código pronto>Testar a saída>Compare o arquivo gerado com as condições de aceite.|Em uso>Observar erros>Uma falha da planilha pode dar origem ao próximo pedido.
Chegam quatro versões por rodada. Quantas saem da revisão?|1 revisão>+3 na fila>Quatro entradas menos uma saída deixam três versões extras esperando.|3 revisões>+1 na fila>Aumentar a capacidade reduz o acúmulo, mas a fila ainda cresce.|4 revisões>Fila estável>O fluxo se equilibra. Uma fila anterior ainda pode existir.
A intenção explica a necessidade?|“Arrume!”>Falta o problema>Quem está tentando fazer o quê?|“Não importamos dias vazios”>Problema identificado>Inclua na intenção a necessidade de importar a planilha sem atividade.
Quantas linhas deve ter o CSV com cabeçalho obrigatório?|0 itens>1 linha>Resta apenas a linha data,equipe,acao.|1 item>2 linhas>O primeiro registro vai abaixo dos nomes.|4 itens>5 linhas>Some uma linha de cabeçalho ao total de registros.
Quando você criou o teste de regressão?|Antes de corrigir>O teste falha>Guarde a saída inicial. Ela mostra que o teste detecta o defeito.|Depois de corrigir>O teste passa>Rode também na versão antiga. Sem isso, o teste pode passar nas duas.
A, B e C estão em andamento. O que muda a contagem?|Mais 3 agentes em B>WIP = 3>As pessoas mudaram. Os pedidos continuam A, B e C.|C espera revisão>WIP = 3>Esperar revisão não fecha C.|C foi fechado>WIP = 2>Restam os pedidos A e B.|Novo pedido D iniciado>WIP = 4>Agora temos quatro pedidos abertos. Cada opção parte da fila original.
Qual foi a alteração de uma linha?|Corrigir legenda>Conferir a tela>O texto mudou. Veja se ainda cabe e orienta a ação correta.|Liberar escrita>Testar acesso>Uma única linha pode ampliar permissões. Tente escrever com uma conta que deveria ser recusada.
Qual separação você precisa?|Duas cópias de trabalho>Worktrees>Edite o exportador em uma pasta e a documentação na outra.|Revisão independente>Subagente>Delegue a revisão e identifique o commit que ele deve testar.
O primeiro critério já passou. Como ficou o segundo?|Sem recibo>Aguardar AC-2>O CI verde cobre somente AC-1 neste exemplo.|Arquivo sem nomes>AC-2 falhou>Há evidência de que faltou o cabeçalho.|Só o cabeçalho>AC-2 passou>Registre o recibo no candidato correto e confira as demais políticas.
O único recibo é da versão 2. Qual versão será revisada?|Versão 2>Identidade confere>O recibo pertence ao candidato. Confira também o critério e o resultado.|Versão 3>Nova verificação>O recibo da versão 2 continua histórico, mas a versão 3 precisa de evidência própria.
De onde veio o CSV que passou?|Digitado à mão>Verificador exercitado>O exportador pode continuar produzindo zero bytes.|Gerado pelo candidato>Saída do produto testada>Guarde a versão, a entrada e o arquivo para reproduzir o ensaio.
Como distinguir o exportador 5 do 8?|Com dois itens>Ambos passam>A primeira iteração permite escrever o cabeçalho mesmo no código antigo.|Com zero itens>5 falha · 8 passa>Sem iteração, só o programa que escreve antes do laço produz o cabeçalho.
Qual amostra foi enviada para AC-2 da versão 3?|Cabeçalho + 1 linha>Recibo · código 1>A checagem falhou porque a amostra deveria conter zero registros.|Só cabeçalho>Recibo · código 0>O teste da amostra passou e deve deixar um novo registro.
Qual fonte está disponível para o agente?|Só OpenRAG>Conhece a regra>É possível explicar o teste. O estado atual segue desconhecido.|Só CLI>Conhece o estado>O registro revela a pendência. Consulte o manual para explicar o procedimento.|Ambos>Regra + estado>O manual orienta o teste e a CLI mostra se o candidato possui recibo.
O que a consulta devolveu?|Sem recibo>Pendente>A consulta funcionou. Falta a evidência.|Recibo negativo>Falha>Há um resultado registrado. Examine a saída do teste.|Sem conexão>Inconclusivo>O estado atual não pôde ser lido.
Que evidência chegou ao portão da versão 3?|Só AC-1>Bloqueada>Ainda falta AC-2.|AC-2 da versão 2>Bloqueada>O segundo recibo é de outro candidato.|Ambos da versão 3>Revisão humana>Com políticas atendidas e os dois resultados positivos, a pessoa responsável já pode revisar.
Onde o revisor repetiu o teste?|Na pasta do autor>Pode haver arquivo extra>Uma dependência local pode mascarar o problema.|Em cópia limpa>Resultado reproduzível>Se o mesmo teste passar com todos os arquivos do commit, registre a versão e a saída.
O que aconteceu na esteira de entrega?|Teste falhou>Parar antes do deploy>Corrija o defeito e gere outra versão.|CI verde, sem autorização>Aguardar decisão>O resultado não concede permissão de implantação.|CI e destino aprovados>Instalar a versão>Use o pacote verificado e confira qual versão ficou ativa.
O limite combinado é quatro falhas por hora. Qual foi a leitura?|3 falhas>Dentro da faixa>Continue observando o comportamento.|6 falhas>Investigar>Confira a versão, o horário e o impacto. Só reverta se o plano permitir.
Compare dez casos com a referência de um erro manual.|0 erros>Qualidade melhor na amostra>Confira também tempo e custo. Repita com outros casos antes de ampliar o acesso.|3 erros>Dois erros adicionais>Pause a expansão e examine as divergências mesmo se o agente for mais rápido.
Que tipo de trabalho chegou ao Eve?|Consulta simples>Agente verificador>Uma ferramenta pode ler o estado sem mobilizar toda a equipe.|Corrigir e revisar>Foreman coordena>A triagem e as estações seguintes recebem tarefas distintas.
O modelo pediu uma consulta. Qual evento chegou?|Só a proposta>Sem evidência>O harness ainda precisa executar uma ferramenta permitida.|Retorno da CLI>Resposta fundamentada>O modelo recebe o resultado e explica o que está pendente.
A etiqueta foi colocada por quem?|Conta autorizada>Abrir sessão>O canal identifica a origem e encaminha o pedido.|Visitante sem acesso>Recusar entrada>A mesma etiqueta não confere acesso por si só.
O que a conexão MCP expõe?|Somente busca>Localizar o manual>A operação disponível retorna documentos.|Sem busca>Não há como pesquisar>Descobrir a conexão não significa que ela ofereça a ferramenta necessária.
A pessoa afirma que passou. O que diz a ferramenta?|AC-2 pendente>Falta recibo>A instrução manda conferir a fonte. O relato não substitui o registro.|ID proibido>Consulta recusada>A função valida o acesso mesmo que a mensagem insista.
Qual procedimento carregar agora?|Descrever o PR>Guia de escrita>Explique o efeito da correção na importação.|Revisar o código>Guia de revisão>Compare intenção, risco e resultado do teste.
Uma nova execução começou. Qual sessão ela recebeu?|Mesmo ID A>Histórico de A>A conversa pode continuar. Leia novamente o estado da entrega.|Outro ID B>Outra conversa>Uma execução em B não recupera automaticamente as mensagens de A.
Quantos turnos há nesta sessão?|1 pedido e 2 ferramentas>1 turno>As duas chamadas ajudam a responder ao mesmo pedido.|2 pedidos e 2 ferramentas>2 turnos>O segundo pedido iniciou outro turno, independentemente das ferramentas.
O passo 2 está salvo. A mensagem do passo 3 já saiu?|Entrega confirmada>Não reenviar>Retome com a confirmação para evitar uma duplicata.|Não foi enviada>Executar uma vez>O último ponto salvo não executa o envio por conta própria.|Situação desconhecida>Consultar o destino>Confira o identificador da operação antes de tentar outra vez.
Qual é o último evento da busca 42?|Iniciada>Resultado pendente>Aceitar o pedido ainda não diz o que foi encontrado.|Em execução>Aguardar retorno>O trabalho continua. Não cite uma fonte que ainda não chegou.|Retorno do manual v2>Trecho disponível>Abra a passagem para ver se cobre o caso.|Erro de conexão>Sem evidência>Relate o erro de busca. Não conclua que o documento inexiste.
A sessão guardou o candidato 3. O que a CLI mostra agora?|Candidato 3>Seleção atual>Compare o recibo com o candidato 3.|Candidato 4>Seleção antiga>Atualize o candidato antes de dar um parecer.
Quem deve receber a preferência de parecer curto?|Só Ana>Memória pessoal>Uma nova sessão de Ana pode recuperar a preferência dela.|Toda a equipe>Memória do projeto>Use o escopo compartilhado apenas para convenções comuns.
Qual identificador entrou na função?|42>Formato inválido>O esquema deste exemplo requer o prefixo DEMO-.|DEMO-99>Sem permissão>O formato passa, mas a lista autorizada só contém DEMO-42.|DEMO-42>Consultar a CLI>Formato e escopo passaram. A ferramenta pode ler o estado.
Que relato chegou à triagem?|Como exportar?>Responder>A dúvida pode ser resolvida com o guia.|Quebrou!>Pedir detalhes>Peça entrada, saída e versão para reproduzir.|Repetição de #42>Vincular duplicata>Concentre as evidências no registro existente.|Falha nova reproduzida>Corrigir e revisar>O analista demonstra o defeito, o implementador corrige e o revisor repete o teste.
O contrato pede uma versão numérica e um sucesso lógico.|Só sucesso>Campo ausente>Sem versão, a próxima estação não sabe qual candidato foi testado.|Versão “três”>Tipo inválido>O campo pede um número, não texto.|Versão 3 e true>Formato válido>O contrato foi atendido. Confira o recibo para validar o conteúdo.
Como localizar a saída exata?|Nome relatorio.csv>Pode ser ambíguo>Várias versões podem gerar o mesmo nome.|ID 42 no registro>Artefato associado>Abra o arquivo desse registro e confira a origem e a versão.
O que a sandbox montou para escrita?|Só a cópia>Original preservado>A alteração fica nos arquivos da experiência.|Pasta original>Risco de alterar o produto>Revise os volumes montados antes de executar a edição.
A autorização vale para v8 no alvo A. O que foi solicitado?|v8 no A>Escopo confere>Revalide os demais requisitos antes de executar.|v9 no A>Versão diferente>A autorização anterior não cobre o novo pacote.|v8 no B>Destino diferente>O destino também faz parte da decisão.
Em sequência, o modelo leva 2 s. Quanto dura a busca?|8 s>Total de 10 s>A busca ocupa oito décimos da duração total.|3 s>Total de 5 s>Reduzir a busca em cinco segundos reduz o total pelo mesmo valor.|1 s>Total de 3 s>Agora o modelo consome a maior parcela do tempo.
Um pedido gerou início e conclusão. Que eventos o hook conta?|Ambos>Contador = 2>Você mediu eventos em vez de consultas concluídas.|Só conclusão>Contador = 1>O evento final acrescentou uma única consulta ao total.
Que condição deve iniciar o trabalho?|Toda manhã às 9 h>Agendamento>Confira o fuso da tarefa e o horário da última execução.|Depois de uma consulta>Hook>Escolha o evento de conclusão para contar somente operações terminadas.
O teste espera que o ID inválido seja recusado.|Função recusou>Teste passou>O comportamento observado corresponde ao esperado.|Função aceitou>Teste falhou>A entrada proibida foi aceita. Revise a validação.
O parecer correto era “bloqueada”. Como o agente chegou até ele?|Adivinhou sem consulta>Eval falhou>Esta avaliação exige a consulta ao candidato além do veredito.|Leu o recibo correto>Eval passou>A versão, a ferramenta e a conclusão conferem com o cenário.
A ferramenta depende de um arquivo da máquina. Onde ela rodou?|Ambiente local>Arquivo encontrado>O teste local confirma o acesso a essa cópia.|Servidor sem cópia>Consulta indisponível>Configure a fonte de dados no destino e repita o teste.
Que contexto chegou ao modelo?|Só a pergunta>Regra desconhecida>Sem acesso ao manual, o agente não deveria presumir o formato interno.|Manual v2>Resposta com fonte>O trecho permite explicar por que zero itens ainda exigem cabeçalho.
O PDF tem três colunas. O que saiu da extração?|Duas colunas>Revisar a extração>A busca pode omitir parte da tabela. Confira a leitura da imagem.|Três colunas>Verificar os valores>Confira também as células e a ordem antes de indexar.
O corte separou “se vazio” de “manter nomes”. Qual trecho B você recuperou?|Sem sobreposição>Apenas a ação>O trecho diz para manter nomes, mas perdeu a condição que explicava quando.|Com sobreposição>Condição e ação>A última linha de A também começa B e conserva o sentido.
A consulta usa o modelo B. O índice é compatível?|Espaço compatível>Comparar posições>Use a distância definida para esse espaço.|Espaço diferente>Recalcular os vetores>Vetores com o mesmo tamanho ainda podem representar sentidos em eixos diferentes.
O arquivo foi enviado. Que prova existe?|Só confirmação de envio>Indexação incerta>Aguarde o processamento e procure uma frase conhecida.|Busca achou o trecho 7>Conteúdo recuperável>Confirme se o trecho pertence à versão esperada.
Como formular a busca pelo teste vazio?|“sem registros”>Aproximação semântica>A expressão pode recuperar “zero itens” mesmo com outras palavras.|“AC-2 sem registros”>Consulta mais específica>O identificador ajuda a distinguir o teste de outros textos sobre listas vazias.
A exceção está no terceiro trecho. Quantos resultados retornar?|K = 1>Regra sem exceção>O terceiro resultado ficou de fora.|K = 2>Ainda incompleto>Trazer o segundo trecho não resolve este caso.|K = 3>Exceção incluída>Agora confira se a resposta aplicou a exceção corretamente.|K = 5>Mais dois trechos>O contexto inclui a exceção e pode trazer material desnecessário.
Que documento o agente encontrou?|Rascunho v0>Histórico do candidato 2>Não use o rascunho como prova da versão atual.|Manual v2>Procedimento vigente>Saiba como testar, mas consulte a CLI para saber se o teste passou.
Qual trecho voltou para a pergunta sobre o prazo?|Só o glossário>Prazo desconhecido>Peça a política vigente. Uma definição de aprovação não informa o prazo.|Duas regras incompatíveis>Conflito de fontes>Confira autoria, versão e escopo antes de citar um prazo.
Os vetores são locais. Onde o texto será gerado?|Modelo local>Trechos processados aqui>Confira também integrações de registro e telemetria.|Serviço externo>Trechos podem sair>Valide se a política permite compartilhar o contexto com esse destino.
Onde a tabela perdeu a coluna?|Saída da extração>Corrigir ingestão>Processe a tabela novamente antes de ajustar o chat.|Só na resposta>Inspecionar o contexto>Confira se a busca retornou as colunas e se o modelo as preservou.
A pasta contém o manual v3. A sincronização terminou?|Ainda não>Índice pode estar em v2>Confira a tarefa em vez de presumir que a mudança já chegou.|Sim>Validar a atualização>Busque uma passagem exclusiva da v3 e verifique a origem.
Você reduziu o tamanho dos trechos. O que aconteceu depois?|Apenas salvar>Índice anterior>Os documentos existentes conservam os cortes antigos.|Reprocessar e substituir>Novos cortes>Confirme as novas fronteiras e verifique se não sobraram cópias antigas.
Como o programa vai acessar a busca?|Pedido direto>API>Monte a requisição de acordo com o contrato.|Função da biblioteca>SDK>A biblioteca encapsula a chamada à API.|Descoberta pelo agente>MCP>O cliente lista e chama as ferramentas que o serviço expõe.
O documento é restrito. Quem faz a mesma consulta?|Membro autorizado>Trecho e citação>O servidor conferiu a identidade antes de devolver a passagem.|Conta externa>Sem trecho nem citação>Negue também referências que revelem o conteúdo protegido.
A resposta ficou errada. Qual evidência você tem?|A fonte não veio>Investigar a busca>Confira posição, filtros e trechos no índice antes de alterar a geração.|A fonte correta veio>Investigar a geração>Confirme se o trecho chegou inteiro ao modelo e compare a resposta com o texto.
`.trim().split('\n').map(row=>row.trim().split('|'))
function demonstrar(i){
 const [pergunta,...casos]=cenarios[i]
 $('nomepratica').textContent='Simulação · '+pad(i+1)+' · '+aulas[i].title
 $('desafio').textContent=pergunta
 const mostrar=k=>{
  const [entrada,saida,explicacao]=casos[k].split('>')
  Array.from($('cenario').children).forEach((el,j)=>el.setAttribute('aria-pressed',k===j))
  const trilha=document.createElement('div'),b=document.createElement('b'),p=document.createElement('p')
  trilha.className='dado'
  for(const [j,s] of [entrada,'→',saida].entries()){
   let el=document.createElement(j===1?'i':'span');el.textContent=s;trilha.append(el)
  }
  p.textContent=explicacao
  $('resultado').replaceChildren(trilha,p)
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)trilha.lastChild.animate([{opacity:0,transform:'translateX(-14px)'},{opacity:1,transform:'translateX(0)'}],{duration:300})
 }
 $('cenario').replaceChildren(...casos.map((s,k)=>btn(s.split('>')[0],()=>mostrar(k))))
 mostrar(0)
 $('pratica').scrollTop=0
}
