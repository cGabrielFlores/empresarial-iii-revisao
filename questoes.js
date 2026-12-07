/* Banco de questões — Empresarial III
   origem: ga = nº na lista do Grau A (PDF), gb = nº na lista do Grau B (Word)
   exp: comentário de cada alternativa (por que está certa ou errada) */
window.QUESTOES = [
{
  id: "q01", ga: 15, gb: 1,
  banca: "FGV", ano: 2023, prova: "OAB — XXXVIII Exame de Ordem",
  tema: "Nota promissória", assunto: "Endosso",
  enunciado: "Para honrar um empréstimo que lhe foi concedido, o empresário Ruy Barbosa subscreveu nota promissória em favor de Medeiros Neto, com vencimento para o dia 30 de março de 2023.\n\nO primeiro endossante transferiu o título em preto para Wagner Desidério e proibiu novo endosso.\n\nConsiderando o efeito legal da cláusula de proibição de novo endosso, assinale a afirmativa correta.",
  alt: {
    A: "Para o endossante Medeiros Neto, a cláusula de proibição de novo endosso tem efeito de cessão de crédito perante o endossatário direto e de endosso perante os endossatários posteriores.",
    B: "Wagner Desidério não poderá realizar novo endosso no título sob pena de desoneração de responsabilidade cambial dos coobrigados.",
    C: "A cláusula de proibição de novo endosso é nula, tal qual a de endosso parcial, por restringir a responsabilidade cambiária do endossante a seu endossatário imediato.",
    D: "Medeiros Neto, embora coobrigado, não responde pelo pagamento da nota promissória perante os endossatários posteriores a Wagner Desidério."
  },
  gab: "D",
  exp: {
    A: "A cláusula não converte o endosso em cessão de crédito. Medeiros Neto continua garantindo o pagamento ao seu endossatário direto (Wagner); o único efeito é deixar de garantir quem vier depois. Efeito de cessão é do endosso feito após o protesto ou após o prazo para protestar (art. 20 LUG) ou do título com cláusula “não à ordem” (art. 11 LUG).",
    B: "A cláusula não impede Wagner de endossar: o novo endosso é válido. Também não desonera “os coobrigados” em geral — só quem inseriu a proibição (Medeiros Neto) deixa de responder perante os endossatários posteriores.",
    C: "A proibição de novo endosso é expressamente admitida (art. 15, 2ª alínea, LUG). Nulo é o endosso parcial (art. 12 LUG), que é outra coisa.",
    D: "É a regra do art. 15, 2ª alínea, da LUG (aplicável à NP pelo art. 77): o endossante pode proibir novo endosso e, nesse caso, não garante o pagamento às pessoas a quem o título for depois endossado. Ele segue coobrigado perante Wagner, mas não perante os seguintes."
  },
  fund: "Art. 15 c/c art. 77 da LUG (Decreto 57.663/66)."
},
{
  id: "q02", ga: 1, gb: 2,
  banca: "FGV", ano: 2022, prova: "OAB — XXXVI Exame de Ordem",
  tema: "Nota promissória", assunto: "Desapossamento",
  enunciado: "Tamandaré emitiu nota promissória no valor de R$ 7.300,00 (sete mil e trezentos reais) em favor de Altamira. Esta endossou o título em branco para Ângulo Comércio de Tecidos Ltda. Sendo inequívoco que a nota promissória em branco circula ao portador, em caso de desapossamento é correto afirmar que",
  alt: {
    A: "Tamandaré ficará desonerado da responsabilidade cambial se provar que o desapossamento do título por parte de Ângulo Comércio de Tecidos Ltda. não pode lhe ser imputado.",
    B: "Ângulo Comércio de Tecidos Ltda. poderá obter novo título em Juízo bem como impedir que seu valor seja pago a outrem.",
    C: "Altamira não poderá opor ao novo portador exceção fundada em direito pessoal ou em nulidade de sua obrigação.",
    D: "A pessoa que se apoderar da nota promissória poderá exigir o pagamento de todos os obrigados, à exceção de Altamira."
  },
  gab: "B",
  exp: {
    A: "O emitente não se libera provando que o desapossamento não lhe é imputável. A prestação continua devida ainda que o título tenha entrado em circulação contra a vontade do emitente (art. 905, parágrafo único, CC).",
    B: "Como a NP endossada em branco circula ao portador, aplica-se o art. 909 do CC: o proprietário que perder, extraviar ou for injustamente desapossado do título pode obter novo título em juízo e impedir que o valor seja pago a outrem.",
    C: "É o contrário: o devedor pode opor ao portador exceção fundada em direito pessoal ou em nulidade de sua obrigação (art. 906 CC). A alternativa nega uma defesa que a lei expressamente admite.",
    D: "Quem se apodera indevidamente do título não ganha o direito de cobrar — o desapossado pode impedir o pagamento a outrem (art. 909 CC). E não existe regra que exclua especificamente Altamira."
  },
  fund: "Arts. 905, parágrafo único, 906 e 909 do Código Civil."
},
{
  id: "q03", ga: 3, gb: 3,
  banca: "FGV", ano: 2022, prova: "OAB — XXXV Exame de Ordem",
  tema: "Duplicata", assunto: "Aval",
  enunciado: "Riqueza Comércio de Artigos Eletrônicos Ltda. sacou duplicata na modalidade cartular em face de Papelaria Sul Brasil Ltda., que foi devidamente aceita, com vencimento no dia 25 de março de 2022.\n\nAntes do vencimento, a duplicata foi endossada para Saudades Fomento Mercantil S/A. No dia do vencimento, a duplicata não foi paga, porém, no dia seguinte, foi prestado aval em branco datado pelo avalista Antônio Carlos.\n\nAcerca da validade e do cabimento do aval dado na duplicata após o vencimento, assinale a afirmativa correta.",
  alt: {
    A: "É nulo o aval após o vencimento na duplicata, por vedação expressa no Código Civil, diante da omissão da Lei nº 5.474/68 (Lei de Duplicatas).",
    B: "É válido o aval na duplicata após o vencimento, desde que o título ainda não tenha sido endossado na data da prestação do aval.",
    C: "É nulo o aval na duplicata cartular, sendo permitido apenas na duplicata escritural e mediante registro do título perante o agente escriturador.",
    D: "É válido o aval dado na duplicata antes ou após o vencimento, por previsão expressa na Lei de Duplicatas (Lei nº 5.474/68)."
  },
  gab: "D",
  exp: {
    A: "Duas premissas falsas: a Lei de Duplicatas não é omissa (art. 12, parágrafo único, admite o aval póstumo) e o Código Civil também não veda — ao contrário, o art. 900 diz que o aval posterior ao vencimento produz os mesmos efeitos do anterior.",
    B: "A lei não condiciona a validade do aval póstumo à ausência de endosso. O aval dado depois do vencimento vale mesmo que o título já tenha circulado.",
    C: "O aval cabe na duplicata cartular (art. 12 da Lei 5.474/68). Não há restrição à forma escritural.",
    D: "Art. 12, parágrafo único, da Lei 5.474/68: o aval dado posteriormente ao vencimento do título produz os mesmos efeitos que o prestado anteriormente."
  },
  fund: "Art. 12, parágrafo único, da Lei 5.474/68; art. 900 do CC."
},
{
  id: "q04", ga: 4, gb: 4,
  banca: "FGV", ano: 2021, prova: "OAB — XXXIII Exame de Ordem",
  tema: "Duplicata", assunto: "Protesto e execução",
  enunciado: "Socorro, empresária individual, sacou duplicata de venda na forma cartular, em face de Laticínios Aguaí Ltda. com vencimento para o dia 11 de setembro de 2020. Antes do vencimento, no dia 31 de agosto de 2020, a duplicata, já aceita, foi endossada para a sociedade Bariri & Piraju Ltda.\n\nConsiderando-se que, no dia 9 de outubro de 2020, a duplicata foi apresentada ao tabelionato de protestos para ser protestada por falta de pagamento, é correto afirmar que o endossatário",
  alt: {
    A: "não poderá promover a execução em face de nenhum dos signatários diante da perda do prazo para a apresentação da duplicata a protesto por falta de pagamento.",
    B: "poderá promover a execução da duplicata em face do aceitante e do endossante, por ser facultativo o protesto por falta de pagamento da duplicata, caso tenha sido aceita pelo sacado.",
    C: "poderá promover a execução da duplicata em face do aceitante e do endossante, pelo fato de o título ter sido apresentado a protesto em tempo hábil e por ser o aceitante o obrigado principal.",
    D: "não poderá promover a execução em face do endossante, diante da perda do prazo para a apresentação da duplicata a protesto por falta de pagamento, mas poderá intentá-la em face do aceitante, por ser ele o obrigado principal."
  },
  gab: "C",
  exp: {
    A: "Não houve perda de prazo: de 11/09 a 09/10/2020 são 28 dias, dentro dos 30 dias do art. 13, §4º, da Lei 5.474/68. E mesmo que o prazo tivesse passado, o aceitante continuaria obrigado — contra ele o protesto não é necessário.",
    B: "O protesto não é facultativo em relação ao endossante: sem protesto em 30 dias, perde-se o direito de regresso contra endossantes e seus avalistas (art. 13, §4º). Ele só é dispensável contra o aceitante (art. 15, I).",
    C: "O protesto foi tirado em 28 dias, dentro do prazo de 30 dias do vencimento, o que preserva o regresso contra o endossante (art. 13, §4º). O aceitante, obrigado principal, pode ser executado em qualquer caso (art. 15, I).",
    D: "A premissa está errada: o prazo de 30 dias não foi perdido (foram 28 dias). Por isso a execução contra o endossante também é possível."
  },
  fund: "Arts. 13, §4º, e 15, I, da Lei 5.474/68. Conta: vencimento 11/09 + 30 dias = 11/10; apresentação em 09/10 → no prazo."
},
{
  id: "q05", ga: 5, gb: 5,
  banca: "FGV", ano: 2021, prova: "OAB — XXXIII Exame de Ordem",
  tema: "Nota promissória", assunto: "Aval",
  enunciado: "Antenor subscreveu nota promissória no valor de R$ 12.000,00 (doze mil reais) pagável em 16 de setembro de 2021. A obrigação do subscritor foi avalizada por Belizário, que tem como avalista Miguel, e esse tem, como avalista, Antônio.\n\nApós o vencimento, caso o avalista Miguel venha a pagar o valor da nota promissória ao credor, assinale a opção que indica a(s) pessoa(s) que poderá(ão) ser demandada(s) em ação de regresso.",
  alt: {
    A: "Antenor e Belizário, podendo Miguel cobrar de ambos o valor integral do título.",
    B: "Belizário e Antônio, podendo Miguel cobrar de ambos apenas a quota-parte do valor do título.",
    C: "Antenor e Antônio, podendo Miguel cobrar do primeiro o valor integral e, do segundo, apenas a quota-parte do valor do título.",
    D: "Antenor, podendo Miguel cobrar dele o valor integral, eis que os demais avalistas ficaram desonerados com o pagamento."
  },
  gab: "A",
  exp: {
    A: "Cadeia: Antenor ← Belizário (avalista de Antenor) ← Miguel (avalista de Belizário) ← Antônio (avalista de Miguel). Quem paga sub-roga-se nos direitos contra o seu avalizado e contra os obrigados para com este (art. 32, 3ª alínea, LUG). Miguel cobra o valor integral de Belizário e de Antenor. Antônio está depois de Miguel na cadeia — é garante dele — e não pode ser cobrado.",
    B: "Antônio é avalista do próprio Miguel: o avalizado não tem regresso contra seu avalista. E cobrança por quota-parte só existe entre avalistas simultâneos (co-avalistas), não entre avalistas sucessivos (cf. Súmula 189 STF).",
    C: "Antônio não pode ser demandado (ele garante Miguel, não o contrário) e não há quota-parte em avais sucessivos.",
    D: "Belizário não fica desonerado: Miguel garantiu justamente Belizário e, ao pagar, pode cobrá-lo integralmente."
  },
  fund: "Art. 32 c/c art. 77 da LUG."
},
{
  id: "q06", ga: 6, gb: 6,
  banca: "FGV", ano: 2021, prova: "OAB — XXXII Exame de Ordem",
  tema: "Nota promissória", assunto: "Endosso",
  enunciado: "Bonfim emitiu nota promissória à ordem em favor de Normandia, com vencimento em 15 de março de 2020 e pagamento na cidade de Alto Alegre/RR. O título de crédito passou por três endossos antes de seu vencimento. O primeiro endosso foi em favor de Iracema, com proibição de novo endosso; o segundo endosso, sem garantia, se deu em favor de Moura; no terceiro e último endosso, o endossante indicou Cantá como endossatário.\n\nVencido o título sem pagamento, o portador poderá promover a ação de cobrança em face de",
  alt: {
    A: "Bonfim, o emitente e coobrigado, e dos obrigados principais Iracema e Moura, observado o aponte tempestivo do título a protesto por falta de pagamento para o exercício do direito de ação somente em face do coobrigado.",
    B: "Bonfim, o emitente e obrigado principal, e do endossante e coobrigado Moura, observado o aponte tempestivo do título a protesto por falta de pagamento para o exercício do direito de ação em face do coobrigado.",
    C: "Normandia, primeira endossante e obrigado principal, e do endossante Moura, observado o aponte tempestivo do título a protesto por falta de pagamento para o exercício do direito de ação em face de ambos.",
    D: "Iracema, Normandia e Cantá, endossantes e coobrigados da nota promissória, dispensado o aponte do título a protesto por falta de pagamento para o exercício do direito de ação em face deles."
  },
  gab: "B",
  exp: {
    A: "Inverte os papéis: na NP o emitente (Bonfim) é o obrigado principal (art. 78 LUG); Iracema e Moura são endossantes, isto é, coobrigados. Além disso, Iracema endossou sem garantia e não responde.",
    B: "Bonfim responde como o aceitante, sem necessidade de protesto (art. 78 LUG). Dos endossantes, só Moura garante Cantá: Normandia proibiu novo endosso (não garante os endossatários posteriores) e Iracema endossou sem garantia (art. 15 LUG). Contra Moura, coobrigado, é preciso protesto tempestivo (art. 53 LUG).",
    C: "Normandia não é obrigada principal (é endossante) e, por ter proibido novo endosso, não responde perante Cantá. Também não se exige protesto contra o obrigado principal.",
    D: "Iracema (endosso sem garantia) e Normandia (proibição de novo endosso) não respondem perante Cantá, e Cantá é o próprio portador. E o protesto não é dispensado para cobrar coobrigados."
  },
  fund: "Arts. 15, 53, 77 e 78 da LUG."
},
{
  id: "q07", ga: 2, gb: 7,
  banca: "FGV", ano: 2019, prova: "OAB — XXIX Exame de Ordem",
  tema: "Nota promissória", assunto: "Desapossamento",
  enunciado: "André de Barros foi desapossado de nota promissória com vencimento à vista no valor de R$ 34.000,00 (trinta e quatro mil reais), pagável em Lagoa Vermelha/RS, que lhe foi endossada em branco pela sociedade empresária Arvorezinha Materiais de Limpeza Ltda.\n\nEm relação aos direitos cambiários decorrentes da nota promissória, assinale a afirmativa correta.",
  alt: {
    A: "A sociedade empresária endossante ficará desonerada se o título não for restituído a André de Barros no prazo de 30 (trinta) dias da data do desapossamento.",
    B: "André de Barros poderá obter a anulação do título desapossado e um novo título em juízo, bem como impedir que seu valor seja pago a outrem.",
    C: "A sociedade empresária endossante não poderá opor ao portador atual exceção fundada em direito pessoal ou em nulidade de sua obrigação.",
    D: "O subscritor da nota promissória ficará desonerado perante o portador atual se provar que o título foi desapossado de André de Barros involuntariamente."
  },
  gab: "B",
  exp: {
    A: "Não existe prazo de 30 dias de restituição que libere o endossante. Ele continua garante do pagamento (art. 15 LUG); a proteção do desapossado é pela via judicial do art. 909 do CC.",
    B: "Endossada em branco, a NP circula ao portador; o injustamente desapossado pode obter novo título em juízo e impedir que o valor seja pago a outrem (art. 909 CC).",
    C: "O devedor pode opor ao portador exceção fundada em direito pessoal ou em nulidade de sua obrigação (art. 906 CC). A alternativa diz o oposto.",
    D: "O desapossamento involuntário não libera o subscritor. A lei protege o desapossado permitindo que ele bloqueie o pagamento e obtenha novo título (art. 909 CC); o subscritor continua obrigado — o que se discute é a quem pagar."
  },
  fund: "Arts. 905, 906 e 909 do Código Civil."
},
{
  id: "q08", ga: 7, gb: 8,
  banca: "FGV", ano: 2019, prova: "OAB — XXVIII Exame de Ordem",
  tema: "Nota promissória", assunto: "Endosso",
  enunciado: "Filadélfia emitiu nota promissória à vista em favor de Palmas. Antes da apresentação a pagamento, Palmas realizou endosso-mandato da cártula para Sampaio.\n\nDe posse do título, é correto afirmar que Sampaio",
  alt: {
    A: "poderá exercer todos os direitos inerentes ao título, inclusive realizar novo endosso sem as restrições daquele realizado em cobrança.",
    B: "poderá transferir o título na condição de procurador da endossante ou realizar endosso em garantia (endosso pignoratício).",
    C: "somente poderá transferir a nota promissória, por meio de novo endosso, na condição de procurador da endossante.",
    D: "não poderá realizar qualquer endosso do título, pois caso o faça será considerado como parcial, logo nulo."
  },
  gab: "C",
  exp: {
    A: "No endosso-mandato, o endossatário exerce os direitos do título, mas só pode endossá-lo na qualidade de procurador (art. 18 LUG). Endosso próprio, “sem restrições”, ele não pode fazer.",
    B: "Dar o título em garantia (endosso pignoratício) extrapola o mandato. O mandatário só pode transferir como procurador, com os mesmos poderes que recebeu (art. 18 LUG; art. 917, §1º, CC).",
    C: "Art. 18 LUG e art. 917, §1º, CC: o endossatário-mandatário pode exercer todos os direitos emergentes do título, mas só pode endossá-lo na qualidade de procurador.",
    D: "O mandatário pode endossar — como procurador. E isso nada tem a ver com endosso parcial, que é o endosso de só parte do valor (nulo, art. 12 LUG)."
  },
  fund: "Art. 18 c/c art. 77 da LUG; art. 917, §1º, CC."
},
{
  id: "q09", gb: 9,
  banca: "FGV", ano: 2019, prova: "OAB — XXVIII Exame de Ordem",
  tema: "Cheque", assunto: "Apresentação",
  enunciado: "Inocência adquiriu um aparelho de jantar para sua nova residência em uma loja de artigos domésticos. A vendedora, sociedade limitada empresária, recebeu um cheque cruzado emitido pela compradora e, se comprometeu, a não o apresentar ao sacado antes de 10 de janeiro de 2019. Em 13 de dezembro de 2018, exatamente uma semana após a compra, Inocência verificou, no extrato de sua conta-corrente bancária, que o cheque em referência havia sido apresentado a pagamento e devolvido por insuficiência de fundos, em decorrência da apresentação antecipada ao sacado.\n\nSobre a apresentação de cheque pós-datado antes da data indicada como sendo a de emissão, com base na jurisprudência pacificada, assinale a afirmativa correta.",
  alt: {
    A: "Caracteriza dano moral.",
    B: "Não pode ensejar qualquer indenização ao emitente.",
    C: "Pode ensejar apenas dano material.",
    D: "Pode ensejar indenização apenas se o cheque não estiver cruzado."
  },
  gab: "A",
  exp: {
    A: "Súmula 370 do STJ: caracteriza dano moral a apresentação antecipada de cheque pré-datado. O cheque continua sendo ordem de pagamento à vista (art. 32 da Lei 7.357/85) — o banco paga ou devolve —, mas quem descumpre o combinado responde pelo dano.",
    B: "Contraria a Súmula 370 do STJ: a apresentação antecipada gera dever de indenizar.",
    C: "A jurisprudência pacificada reconhece o dano moral (Súmula 370 STJ), não só o material.",
    D: "O cruzamento (arts. 44 e 45 da Lei 7.357/85) só restringe a forma de pagamento — por meio de banco. Não tem relação com o dever de indenizar."
  },
  fund: "Súmula 370 do STJ; art. 32 da Lei 7.357/85."
},
{
  id: "q10", ga: 8, gb: 10,
  banca: "FGV", ano: 2018, prova: "OAB — XXVII Exame de Ordem",
  tema: "Duplicata", assunto: "Protesto e execução",
  enunciado: "Resende & Piraí Ltda. sacou duplicata de serviço em face de Italva Louças e Metais S/A, que a aceitou. Antes do vencimento, o título foi endossado para Walter. Há um aval em preto no título dado por Casimiro Cantagalo em favor do sacador. Após o vencimento, ocorrido em 11 de setembro de 2018, a duplicata foi levada a protesto por falta de pagamento, em 28 de setembro do mesmo ano.\n\nCom base nas informações dadas, assinale a opção que indica contra quem Walter, endossatário da duplicata, poderá promover a ação de execução.",
  alt: {
    A: "Italva Louças e Metais S/A, exclusivamente, em razão da perda do direito de ação em face dos coobrigados pela apresentação da duplicata a protesto por falta de pagamento além do prazo de 1 (um) dia útil após o vencimento.",
    B: "Resende & Piraí Ltda. e Casimiro Cantagalo, somente, pois a duplicata foi apresentada a protesto tempestivamente, assegurando o portador seu direito de ação em face dos coobrigados, mas não em face do aceitante.",
    C: "Resende & Piraí Ltda. e Italva Louças e Metais S/A, somente, em razão da perda do direito de ação em face do avalista pela apresentação da duplicata a protesto por falta de pagamento além do prazo de 1 (um) dia útil após o vencimento.",
    D: "Resende & Piraí Ltda., Italva Louças e Metais S/A e Casimiro Cantagalo, pois a duplicata foi apresentada a protesto tempestivamente, assegurando o portador seu direito de ação em face dos coobrigados e do aceitante."
  },
  gab: "D",
  exp: {
    A: "O prazo de protesto da duplicata é de 30 dias do vencimento (art. 13, §4º, Lei 5.474/68), não de 1 dia útil. Foram 17 dias: o protesto foi tempestivo.",
    B: "O aceitante (Italva) é o obrigado principal e sempre pode ser executado, até sem protesto (art. 15, I).",
    C: "Não houve perda de prazo (17 dias, dentro dos 30), então o avalista Casimiro também responde. O prazo não é de 1 dia útil.",
    D: "Protesto em 17 dias, dentro dos 30 do art. 13, §4º: fica preservada a ação contra o sacador-endossante (Resende) e seu avalista (Casimiro). E o aceitante (Italva) responde como obrigado principal (art. 15, I)."
  },
  fund: "Arts. 13, §4º, 12 e 15 da Lei 5.474/68. Conta: 11/09 → 28/09 = 17 dias."
},
{
  id: "q11", ga: 9, gb: 11,
  banca: "FGV", ano: 2018, prova: "OAB — XXVI Exame de Ordem",
  tema: "Nota promissória", assunto: "Aval",
  enunciado: "Três Coroas Comércio de Artigos Eletrônicos Ltda. subscreveu nota promissória em favor do Banco Dois Irmãos S.A. com vencimento a dia certo. Após o vencimento, foi aceita uma proposta de moratória feita pelo devedor por 120 (cento e vinte) dias, sem alteração da data de vencimento indicada no título. O beneficiário exigiu dois avalistas simultâneos, e o devedor apresentou Montenegro e Bento, que firmaram avais em preto no título.\n\nSobre esses avais e a responsabilidade dos avalistas simultâneos, assinale a afirmativa correta.",
  alt: {
    A: "Por ser vedado, no direito brasileiro, o aval póstumo, os avais simultâneos são considerados não escritos, inexistindo responsabilidade cambial dos avalistas.",
    B: "O aval lançado na nota promissória após o vencimento ou o protesto tem efeito de fiança, respondendo os avalistas subsidiariamente perante o portador.",
    C: "O aval póstumo produz os mesmos efeitos do anteriormente dado, respondendo os avalistas solidariamente e autonomamente perante o portador.",
    D: "O aval póstumo é nulo, mas sua nulidade não se estende à obrigação firmada pelo subscritor (avalizado), em razão do princípio da autonomia."
  },
  gab: "C",
  exp: {
    A: "O aval póstumo não é vedado: produz os mesmos efeitos do anterior (art. 900 CC, aplicável aos títulos regidos por lei especial naquilo em que ela é omissa — art. 903 CC).",
    B: "Aval não vira fiança. Quem muda de efeito depois do vencimento/protesto é o endosso (art. 20 LUG: efeito de cessão). O avalista continua respondendo de forma solidária, não subsidiária.",
    C: "Art. 900 CC: o aval posterior ao vencimento produz os mesmos efeitos do anteriormente dado. Os avalistas respondem da mesma forma que o avalizado (art. 32 LUG), de modo autônomo e solidário perante o portador (art. 47 LUG).",
    D: "O aval póstumo é válido; não há nulidade a ser “contida” pelo princípio da autonomia."
  },
  fund: "Art. 900 e 903 do CC; arts. 32, 47 e 77 da LUG."
},
{
  id: "q12", ga: 10, gb: 12,
  banca: "FGV", ano: 2018, prova: "OAB — XXV Exame de Ordem",
  tema: "Nota promissória", assunto: "Vinculação a contrato",
  enunciado: "Borba Eletrônicos Ltda. celebrou contrato de abertura de crédito em conta corrente com o Banco Humaitá S/A, lastreado em nota promissória emitida em garantia da dívida.\n\nSobre a nota promissória e o contrato de abertura de crédito em conta corrente, diante do inadimplemento do mutuário, assinale a afirmativa correta.",
  alt: {
    A: "O contrato, ainda que acompanhado de extrato da conta corrente e assinado por duas testemunhas, não é título executivo extrajudicial, e a nota promissória a ele vinculada não goza de autonomia, em razão da iliquidez do título que a originou.",
    B: "O contrato, desde que acompanhado de extrato da conta corrente e assinado por duas testemunhas, é título executivo extrajudicial, porém a nota promissória a ele vinculada não goza de autonomia, em razão da abusividade da cláusula de mandato.",
    C: "O contrato, ainda que acompanhado de extrato da conta corrente e assinado por duas testemunhas, não é título executivo extrajudicial, porém a nota promissória a ele vinculada goza de autonomia, em razão de sua independência.",
    D: "O contrato, mesmo não acompanhado de extrato da conta corrente ou assinado por duas testemunhas, é título executivo extrajudicial, e a nota promissória a ele vinculada goza de executividade autônoma."
  },
  gab: "A",
  exp: {
    A: "Súmula 233 STJ: o contrato de abertura de crédito, ainda que acompanhado de extrato da conta-corrente, não é título executivo. Súmula 258 STJ: a NP vinculada a esse contrato não goza de autonomia, em razão da iliquidez do título que a originou.",
    B: "Mesmo com extrato e duas testemunhas, o contrato não é título executivo (Súmula 233). E a perda de autonomia da NP decorre da iliquidez do contrato, não da cláusula-mandato.",
    C: "A primeira parte está certa, mas a NP vinculada ao contrato de abertura de crédito não tem autonomia (Súmula 258 STJ).",
    D: "O contrato de abertura de crédito não é título executivo (Súmula 233), e a NP a ele vinculada não tem autonomia (Súmula 258). O caminho do credor é a ação monitória (Súmula 247 STJ)."
  },
  fund: "Súmulas 233, 247 e 258 do STJ."
},
{
  id: "q13", ga: 11, gb: 13,
  banca: "FGV", ano: 2018, prova: "OAB — XXV Exame de Ordem",
  tema: "Nota promissória", assunto: "Circulação e cláusula à ordem",
  enunciado: "Para realizar o pagamento de uma dívida contraída pelo sócio M. Paraguaçu em favor da sociedade Iguape, Cananeia & Cia Ltda., o primeiro emitiu uma nota promissória à vista, com cláusula à ordem no valor de R$ 50.000,00 (cinquenta mil reais).\n\nDe acordo com essas informações e a respeito da cláusula à ordem, é correto afirmar que",
  alt: {
    A: "a nota promissória, na omissão dessa cláusula, somente poderia ser transferida pela forma e com os efeitos de cessão de crédito.",
    B: "a cláusula implica a possibilidade de transferência do título por endosso, sendo o endossante responsável pelo pagamento, salvo cláusula sem garantia.",
    C: "a cláusula implica a possibilidade de transferência do título por endosso, porque a modalidade de vencimento da nota promissória é à vista.",
    D: "tal cláusula implica a possibilidade de transferência do título por cessão de crédito, não respondendo o cedente pela solvência do emitente, salvo cláusula de garantia."
  },
  gab: "B",
  exp: {
    A: "A NP é título à ordem por natureza: mesmo sem a cláusula expressa, circula por endosso (art. 11 c/c art. 77 LUG). Só com a cláusula “não à ordem” ela passaria a circular pela forma e com os efeitos de cessão.",
    B: "A cláusula à ordem permite a transferência por endosso, e o endossante garante o pagamento, salvo cláusula em contrário — o endosso “sem garantia” (art. 15 LUG).",
    C: "A endossabilidade não vem do vencimento à vista; vem do caráter à ordem do título. NP a dia certo também circula por endosso.",
    D: "Cláusula à ordem leva a endosso, não a cessão. A regra de que o cedente não responde pela solvência do devedor é da cessão civil (art. 296 CC)."
  },
  fund: "Arts. 11, 15 e 77 da LUG; art. 296 do CC."
},
{
  id: "q14", ga: 12, gb: 14,
  banca: "FGV", ano: 2017, prova: "OAB — XXIV Exame de Ordem",
  tema: "Cheque", assunto: "Aval",
  enunciado: "Um cliente apresenta a você um cheque nominal à ordem com as assinaturas do emitente no anverso e do endossante no verso. No verso da cártula, também consta uma terceira assinatura, identificada apenas como aval pelo signatário.\n\nCom base nessas informações, assinale a afirmativa correta.",
  alt: {
    A: "O aval dado no título foi irregular, pois, para a sua validade, deveria ter sido lançado no anverso.",
    B: "A falta de indicação do avalizado permite concluir que ele pode ser qualquer dos signatários (emitente ou endossante).",
    C: "O aval dado no título foi na modalidade em branco, sendo avalizado o emitente.",
    D: "O aval somente é cabível no cheque não à ordem, sendo considerado não escrito se a emissão for à ordem."
  },
  gab: "C",
  exp: {
    A: "O aval pode ser lançado no verso, desde que identificado (“por aval” ou fórmula equivalente). O anverso só importa para a assinatura simples, que ali se presume aval (art. 30 da Lei 7.357/85).",
    B: "Na falta de indicação, a lei define quem é o avalizado: o emitente (art. 30, parágrafo único). Não fica a critério do portador.",
    C: "Aval sem indicação do avalizado é aval em branco; no cheque, considera-se avalizado o emitente (art. 30, parágrafo único, da Lei 7.357/85).",
    D: "O aval cabe no cheque em geral, prestado por terceiro (exceto o sacado) ou por signatário do título (art. 29 da Lei 7.357/85). A cláusula à ordem não o afasta."
  },
  fund: "Arts. 29 e 30 da Lei 7.357/85 (Lei do Cheque)."
},
{
  id: "q15", gb: 15,
  banca: "FGV", ano: 2017, prova: "OAB — XXIII Exame de Ordem",
  tema: "Cheque", assunto: "Endosso",
  enunciado: "Pedrinho emitiu quatro cheques em 26 de março de 2017, mas esqueceu de depositar um deles. Tendo um débito a honrar com Kennedy e sendo beneficiário desse quarto cheque, Pedrinho o endossou em preto, datando no verso “dia 20 de maio de 2017”. Sabe-se que o lugar de emissão do quarto cheque é o mesmo do de pagamento.\n\nSobre esse endosso, assinale a afirmativa correta.",
  alt: {
    A: "O endosso produz seus efeitos legais porque a transmissão do cheque se deu dentro do prazo de apresentação.",
    B: "No endosso em preto, o endossatário fica dispensado da apresentação em tempo hábil do cheque ao sacado.",
    C: "O endosso do cheque tem efeito de cessão de crédito por ter sido realizado após o decurso do prazo de apresentação.",
    D: "Pedrinho ficou exonerado de responsabilidade pelo pagamento do cheque em razão do caráter póstumo do endosso."
  },
  gab: "C",
  exp: {
    A: "Mesma praça: prazo de apresentação de 30 dias da emissão (art. 33 da Lei 7.357/85). Emitido em 26/03, o prazo acabou em 25/04/2017. O endosso de 20/05 foi depois.",
    B: "Nenhuma forma de endosso dispensa a apresentação no prazo. Em preto ou em branco é só a forma de identificar (ou não) o endossatário.",
    C: "O endosso posterior à expiração do prazo de apresentação produz apenas os efeitos de cessão de crédito (art. 27 da Lei 7.357/85). Foi o caso: prazo até 25/04, endosso em 20/05.",
    D: "O endosso póstumo não exonera o endossante; ele apenas passa a produzir efeitos de cessão de crédito (art. 27)."
  },
  fund: "Arts. 27 e 33 da Lei 7.357/85. Conta: 26/03 + 30 dias = 25/04."
},
{
  id: "q16", gb: 16,
  banca: "FGV", ano: 2017, prova: "OAB — XXII Exame de Ordem",
  tema: "Nota promissória", assunto: "Exceções e preenchimento",
  enunciado: "Luiz emitiu uma nota promissória em favor de Jerônimo. No momento da emissão, ele não inseriu a quantia nem o lugar de pagamento. Na data do vencimento, o subscritor foi procurado por um procurador do beneficiário, que lhe exibiu a cártula com endosso-mandato e exigiu o pagamento. Luiz verificou, então, que o título havia sido preenchido abusivamente, pois constava o valor de R$ 15.000,00 (quinze mil reais), quando o correto seria R$ 1.500,00 (mil e quinhentos reais), e o lugar de pagamento era diverso de seu domicílio, em Cachoeiro de Itapemirim, ES. Procurado pelo devedor para analisar o caso e ciente de que o pagamento não foi realizado por ele, você, como advogado(a), responde que",
  alt: {
    A: "é possível alegar em juízo, com êxito, a nulidade do título, em razão de o lugar de pagamento ser domicílio diverso do subscritor, caracterizando má-fé do portador atual.",
    B: "não é possível ao subscritor se recusar validamente ao pagamento diante da autonomia das obrigações cambiárias e do endosso-mandato realizado na cártula.",
    C: "é possível ao subscritor da nota promissória opor exceção pessoal ao beneficiário Jerônimo quanto ao conteúdo literal do título, diante do preenchimento abusivo.",
    D: "não é possível a oposição de exceção ao pagamento, porque o subscritor da nota promissória é equiparado ao aceitante da letra de câmbio e, como tal, obriga-se a pagar na data do vencimento."
  },
  gab: "C",
  exp: {
    A: "Lugar de pagamento diferente do domicílio do subscritor não gera nulidade: a NP pode ser pagável em outro lugar, e a falta dessa indicação é suprida pela lei (art. 76 LUG). O vício aqui é o preenchimento abusivo, não o lugar.",
    B: "A autonomia protege terceiros de boa-fé. No endosso-mandato não há transferência do crédito: o mandatário cobra em nome do endossante, e o devedor pode opor-lhe as exceções que teria contra o próprio endossante (art. 18 LUG).",
    C: "O título em branco pode ser completado pelo credor de boa-fé (Súmula 387 STF), mas o preenchimento contrário ao ajustado pode ser oposto a quem o fez (art. 10 LUG). Como o portador é mero procurador de Jerônimo (endosso-mandato, art. 18 LUG), Luiz pode opor a exceção pessoal.",
    D: "A equiparação do subscritor ao aceitante (art. 78 LUG) define sua posição de obrigado principal, mas não elimina as exceções pessoais contra o próprio beneficiário."
  },
  fund: "Arts. 10, 18, 76, 77 e 78 da LUG; Súmula 387 do STF."
},
{
  id: "q17", gb: 17,
  banca: "FGV", ano: 2016, prova: "OAB — XXI Exame de Ordem",
  tema: "Duplicata", assunto: "Requisitos e circulação",
  enunciado: "Humaitá Comércio e Distribuição de Defensivos Agrícolas Ltda. sacou 4 (quatro) duplicatas de compra e venda em face de Cooperativa dos Produtores Rurais de Coari Ltda., em razão da venda de insumos para as plantações dos cooperados.\n\nCom base nestas informações, assinale a afirmativa correta.",
  alt: {
    A: "É facultado ao sacador inserir cláusula não à ordem no momento do saque, caso em que a forma de transferência dos títulos se dará por meio de cessão civil de crédito.",
    B: "Por se tratar de sacado cooperativa, sociedade simples independentemente de seu objeto, é proibido o saque de duplicatas em face dessa espécie de sociedade.",
    C: "Lançada eventualmente a cláusula mandato no endosso das duplicatas, o endossatário poderá exercer todos os direitos emergentes dos títulos, inclusive efetuar endosso próprio a terceiro.",
    D: "Sendo o pagamento das duplicatas garantido por aval, o avalista é equiparado àquele cujo nome indicar; na falta da indicação, àquele abaixo de cuja firma lançar a sua; fora desses casos, ao sacado."
  },
  gab: "D",
  exp: {
    A: "A cláusula à ordem é requisito obrigatório da duplicata (art. 2º, §1º, VII, da Lei 5.474/68). O sacador não pode trocá-la por cláusula não à ordem.",
    B: "Não há vedação ao saque de duplicata contra cooperativa. Ser sociedade simples não impede que ela figure como compradora/sacada — o que importa é haver a compra e venda subjacente.",
    C: "Com endosso-mandato, o endossatário exerce os direitos do título, mas só pode endossá-lo como procurador (art. 18 LUG; art. 917, §1º, CC). Endosso próprio a terceiro, não.",
    D: "Reproduz o art. 12 da Lei 5.474/68: o avalista equipara-se a quem indicar; sem indicação, a quem estiver abaixo de cuja firma lançar a sua; fora disso, ao comprador — que é o sacado."
  },
  fund: "Arts. 2º, §1º, VII, e 12 da Lei 5.474/68; art. 18 da LUG."
},
{
  id: "q18", gb: 18,
  banca: "FGV", ano: 2016, prova: "OAB — XX Exame de Ordem (reaplicação Salvador/BA)",
  tema: "Duplicata", assunto: "Aval",
  enunciado: "Alvarenga, empresário individual, utilizou duplicata para a cobrança do preço referente à venda de laticínios do Serro que realizou em favor de Belmiro Braga. Consta no verso do título a assinatura de Brás Pires, na condição de avalista e sem indicação do avalizado. Após a prestação do aval, houve lançamento de endosso-mandato em favor do Banco Botelhos S/A.\n\nSobre o aval e as informações do enunciado, de acordo com a disposição da Lei de Duplicatas, o(s) avalizado(s) será(ão)",
  alt: {
    A: "Alvarenga e Belmiro Braga.",
    B: "Banco Botelhos S/A.",
    C: "Belmiro Braga.",
    D: "Alvarenga."
  },
  gab: "C",
  exp: {
    A: "O aval em branco tem um único avalizado, definido pela lei (art. 12 da Lei 5.474/68). Não se presume aval simultâneo a sacador e sacado.",
    B: "O banco é endossatário-mandatário — apenas cobra por procuração — e seu endosso foi lançado depois do aval. Não pode ser o avalizado.",
    C: "Não houve indicação do avalizado, e não havia firma acima da qual o aval tenha sido lançado (o endosso-mandato veio depois). Pela Lei de Duplicatas, fora desses casos o avalizado é o comprador: Belmiro Braga (art. 12).",
    D: "Alvarenga é o sacador. Ele só seria o avalizado se tivesse sido indicado ou se o aval estivesse abaixo de sua firma — o que não ocorreu."
  },
  fund: "Art. 12 da Lei 5.474/68 (atenção: difere da LUG, em que o aval em branco favorece o sacador)."
},
{
  id: "q19", gb: 19,
  banca: "FGV", ano: 2016, prova: "OAB — XX Exame de Ordem",
  tema: "Letra de câmbio", assunto: "Endosso",
  enunciado: "Cícero sacou uma letra de câmbio em favor de Amélia, tendo designado como sacado Elísio, que acatou a ordem de pagamento. A primeira endossante realizou um endosso em preto para Dario, com proibição de novo endosso.\n\nDiante do efeito legal da cláusula de proibição de novo endosso, assinale a afirmativa correta.",
  alt: {
    A: "Caso Dario realize um novo endosso, tal transferência terá efeito de cessão de crédito perante os coobrigados e efeito de endosso perante o aceitante.",
    B: "Dario não poderá realizar novo endosso no título sob pena de desoneração de responsabilidade cambial dos coobrigados.",
    C: "Tal qual o endosso parcial, a proibição de novo endosso é nula por restringir a responsabilidade cambiária do endossante e do sacador.",
    D: "Amélia, embora coobrigada, não responde pelo pagamento da letra de câmbio perante os endossatários posteriores a Dario."
  },
  gab: "D",
  exp: {
    A: "O novo endosso de Dario é endosso válido, não cessão. A única consequência da cláusula é que Amélia não garante os endossatários posteriores (art. 15 LUG).",
    B: "Dario pode endossar. A cláusula não desonera os coobrigados em geral — só Amélia deixa de garantir quem vier depois de Dario.",
    C: "A cláusula é válida (art. 15 LUG). Nulo é o endosso parcial (art. 12 LUG).",
    D: "Art. 15, 2ª alínea, LUG: o endossante pode proibir novo endosso e, nesse caso, não garante o pagamento às pessoas a quem a letra for posteriormente endossada."
  },
  fund: "Arts. 12 e 15 da LUG."
},
{
  id: "q20", gb: 20,
  banca: "FGV", ano: 2016, prova: "OAB — XIX Exame de Ordem",
  tema: "Nota promissória", assunto: "Vinculação a contrato",
  enunciado: "Nanci, empresária individual, contraiu empréstimo com instituição financeira, formalizado em contrato de abertura de crédito. A esse contrato foi vinculada nota promissória avalizada, emitida pela mutuária em favor da mutuante.\n\nEm relação à obrigação firmada pelo avalista, assinale a afirmativa correta.",
  alt: {
    A: "A nota promissória vinculada ao contrato de abertura de crédito não goza de autonomia em razão da iliquidez do título que a originou.",
    B: "A nota promissória vinculada ao contrato de abertura de crédito goza de autonomia em razão do contrato de abertura de crédito ser título executivo extrajudicial.",
    C: "O avalista poderá arguir exceção de pré-executividade em razão da iliquidez do título que originou a nota promissória, mesmo que esta tenha força executiva e autonomia.",
    D: "A nota promissória gozará de autonomia somente com a anuência do avalista no contrato de abertura de crédito, além da sua assinatura no título."
  },
  gab: "A",
  exp: {
    A: "Literal da Súmula 258 do STJ: a nota promissória vinculada a contrato de abertura de crédito não goza de autonomia em razão da iliquidez do título que a originou.",
    B: "Premissa falsa: o contrato de abertura de crédito não é título executivo (Súmula 233 STJ). E é justamente a iliquidez dele que tira a autonomia da NP.",
    C: "A frase se contradiz: se a NP tivesse força executiva e autonomia, a iliquidez do contrato não poderia ser oposta. Pela Súmula 258, a NP vinculada não tem autonomia.",
    D: "A autonomia não depende de anuência do avalista. A NP vinculada ao contrato de abertura de crédito não tem autonomia de todo modo (Súmula 258)."
  },
  fund: "Súmulas 233 e 258 do STJ."
},
{
  id: "q21", gb: 21,
  banca: "ND", ano: 2007, prova: "OAB-SC — Exame de Ordem",
  tema: "Operações societárias", assunto: "Direitos dos credores",
  enunciado: "Sobre os direitos dos credores na incorporação e na fusão, de acordo com a Lei 6.404/76, é correto afirmar:",
  alt: {
    A: "Até 60 (sessenta) dias depois de publicados os atos relativos à incorporação ou à fusão, o credor anterior por ela prejudicado poderá pleitear judicialmente a anulação da operação; findo o prazo, prescreverá o direito de ação do credor que não o tiver exercido.",
    B: "Até 30 (trinta) dias depois de publicados os atos relativos à incorporação ou à fusão, o credor anterior por ela prejudicado poderá pleitear judicialmente a anulação da operação; findo o prazo, prescreverá o direito de ação do credor que não o tiver exercido.",
    C: "Até 60 (sessenta) dias depois de publicados os atos relativos à incorporação ou à fusão, o credor anterior por ela prejudicado poderá pleitear judicialmente a anulação da operação; findo o prazo, decairá do direito o credor que não o tiver exercido.",
    D: "Até 30 (trinta) dias depois de publicados os atos relativos à incorporação ou à fusão, o credor anterior por ela prejudicado poderá pleitear judicialmente a anulação da operação; findo o prazo, decairá do direito o credor que não o tiver exercido."
  },
  gab: "C",
  exp: {
    A: "O prazo de 60 dias está certo, mas o efeito é decadência (“decairá do direito”), não prescrição (art. 232 LSA).",
    B: "Dois erros: o prazo é de 60 dias, não 30, e o efeito é decadência, não prescrição.",
    C: "Art. 232 da Lei 6.404/76: até 60 dias depois de publicados os atos, o credor anterior prejudicado pode pedir a anulação; findo o prazo, decai do direito.",
    D: "O efeito (decadência) está certo, mas o prazo da LSA é de 60 dias, não 30."
  },
  fund: "Art. 232 da Lei 6.404/76. Cuidado: para as sociedades regidas pelo Código Civil, o prazo é de 90 dias (art. 1.122 CC)."
},
{
  id: "q22", gb: 22,
  banca: "ND", ano: 2007, prova: "OAB-SC — Exame de Ordem",
  tema: "Operações societárias", assunto: "Incorporação e fusão",
  incorreta: true,
  enunciado: "Assinale a alternativa INCORRETA:",
  alt: {
    A: "A fusão de duas sociedades pode modificar os direitos de seus credores.",
    B: "A deliberação dos sócios da sociedade incorporada deverá aprovar as bases da operação e o projeto de reforma do ato constitutivo.",
    C: "É vedado aos sócios votar o laudo de avaliação da sociedade de que façam parte.",
    D: "Aprovados os atos da incorporação, a incorporadora declarará extinta a incorporada, e promoverá a respectiva averbação no registro próprio."
  },
  gab: "A",
  exp: {
    A: "É a afirmação falsa, por isso é a resposta. A fusão não altera os direitos dos credores: a nova sociedade sucede as fundidas em todos os direitos e obrigações (art. 1.119 CC). O credor prejudicado pode, no máximo, pedir a anulação da operação (art. 1.122 CC).",
    B: "Esta afirmação é verdadeira (art. 1.117 CC) — por isso não é a resposta de uma questão que pede a INCORRETA.",
    C: "Esta afirmação é verdadeira (art. 1.120, §3º, CC) — por isso não é a resposta.",
    D: "Esta afirmação é verdadeira (art. 1.118 CC) — por isso não é a resposta."
  },
  fund: "Arts. 1.116 a 1.122 do Código Civil."
},
{
  id: "q23", gb: 23,
  banca: "VUNESP", ano: 2007, prova: "OAB-SP — Exame de Ordem",
  tema: "Títulos do agronegócio", assunto: "CDA e WA",
  enunciado: "O Certificado de Depósito Agropecuário (CDA)",
  alt: {
    A: "só pode ser transmitido junto com o warrant.",
    B: "pode ser emitido em momento diverso do warrant.",
    C: "deve ser emitido simultaneamente ao warrant.",
    D: "não constitui título executivo extrajudicial, ainda que acompanhado do warrant."
  },
  gab: "C",
  exp: {
    A: "CDA e WA podem ser transmitidos unidos ou separadamente, mediante endosso (art. 1º, §3º, da Lei 11.076/04).",
    B: "Não: CDA e WA são emitidos simultaneamente pelo depositário (art. 1º, §3º).",
    C: "Art. 1º, §3º, da Lei 11.076/04: CDA e WA são títulos unidos, emitidos simultaneamente pelo depositário, a pedido do depositante.",
    D: "A lei diz expressamente que CDA e WA são títulos executivos extrajudiciais (art. 1º, §4º, da Lei 11.076/04)."
  },
  fund: "Art. 1º, §§3º e 4º, da Lei 11.076/04."
},
{
  id: "q24", gb: 24,
  banca: "IV - UFG", ano: 2025, prova: "Câmara de Morrinhos/GO — Controlador interno",
  tema: "Operações societárias", assunto: "Classificação das operações",
  enunciado: "Considere os seguintes exemplos de reestruturação societária envolvendo empresas brasileiras do setor de saúde após a Covid-19.\n\nCenário: 1. A empresa Alfa S.A. absorveu integralmente a empresa Beta Ltda. Houve o encerramento da personalidade jurídica de Beta Ltda, cujos ativos e passivos foram integralmente transferidos para a Alfa S.A.\n\n2. A empresa Gama S.A. se uniu à empresa Delta S.A., originando uma nova empresa chamada Omega S.A., e ambas as empresas originais encerraram suas personalidades jurídicas.\n\n3. A empresa Épsilon S.A. decidiu dividir seus ativos em duas novas empresas, sendo uma parte transferida para a Zeta S.A. e outra parte para a Theta S.A., encerrando suas atividades.\n\nCom base no cenário descrito anteriormente, qual o tipo de reorganização societária em cada um dos casos?",
  alt: {
    A: "Alfa S.A. realizou uma fusão, Gama S.A. realizou uma incorporação, e Épsilon S.A. realizou uma cisão.",
    B: "Alfa S.A. realizou uma incorporação, Gama S.A. realizou uma fusão, e Épsilon S.A. realizou uma cisão.",
    C: "Alfa S.A. realizou uma fusão, Gama S.A. realizou uma cisão, e Épsilon S.A. realizou uma incorporação.",
    D: "Alfa S.A. realizou uma cisão, Gama S.A. realizou uma fusão, e Épsilon S.A. realizou uma incorporação.",
    E: "Alfa S.A. realizou uma incorporação, Gama S.A. realizou uma cisão, e Épsilon S.A. realizou uma fusão."
  },
  gab: "B",
  exp: {
    A: "Troca incorporação e fusão: Alfa absorveu uma sociedade já existente (incorporação); Gama e Delta criaram uma nova (fusão).",
    B: "1) Alfa absorve Beta, que se extingue → incorporação (art. 1.116 CC; art. 227 LSA). 2) Gama + Delta formam Omega e se extinguem → fusão (art. 1.119 CC; art. 228 LSA). 3) Épsilon verte seu patrimônio para Zeta e Theta e se extingue → cisão total (art. 229 LSA).",
    C: "Alfa não fez fusão (não surgiu sociedade nova); Gama não fez cisão (houve união, não divisão); Épsilon não fez incorporação (dividiu seu patrimônio).",
    D: "Alfa não fez cisão: ela recebeu todo o patrimônio de Beta. E Épsilon dividiu seu patrimônio — isso é cisão, não incorporação.",
    E: "Gama se uniu a Delta (fusão, não cisão), e Épsilon se dividiu (cisão, não fusão)."
  },
  fund: "Arts. 1.116 e 1.119 do CC; arts. 227 a 229 da Lei 6.404/76."
},
{
  id: "q25", gb: 25,
  banca: "Instituto Consulplan", ano: 2025, prova: "HEMOBRÁS — Analista (Auditoria Interna)",
  tema: "Operações societárias", assunto: "Fusão",
  enunciado: "Existem várias razões que motivam empresas a se fundirem ou adquirirem umas às outras, como a busca por mais eficiência, diminuição de custos ou mesmo uma nova estratégia de gestão. Essas transações também podem ser realizadas entre empresas de propriedade mútua ou entre uma empresa privada e uma empresa de capital aberto, seja por transformação, fusão, cisão e incorporação. Tibúrcio é contador e foi questionado por dois clientes do escritório de contabilidade sobre eventual fusão entre suas empresas. Nesse contexto, assinale a alternativa que expressa, corretamente, a informação a ser repassada por Tibúrcio.",
  alt: {
    A: "No caso de sociedades anônimas, a fusão independe de aprovação dos sócios acionistas.",
    B: "A fusão determina a extinção das sociedades que se unem para formar sociedade nova, que a elas sucederá nos direitos e obrigações.",
    C: "Na fusão, uma ou várias sociedades são absorvidas por outra, que lhes sucede em todos os direitos e obrigações, devendo todas aprová-la, na forma estabelecida para os respectivos tipos.",
    D: "Em reunião dos sócios de cada sociedade, deliberada a fusão e aprovado o projeto do ato constitutivo da nova sociedade, bem como o plano de distribuição do capital social, o patrimônio da nova sociedade será a soma dos registros contábeis das sociedades envolvidas."
  },
  gab: "B",
  exp: {
    A: "A fusão depende de deliberação dos sócios de cada sociedade, na forma do respectivo tipo (art. 1.120 CC); na S/A, aprovação em assembleia-geral (art. 228 LSA).",
    B: "Literal do art. 1.119 do CC (e art. 228 da LSA): a fusão extingue as sociedades que se unem para formar sociedade nova, que as sucede nos direitos e obrigações.",
    C: "Esse é o conceito de incorporação (art. 1.116 CC), não de fusão. Na fusão nenhuma sociedade “absorve” a outra — surge uma nova.",
    D: "Depois de deliberada a fusão e aprovado o projeto, a lei manda nomear peritos para avaliar o patrimônio de cada sociedade (art. 1.120, §1º, CC). Não há soma automática de registros contábeis."
  },
  fund: "Arts. 1.116, 1.119 e 1.120 do CC; art. 228 da LSA."
},
{
  id: "q26", gb: 26,
  banca: "CESPE / CEBRASPE", ano: 2024, prova: "TJ-PE — Serviços de Notas e Registros",
  tema: "Operações societárias", assunto: "Classificação das operações",
  enunciado: "Julgue os próximos itens, referentes às operações societárias.\n\nI — O ato de transformação está condicionado à liquidação ou dissolução da sociedade transformada.\n\nII — Uma vez aprovada a incorporação, a incorporada será extinta, devendo a incorporadora promover a respectiva averbação no registro próprio.\n\nIII — A fusão pressupõe extinção das sociedades que se unem, para dar origem a uma sociedade nova.\n\nAssinale a opção correta.",
  alt: {
    A: "Apenas o item I está certo.",
    B: "Apenas o item II está certo.",
    C: "Apenas os itens I e III estão certos.",
    D: "Apenas os itens II e III estão certos.",
    E: "Todos os itens estão certos."
  },
  gab: "D",
  exp: {
    A: "O item I é justamente o errado: a transformação independe de dissolução ou liquidação (art. 1.113 CC; art. 220 LSA).",
    B: "O item II está certo, mas o III também (art. 1.119 CC).",
    C: "O item I está errado (art. 1.113 CC).",
    D: "I errado — a transformação independe de dissolução ou liquidação (art. 1.113 CC). II certo — art. 1.118 CC. III certo — art. 1.119 CC.",
    E: "O item I está errado: transformação não exige dissolução nem liquidação."
  },
  fund: "Arts. 1.113, 1.118 e 1.119 do CC."
},
{
  id: "q27", gb: 27,
  banca: "Gama Consult", ano: 2024, prova: "Prefeitura de Inocência/MS — Auditor Fiscal",
  tema: "Operações societárias", assunto: "Transformação",
  enunciado: "Qual das seguintes operações societárias caracteriza-se pela alteração do tipo societário, sem dissolução da pessoa jurídica, e frequentemente depende do consentimento unânime dos sócios? (Arts. 1.113, 1.114 e 1.115 do Código Civil)",
  alt: {
    A: "Fusão.",
    B: "Transformação.",
    C: "Cisão.",
    D: "Incorporação."
  },
  gab: "B",
  exp: {
    A: "A fusão extingue as sociedades que se unem e cria uma nova (art. 1.119 CC) — não é simples mudança de tipo.",
    B: "Transformação: a sociedade muda de tipo sem dissolução ou liquidação (art. 1.113), depende do consentimento de todos os sócios salvo previsão no ato constitutivo (art. 1.114) e não prejudica os credores (art. 1.115).",
    C: "A cisão transfere parcelas do patrimônio para outras sociedades (art. 229 LSA). Não é mudança de tipo.",
    D: "A incorporação é a absorção de uma sociedade por outra, com extinção da incorporada (arts. 1.116 e 1.118 CC)."
  },
  fund: "Arts. 1.113 a 1.115 do CC; art. 220 da LSA."
},
{
  id: "q28", gb: 28,
  banca: "FUNDATEC", ano: 2024, prova: "AL-RS — Procurador",
  tema: "Operações societárias", assunto: "Transformação",
  enunciado: "“Mudança jurídica pela qual a sociedade mantém sua existência, mas altera seu ato constitutivo para assumir um novo tipo societário. A título de exemplo, uma sociedade limitada pode tornar-se sociedade anônima. A mudança independe de dissolução ou liquidação da sociedade, mas deve obediência aos preceitos reguladores da constituição e inscrição próprios do tipo em que vai converter-se, bem como depende do consentimento de todos sócios quotistas ou acionista, salvo a existência de situação diversa prevista no ato constitutivo. Tal mudança na estrutura jurídica da sociedade não modifica nem prejudica, em qualquer caso, os direitos dos credores, que continuarão, até o pagamento integral dos seus créditos, com as mesmas garantias que o tipo anterior de sociedade lhes oferecia” (Mamede, 2023). O trecho descreve o(a):",
  alt: {
    A: "Fusão de sociedades.",
    B: "Transformação de sociedades.",
    C: "Cisão de sociedades.",
    D: "Incorporação de sociedades.",
    E: "Desmembramento de cooperativas."
  },
  gab: "B",
  exp: {
    A: "Na fusão a sociedade não “mantém sua existência”: as sociedades que se unem se extinguem (art. 1.119 CC).",
    B: "Todos os elementos do texto são da transformação: mantém a pessoa jurídica, muda o tipo, independe de dissolução/liquidação (art. 1.113), exige consentimento de todos salvo previsão contratual (art. 1.114) e não prejudica credores (art. 1.115 CC; art. 222 LSA).",
    C: "Cisão é transferência de parcelas do patrimônio a outras sociedades (art. 229 LSA), não troca de tipo.",
    D: "Incorporação é absorção de uma sociedade por outra (art. 1.116 CC).",
    E: "Desmembramento de cooperativas é figura própria da Lei 5.764/71 e não corresponde à mudança de tipo descrita."
  },
  fund: "Arts. 1.113 a 1.115 do CC; arts. 220 a 222 da LSA."
},
{
  id: "q29", gb: 29,
  banca: "FAUEL", ano: 2023, prova: "Prefeitura de Cambé/PR — Contador",
  tema: "Operações societárias", assunto: "Incorporação",
  enunciado: "A reorganização societária é uma maneira de ajustar a composição de uma sociedade com o objetivo de alterar ou adaptar a sua atuação no mercado ou mesmo os sócios que a compõem. O processo pelo qual uma ou mais sociedades são absorvidas por outra, que lhes sucede em todos os direitos e obrigações é denominado:",
  alt: {
    A: "cisão.",
    B: "incorporação.",
    C: "fusão.",
    D: "alienação.",
    E: "composição."
  },
  gab: "B",
  exp: {
    A: "Cisão é a transferência de parcelas do patrimônio para outras sociedades (art. 229 LSA), não a absorção de uma sociedade inteira.",
    B: "Conceito literal de incorporação: uma ou várias sociedades são absorvidas por outra, que lhes sucede em todos os direitos e obrigações (art. 1.116 CC; art. 227 LSA).",
    C: "Na fusão ninguém é absorvido: as sociedades se extinguem e formam uma nova (art. 1.119 CC).",
    D: "Alienação (venda de bens ou de participação) não é operação de reorganização prevista na lei societária e não gera sucessão universal.",
    E: "“Composição” não é figura legal de reorganização societária."
  },
  fund: "Art. 1.116 do CC; art. 227 da LSA."
},
{
  id: "q30", gb: 30,
  banca: "IDECAN", ano: 2023, prova: "SEFAZ-RR — Técnico de Tributos Estaduais",
  tema: "Operações societárias", assunto: "Cisão",
  enunciado: "Considere que a sociedade A foi extinta logo após metade de seu capital social ter sido utilizado para constituir as sociedades X e Y. Nesse caso, é possível afirmar que houve:",
  alt: {
    A: "incorporação societária.",
    B: "loteamento societário.",
    C: "reincorporação societária.",
    D: "fusão societária.",
    E: "cisão societária."
  },
  gab: "E",
  exp: {
    A: "Na incorporação uma sociedade é absorvida por outra já existente; aqui A teve o patrimônio dividido para constituir X e Y.",
    B: "“Loteamento societário” não existe como figura legal.",
    C: "“Reincorporação societária” não existe como figura legal.",
    D: "Fusão é a união de sociedades para formar uma nova; aqui houve divisão de uma sociedade em outras.",
    E: "A transferiu parcelas do patrimônio para sociedades constituídas para esse fim (X e Y) e se extinguiu: cisão total (art. 229 LSA)."
  },
  fund: "Art. 229 da Lei 6.404/76."
},
{
  id: "q31", gb: 31,
  banca: "FGV", ano: 2023, prova: "CGE-SC — Auditor do Estado (Direito)",
  tema: "Operações societárias", assunto: "Cisão",
  enunciado: "A Companhia Abatedouro e Frigorífico Iporã do Oeste será objeto de cisão parcial do seu patrimônio para a sociedade Arvoredo Suinocultura Ltda., constituída em 2018.\n\nAcerca desta operação e considerando as disposições da Lei nº 6.404/76 sobre ela, assinale a única afirmativa correta.",
  alt: {
    A: "A cisão com versão de parcela de patrimônio em sociedade já existente, no caso a sociedade Arvoredo Suinocultura Ltda., obedecerá às disposições sobre constituição de subsidiária integral mediante permuta de ações.",
    B: "As quotas da sociedade limitada, integralizadas com parcelas de patrimônio da companhia, serão atribuídas a seus titulares, em substituição às ações extintas, na proporção das que possuíam; a atribuição em proporção diferente requer aprovação de mais da metade dos titulares das ações atingidas, inclusive aquelas sem direito a voto.",
    C: "Sem prejuízo da solidariedade entre a Companhia Abatedouro e Frigorífico Iporã do Oeste e a sociedade Arvoredo Suinocultura Ltda. pelas obrigações da primeira anteriores à cisão, a sociedade limitada sucede a companhia nos direitos e obrigações relacionados no ato da cisão.",
    D: "O ato de cisão parcial poderá estipular que a sociedade Arvoredo Suinocultura Ltda. responda apenas pelas obrigações que lhes forem transferidas; nesse caso, qualquer credor anterior poderá se opor à estipulação, em relação ao seu crédito, notificando a sociedade cindida no prazo de 60 dias, contados da data da publicação dos atos da cisão.",
    E: "A cisão envolvendo a Companhia Abatedouro e Frigorífico Iporã do Oeste e a sociedade Arvoredo Suinocultura Ltda. somente poderá ser efetivada se os peritos nomeados pelas assembleias atestarem que o valor do patrimônio líquido a ser vertido para a formação de capital social for, ao menos, igual a 3/4 (três quartos) do montante do capital a realizar."
  },
  gab: "C",
  exp: {
    A: "Cisão com versão para sociedade já existente segue as regras da incorporação (art. 229, §3º, LSA), não as da subsidiária integral.",
    B: "A atribuição em proporção diferente exige aprovação de todos os titulares, inclusive os de ações sem voto (art. 229, §5º, LSA) — não basta “mais da metade”.",
    C: "Junta o art. 229, §1º (a sociedade que absorve sucede a cindida nos direitos e obrigações relacionados no ato da cisão) com o art. 233 (cindida e absorvente respondem solidariamente pelas obrigações anteriores à cisão).",
    D: "A estipulação é possível, mas o prazo de oposição do credor é de 90 dias da publicação dos atos (art. 233, parágrafo único, LSA), não 60.",
    E: "O art. 226 da LSA exige que o patrimônio líquido vertido seja ao menos igual ao montante do capital a realizar — não 3/4."
  },
  fund: "Arts. 226, 229 e 233 da Lei 6.404/76."
},
{
  id: "q32", gb: 32,
  banca: "FGV", ano: 2025, prova: "TJ-SC — Juiz Substituto",
  tema: "Títulos do agronegócio", assunto: "CPR",
  enunciado: "Em embargos à execução ajuizados pelo executado de Cédula de Produto Rural (CPR) com Liquidação Financeira sem garantia cedular, foram alegados como matéria de defesa:\n\n(i) inexequibilidade do título, pois a causa de sua emissão foi a comercialização de insumos agrícolas pelo emitente, hipótese de cabimento exclusivo de CPR de liquidação física;\n\n(ii) invalidade da cláusula de correção do principal pela variação cambial, que substituiu a atualização monetária; e\n\n(iii) impossibilidade de fixação de taxa de juros flutuantes, devendo ser aplicada a taxa de juros fixa.\n\nConsiderando-se a legislação aplicável, é correto afirmar que:",
  alt: {
    A: "são procedentes todas as alegações, pois a CPR com liquidação física é a única modalidade cabível de emissão em decorrência da comercialização de insumos agrícolas pelo emitente; não é válida a cláusula de variação cambial como substitutiva à atualização monetária, bem como a taxa de juros flutuante é vedada em razão de a taxa de juros ser fixa;",
    B: "são procedentes as alegações quanto à cláusula de variação cambial, que não pode substituir a atualização monetária, e à taxa de juros, que deve ser fixa; porém, a CPR com liquidação financeira é a única modalidade cabível de emissão em decorrência da comercialização de insumos agrícolas pelo emitente;",
    C: "apenas a alegação quanto à taxa de juros é procedente, pois ela não pode ser flutuante; a CPR com liquidação financeira é a única modalidade cabível de emissão em decorrência da comercialização de insumos agrícolas pelo emitente; é válida a cláusula de variação cambial como substitutiva à atualização monetária;",
    D: "são improcedentes todas as alegações, pois a CPR com liquidação financeira é a única modalidade cabível de emissão em decorrência da comercialização de insumos agrícolas pelo emitente; é válida a cláusula de variação cambial, bem como a taxa de juros pode ser flutuante;",
    E: "apenas a alegação quanto à cláusula de variação cambial é procedente, pois ela não pode substituir a atualização monetária; a CPR com liquidação financeira é a única modalidade cabível de emissão em decorrência da comercialização de insumos agrícolas pelo emitente, e a taxa de juros pode ser flutuante."
  },
  gab: "D",
  exp: {
    A: "Todas as premissas estão invertidas. Para insumos agrícolas cabe exclusivamente a CPR com liquidação financeira (art. 4º-A, §4º, Lei 8.929/94), e a lei admite variação cambial e juros fixos ou flutuantes (art. 4º-A, I).",
    B: "Acerta sobre os insumos, mas erra o resto: o art. 4º-A, I, da Lei 8.929/94 admite variação cambial (como alternativa à atualização monetária) e taxa de juros “fixa ou flutuante”.",
    C: "A taxa de juros pode ser flutuante (art. 4º-A, I). Logo, também a alegação (iii) é improcedente.",
    D: "(i) improcedente: para insumos agrícolas (art. 1º, §2º, IV) cabe exclusivamente CPR com liquidação financeira (art. 4º-A, §4º). (ii) improcedente: a lei admite atualização monetária “ou” variação cambial (art. 4º-A, I). (iii) improcedente: taxa de juros “fixa ou flutuante” (art. 4º-A, I).",
    E: "A variação cambial é admitida pelo art. 4º-A, I, da Lei 8.929/94; logo, a alegação (ii) também é improcedente."
  },
  fund: "Lei 8.929/94, art. 1º, §2º, IV, e art. 4º-A, I e §4º (redação das Leis 13.986/20 e 14.421/22)."
},
{
  id: "q33", gb: 33,
  banca: "FGV", ano: 2025, prova: "TJ-SE — Juiz Substituto",
  tema: "Títulos do agronegócio", assunto: "CDA e WA",
  enunciado: "Cristóvão, na condição de depositante de produtos agropecuários nos armazéns de Japoatã Armazéns Gerais S/A, solicitou a emissão de Certificado de Depósito Agropecuário (CDA) e Warrant Agropecuário (WA). Os títulos foram emitidos na forma cartular.\n\nAcerca da emissão e circulação desses títulos, é correto afirmar que:",
  alt: {
    A: "o depositante outorgará, em caráter irrevogável, poderes ao depositário para transferir a propriedade do produto ao endossante do CDA ou ao seu avalista, na solicitação de emissão do CDA e do WA ao depositário;",
    B: "o depositante deverá devolver ao emitente, quando da emissão do CDA e do WA, o recibo de depósito, sob pena de não poder negociar nenhum dos títulos;",
    C: "o CDA e o WA serão emitidos em três vias, com as seguintes destinações: I. primeira via, ao depositante; II. segunda via, ao depositário, na qual constarão os recibos de entrega dos originais ao depositante; e III. a terceira via, ao depositário central no momento do depósito dos títulos para negociação;",
    D: "o prazo do depósito a ser consignado no CDA e no WA será de até seis meses, contado da data de sua emissão, podendo ser prorrogado pelo depositário a pedido do credor, que ajustará com o depositário, na oportunidade, as condições de depósito do produto, se necessário;",
    E: "o depósito do CDA e do WA em depositário central autorizado pelo Banco Central do Brasil é obrigatório, no prazo de 30 dias da data de emissão, precedido da entrega dos títulos à custódia de instituição legalmente autorizada para esse fim por meio de endosso-mandato."
  },
  gab: "E",
  exp: {
    A: "Os poderes irrevogáveis são para transferir a propriedade do produto ao endossatário do CDA (art. 6º, §1º, II, da Lei 11.076/04) — não ao endossante nem ao avalista.",
    B: "A lei não condiciona a negociação dos títulos à devolução do recibo de depósito. Emitidos CDA e WA, ela apenas dispensa a entrega de recibo de depósito (art. 6º, §3º).",
    C: "Na forma cartular são, no mínimo, duas vias: a primeira ao depositante e a segunda ao depositário, com os recibos de entrega (art. 8º). Não existe terceira via ao depositário central.",
    D: "O prazo do depósito é de até 1 ano, contado da emissão, prorrogável a pedido do credor (art. 13) — não seis meses.",
    E: "Art. 15 da Lei 11.076/04: o depósito em depositário central autorizado pelo BCB é obrigatório em 30 dias da emissão; na forma cartular, é precedido da entrega à custódia por endosso-mandato."
  },
  fund: "Arts. 6º, 8º, 13 e 15 da Lei 11.076/04."
},
{
  id: "q34", gb: 34,
  banca: "VUNESP", ano: 2024, prova: "DESENVOLVE-SP — Advogado",
  tema: "Títulos do agronegócio", assunto: "CPR",
  enunciado: "O título de crédito que representa uma promessa de entrega de produtos rurais, com ou sem garantias cedularmente constituídas, e cuja lei que o cria permita sua liquidação financeira, observadas as condições legalmente estipuladas, é",
  alt: {
    A: "o Certificado de Depósito Agropecuário.",
    B: "o Warrant Agropecuário.",
    C: "a Cédula de Produto Rural.",
    D: "o Certificado de Direitos Creditórios do Agronegócio.",
    E: "a Nota Promissória Rural."
  },
  gab: "C",
  exp: {
    A: "O CDA é promessa de entrega de produto depositado em armazém (art. 1º, §1º, Lei 11.076/04), emitido pelo depositário — não tem garantias cedulares nem liquidação financeira.",
    B: "O WA é promessa de pagamento em dinheiro, com penhor sobre o produto descrito no CDA (art. 1º, §2º, Lei 11.076/04).",
    C: "Literal do art. 1º da Lei 8.929/94: a CPR representa promessa de entrega de produtos rurais, com ou sem garantias cedularmente constituídas; o §1º permite a liquidação financeira.",
    D: "O CDCA é promessa de pagamento em dinheiro vinculada a direitos creditórios do agronegócio (art. 24, Lei 11.076/04).",
    E: "A Nota Promissória Rural é promessa de pagamento em dinheiro nas vendas a prazo de bens de natureza agrícola (DL 167/67), não promessa de entrega de produto."
  },
  fund: "Art. 1º da Lei 8.929/94."
},
{
  id: "q35", gb: 35,
  banca: "FGV", ano: 2024, prova: "TJ-MT — Juiz Substituto",
  tema: "Títulos do agronegócio", assunto: "CDCA",
  enunciado: "Dentre os títulos de crédito criados pela Lei nº 11.076/2004 e vinculados ao agronegócio, está o Certificado de Direitos Creditórios do Agronegócio (CDCA). Trata-se de título nominativo, de livre negociação e representativo de promessa de pagamento em dinheiro.\n\nOutra característica do CDCA é o fato de que:",
  alt: {
    A: "sua emissão é exclusiva de sociedades limitadas ou cooperativas dedicadas às atividades agropecuárias ou de comercialização, beneficiamento ou industrialização de produtos agropecuários, florestais, aquícolas e extrativos;",
    B: "o valor do título não pode exceder o valor total dos direitos creditórios do agronegócio a ele vinculados;",
    C: "se trata de título executivo extrajudicial se protestado por falta de pagamento perante o tabelionato de registro de protestos;",
    D: "o emitente responde pelo pagamento em dinheiro perante os beneficiários originários e endossatários, sendo equiparado ao emitente da nota promissória, como obrigado principal;",
    E: "o título confere propriedade fiduciária ao beneficiário sobre os direitos creditórios a eles vinculados, independentemente de convenção, desde que haja registro do título perante o oficial de registro de títulos e documentos."
  },
  gab: "B",
  exp: {
    A: "A emissão é exclusiva de cooperativas agropecuárias e de outras pessoas jurídicas que atuem na comercialização, beneficiamento ou industrialização de produtos e insumos agropecuários (art. 24, §1º, Lei 11.076/04) — não se restringe a limitadas ou cooperativas.",
    B: "Art. 28 da Lei 11.076/04: o valor do CDCA (e da LCA) não pode exceder o valor total dos direitos creditórios do agronegócio a ele vinculados.",
    C: "O CDCA já é título executivo extrajudicial por força de lei (art. 24, caput), independentemente de protesto.",
    D: "A Lei 11.076/04 não traz essa equiparação ao emitente de nota promissória. A alternativa inventa uma regra.",
    E: "O CDCA confere direito de penhor (não propriedade fiduciária) sobre os direitos creditórios vinculados, independentemente de convenção (art. 32) — e sem a exigência de registro citada."
  },
  fund: "Arts. 24, 28 e 32 da Lei 11.076/04."
},
{
  id: "q36", gb: 36,
  banca: "FUNDATEC", ano: 2024, prova: "IF Sul-MG — Professor (Administração)",
  tema: "Mercado financeiro", assunto: "Warrants",
  enunciado: "Recentemente nomeada para o cargo de Docente do Ensino Superior, Claudia foi convidada a palestrar em um importante evento sobre Administração e Mercados Financeiros Contemporâneos, abordando o tratamento jurídico, contábil e econômico dos warrants. Em relação ao warrant, assinale a alternativa correta.",
  alt: {
    A: "São títulos que atribuem ao seu titular um direito de negociar (comprar ou vender) um ativo, por um prazo estabelecido, normalmente de longo prazo, e por um preço previamente fixado, conhecido por preço de exercício.",
    B: "São títulos que atribuem ao seu titular um direito de trocar o ativo possuído por outro e em cujo instrumento de compra de um título conversível constam explicitadas todas as condições de conversibilidade do título adquirido em outro.",
    C: "São títulos de renda fixa de longo prazo e têm por objetivo alongar o perfil de captação dos bancos, oferecendo maior possibilidade de ampliação do crédito na economia.",
    D: "Constituem-se em empréstimos contratados por instituições financeiras do mercado de capitais e repassados a empresas carentes de recursos para investimentos de longo prazo.",
    E: "Envolvem a transformação de algum ativo a receber no futuro em uma security (título ou valor mobiliário), e respectiva negociação no mercado financeiro."
  },
  gab: "A",
  exp: {
    A: "No mercado financeiro, warrant é o título que dá ao titular o direito (não a obrigação) de comprar ou vender um ativo, por prazo determinado — em geral longo — e a um preço prefixado (preço de exercício), como uma opção.",
    B: "Descreve um título conversível (ex.: debênture conversível em ações), em que se troca o ativo possuído por outro.",
    C: "Descreve a Letra Financeira, título de renda fixa de longo prazo usado pelos bancos para alongar a captação.",
    D: "Descreve operações de repasse (ex.: recursos do BNDES repassados por bancos a empresas).",
    E: "Descreve a securitização: transformar recebíveis futuros em títulos negociáveis."
  },
  fund: "Conceito de mercado financeiro. Não confundir com o warrant de armazéns gerais (Dec. 1.102/1903) nem com o Warrant Agropecuário (Lei 11.076/04)."
},
{
  id: "q37", gb: 37,
  banca: "FUNDATEC", ano: 2024, prova: "IF Sul-MG — Professor (Administração)",
  tema: "Mercado financeiro", assunto: "Warrants",
  enunciado: "Com base na literatura e nas normativas aplicáveis ao mercado financeiro, assinale a alternativa que apresenta a definição correta de warrant.",
  alt: {
    A: "Retorno (rendimento) produzido por um investimento, geralmente expresso em porcentagem.",
    B: "Produto financeiro emitido por uma empresa que concede ao investidor o direito de adquirir, no futuro, certa quantidade de ações da sociedade por um preço preestabelecido quando de sua emissão, sendo semelhante a uma opção de compra na qual o ativo objeto são as ações.",
    C: "É um processo de aumento de capital social através da emissão de novas ações e consequente colocação desses valores junto ao público em geral.",
    D: "Transferência, parcial ou total, a todos os demais acionistas de uma companhia das condições e preços negociados pelos controladores por ocasião da alienação do controle acionário.",
    E: "Corresponde à emissão de um título negociável no mercado lastreado em algum ativo da empresa emitente e tem por objetivo levantar recursos no mercado."
  },
  gab: "B",
  exp: {
    A: "Isso é rentabilidade (yield), não warrant.",
    B: "Warrant de subscrição: emitido pela empresa, dá direito de adquirir ações dela no futuro a preço fixado na emissão — funciona como uma opção de compra sobre as ações (no Brasil, é próximo do bônus de subscrição, art. 75 LSA).",
    C: "Descreve uma oferta pública de ações (subscrição pública para aumento de capital).",
    D: "Descreve o tag along (art. 254-A LSA).",
    E: "Descreve a emissão de título lastreado em ativos (securitização), não o warrant."
  },
  fund: "Conceito de mercado de capitais; cf. art. 75 da LSA (bônus de subscrição)."
},
{
  id: "q38", gb: 38,
  banca: "FGV", ano: 2023, prova: "Câmara dos Deputados — Consultor Legislativo",
  tema: "Títulos do agronegócio", assunto: "CIR",
  enunciado: "A Lei nº 13.986, de 07 de abril de 2020, além de instituir o Fundo Garantidor Solidário (FGS) e o patrimônio rural em afetação, criou a Cédula Imobiliária Rural (CIR), acerca da qual é correto afirmar que",
  alt: {
    A: "é título de crédito que representa, cumulativamente, ordem de pagamento em dinheiro, decorrente de operação de crédito de qualquer modalidade, e que seja garantia da operação de crédito, nas hipóteses em que não haja o pagamento da operação até a data do vencimento.",
    B: "deverá ser emitida sob a forma escritural, mediante lançamento em sistema de escrituração autorizado a funcionar pelo Banco Central do Brasil.",
    C: "poderá receber aval, que constará do registro ou do depósito centralizado de ativos financeiros e de valores mobiliários, sendo vedados os avais parcial e sucessivo.",
    D: "aplicam-se as normas de direito cambial, com as seguintes modificações: (i) os endossos deverão ser completos e (ii) apenas o primeiro endossante responde pelo pagamento, os demais somente pela existência da obrigação.",
    E: "poderá ser negociada somente nos mercados regulamentados de valores mobiliários quando registrada ou depositada em entidade autorizada pelo Banco Central do Brasil a exercer a atividade de registro ou depósito centralizado de ativos financeiros e de valores mobiliários."
  },
  gab: "E",
  exp: {
    A: "A CIR representa promessa (não ordem) de pagamento em dinheiro e, cumulativamente, a obrigação de entregar o imóvel rural (ou fração) vinculado ao patrimônio rural em afetação, se não houver pagamento (art. 17 da Lei 13.986/20).",
    B: "A forma escritural é possibilidade, não obrigação: a CIR pode ser cartular ou escritural (Lei 13.986/20).",
    C: "A lei admite o aval, lançado no registro/depósito ou na cártula, mas não veda aval parcial nem sucessivo — essa restrição foi inventada.",
    D: "Os endossos devem ser completos, mas todos os endossantes respondem apenas pela existência da obrigação (art. 29 da Lei 13.986/20). Não há “primeiro endossante” que responda pelo pagamento.",
    E: "Art. 23 da Lei 13.986/20: a CIR só pode ser negociada em mercados regulamentados de valores mobiliários quando registrada ou depositada em entidade autorizada pelo BCB."
  },
  fund: "Arts. 17 a 29 da Lei 13.986/20."
},
{
  id: "q39", gb: 39,
  banca: "FGV", ano: 2023, prova: "Câmara dos Deputados — Consultor Legislativo",
  tema: "Armazéns gerais", assunto: "Conhecimento de depósito e warrant",
  enunciado: "Paranoá Importação e Comércio de Eletrônicos S/A depositou produtos manufaturados adquiridos na China nos Armazéns Gerais Samambaia Ltda. A pedido do depositante foram emitidos conhecimentos de depósito e warrants.\n\nDurante o prazo de depósito, todos os warrants foram endossados para Financeira Lago Sul S/A.\n\nNo dia do vencimento dos títulos, o portador não recebeu o pagamento e verificou que não se achava consignada com o depositante a importância do seu crédito e juros.\n\nConsiderados os fatos narrados e a legislação sobre os títulos de crédito mencionados, é correto afirmar que",
  alt: {
    A: "o portador dos warrants deverá interpor o respectivo protesto por falta de pagamento nos dois dias úteis seguintes ao do vencimento, sob pena de perda do direito de regresso em face do primeiro endossante e do emitente.",
    B: "o portador dos warrants promoverá a venda das mercadorias especificadas no título em leilão, por intermédio do corretor ou leiloeiro que escolher, exceto nas hipóteses de falência ou recuperação judicial, que suspenderão ou interromperão a venda anunciada.",
    C: "o corretor ou leiloeiro, depois de avisar o administrador do armazém geral, anunciará pela imprensa o leilão, com antecedência de quatro dias, especificando as mercadorias conforme as declarações dos warrants, o lugar onde podem ser examinadas e declarando o dia e hora da venda e suas condições.",
    D: "efetuada a venda em leilão das mercadorias warrantadas, a quantia reservada para o pagamento do portador dos warrants será depositada judicialmente por sua conta, quando não reclamada no prazo de noventa dias da data da venda da mercadoria.",
    E: "se o portador dos warrants não ficar integralmente pago, em virtude da insuficiência do produto líquido da venda em leilão, terá ação para haver o saldo do emitente do conhecimento de depósito, sendo de três anos o prazo prescricional para essa ação, contado do dia do vencimento dos warrants."
  },
  gab: "C",
  exp: {
    A: "Sem protesto tempestivo, o portador não perde a ação contra o primeiro endossador do warrant — ao contrário, é exatamente ela (e a contra os endossadores do conhecimento de depósito) que ele conserva (art. 23, §7º, Dec. 1.102/1903).",
    B: "Falência, liquidação ou morte do devedor não suspendem nem interrompem a venda anunciada (art. 23, §5º, Dec. 1.102/1903).",
    C: "Reproduz o art. 23, §3º, do Dec. 1.102/1903: o corretor/leiloeiro avisa o administrador do armazém e anuncia o leilão pela imprensa com antecedência de quatro dias, especificando mercadorias, local de exame, dia, hora e condições.",
    D: "O prazo é de 30 dias depois da venda (art. 24, §4º, c/c art. 10, §3º, Dec. 1.102/1903), não 90.",
    E: "A ação pelo saldo é contra os endossadores anteriores, solidariamente, e o prazo corre do dia da venda, não do vencimento (art. 25, Dec. 1.102/1903)."
  },
  fund: "Arts. 23 a 25 do Decreto 1.102/1903."
},
{
  id: "q40", gb: 40,
  banca: "FGV", ano: 2023, prova: "TJ-SE — Atividade Notarial e de Registro",
  tema: "Teoria geral dos títulos", assunto: "Protesto e execução",
  enunciado: "Não há uma regra uniforme no direito cambiário quanto à necessidade de protesto prévio de título de crédito para a cobrança pelo portador em face de coobrigado. Há títulos em que o protesto é necessário para assegurar o direito de ação do portador e outros em que há dispensa expressa de tal providência.\n\nConsiderando tal realidade, todos os títulos de crédito em que é dispensado o protesto por falta de pagamento para a cobrança de coobrigado são:",
  alt: {
    A: "warrant, letra de câmbio, nota promissória rural e certificado de direitos creditórios do agronegócio;",
    B: "cédula de produto rural, cédula de crédito bancário, letra de crédito do agronegócio e duplicata rural;",
    C: "duplicata de prestação de serviço, conhecimento de depósito, warrant agropecuário e cédula de produto rural;",
    D: "duplicata rural, cheque, letra de câmbio e cédula imobiliária rural;",
    E: "certificado de direitos creditórios do agronegócio, nota promissória, certificado de depósito agropecuário e cédula de crédito bancário."
  },
  gab: "B",
  exp: {
    A: "Warrant (art. 23 do Dec. 1.102/1903) e letra de câmbio (art. 53 LUG) exigem protesto para cobrar coobrigados.",
    B: "Todos dispensam: CPR (art. 10, III, Lei 8.929/94), CCB (art. 44, Lei 10.931/04), LCA (art. 44, II, Lei 11.076/04) e duplicata rural (art. 60, DL 167/67).",
    C: "Duplicata de prestação de serviço (art. 13, §4º, Lei 5.474/68) e conhecimento de depósito (Dec. 1.102/1903) exigem protesto.",
    D: "Cheque (art. 47, II, Lei 7.357/85 — protesto ou declaração equivalente) e letra de câmbio (art. 53 LUG) exigem protesto.",
    E: "Nota promissória exige protesto para cobrar endossantes (arts. 53 e 77 LUG)."
  },
  fund: "Lei 8.929/94, art. 10, III; Lei 10.931/04, art. 44; Lei 11.076/04, art. 44; DL 167/67, art. 60."
},
{
  id: "q41", gb: 41,
  banca: "IBAM", ano: 2023, prova: "CAU-RJ — Advogado",
  tema: "Cessão de crédito", assunto: "Cessão de crédito hipotecário",
  enunciado: "O cessionário de crédito hipotecário:",
  alt: {
    A: "é proibido de fazer averbar a cessão no registro do imóvel",
    B: "tem o dever de fazer averbar a cessão no registro do imóvel",
    C: "tem o direito de fazer averbar a cessão no registro do imóvel",
    D: "tem o dever de fazer registrar por escritura pública a cessão no registro do imóvel",
    E: "tem o dever de fazer registrar por instrumento particular a cessão no registro do imóvel"
  },
  gab: "C",
  exp: {
    A: "Não há proibição; a lei assegura ao cessionário a averbação (art. 289 CC).",
    B: "A averbação é um direito (faculdade) do cessionário, não um dever (art. 289 CC).",
    C: "Literal do art. 289 do CC: o cessionário de crédito hipotecário tem o direito de fazer averbar a cessão no registro do imóvel.",
    D: "Não é dever, e a lei não fala em registro por escritura pública — fala em averbação, como direito.",
    E: "Não é dever, e a lei não fala em registro por instrumento particular — fala em averbação, como direito."
  },
  fund: "Art. 289 do Código Civil."
},
{
  id: "q42", gb: 42,
  banca: "FGV", ano: 2023, prova: "TJ-ES — Juiz Substituto",
  tema: "Cédulas de crédito", assunto: "Cédula de crédito industrial",
  enunciado: "Massas Alimentícias Boa Família S/A contraiu três financiamentos com o Banco de Itaguaçu S/A, todos para propiciar o incremento da atividade Industrial de suas duas plantas, situadas em Pancas/ES e Ponte de Itabapoana/ES. Foram vinculadas aos financiamentos cédulas de crédito Industrial com garantia fiduciária de diversos bens da emitente, incluindo a cessão fiduciária de títulos de crédito à ordem (duplicatas e notas promissórias).\n\nEm razão da inadimplência de obrigações constantes de um dos contratos, o Banco de Itaguaçu S/A realizou a cobrança judicial da divida de todos os financiamentos concedidos à mutuária, inclusas as cédulas emitidas. Não houve aviso ou interpelação judicial prévia nem aponte das cédulas a protesto por falta de pagamento.\n\nEm embargos à execução, Massas Alimentícias Boa Família S/A Sustenta que: (i) não poderia o credor cobrar antecipadamente todos os financiamentos, pois a maior parte do débito não tem relação com o contrato inadimplido, já que o credor está estendendo o inadimplemento de um contrato a outros; (ii) o credor está cobrando comissão de fiscalização — prevista no contrato — com valor capitalizado, o que configura abuso e excesso de execução; e (iii) a garantia de cessão fiduciária dos títulos de crédito deve ser excluída por não ter relação com a atividade industrial. Autos conclusos, a decisão é no sentido de julgar os embargos:",
  alt: {
    A: "procedentes, pois o inadimplemento de um dos contratos não se estende aos demais e às cédulas, a capitalização da comissão de fiscalização é abusiva e a cessão fiduciária de títulos de crédito não pode servir como garantia de cédulas industriais;",
    B: "procedentes em parte, no sentido de acatar a alegação de abusividade da capitalização da comissão de fiscalização e do vencimento antecipado dos demais financiamentos e cédulas, rejeitando a alegação quanto à exclusão da garantia fiduciária de títulos de crédito;",
    C: "improcedentes em parte, rejeitando apenas a alegação do vencimento antecipado dos demais contratos e das cédulas, e procedentes as alegações de abusividade da capitalização da comissão de fiscalização e da exclusão de garantia fiduciária sobre títulos de crédito;",
    D: "improcedentes, pois o inadimplemento de um dos contratos se estende aos demais e às cédulas, a capitalização da Comissão de fiscalização é facultada ao credor e a cessão fiduciária de títulos de crédito pode servir como garantia fiduciária de cédulas industriais;",
    E: "improcedentes em parte, acatando a alegação quanto à exclusão da garantia fiduciária de títulos de crédito e rejeitando as alegações de abusividade da capitalização da comissão de fiscalização e do vencimento antecipado dos demais financiamentos e das cédulas."
  },
  gab: "D",
  exp: {
    A: "As três alegações são improcedentes: o DL 413/69 permite o vencimento antecipado de todos os financiamentos (art. 11, §1º), faculta a capitalização de juros e da comissão de fiscalização (art. 11, §2º; art. 14, V) e admite alienação fiduciária como garantia da cédula (art. 19, II), inclusive cessão fiduciária de títulos de crédito (art. 66-B, §3º, Lei 4.728/65).",
    B: "Acolhe duas alegações que a lei afasta: o vencimento antecipado de todos os financiamentos é expressamente permitido (art. 11, §1º) e a capitalização da comissão de fiscalização é faculdade do credor (art. 11, §2º).",
    C: "A capitalização da comissão de fiscalização é permitida (art. 11, §2º; art. 14, V) e a cessão fiduciária de títulos é garantia admitida (art. 19, II, DL 413/69).",
    D: "Inadimplida uma obrigação, a dívida vence antecipadamente, sem aviso ou interpelação, e o credor pode considerar vencidos todos os financiamentos do emitente (art. 11 e §1º); a inadimplência faculta capitalizar juros e comissão de fiscalização (art. 11, §2º); e a cédula pode ter garantia fiduciária (art. 19, II), incluindo cessão fiduciária de títulos.",
    E: "A cessão fiduciária de títulos de crédito é garantia válida para cédula industrial (art. 19, II, DL 413/69; art. 66-B, §3º, Lei 4.728/65)."
  },
  fund: "DL 413/69, arts. 11, 14, V, e 19; Lei 4.728/65, art. 66-B, §3º."
},
{
  id: "q43", gb: 43,
  banca: "CESPE / CEBRASPE", ano: 2023, prova: "TJ-SC — Serviços de Notas e Registros (Remoção)",
  tema: "Teoria geral dos títulos", assunto: "Teorias dos títulos de crédito",
  enunciado: "Entre as teorias relativas aos títulos de crédito, a legislação brasileira se vincula",
  alt: {
    A: "à teoria da criação, tão somente.",
    B: "à teoria da emissão, apenas.",
    C: "à teoria da criação e à teoria da emissão, apenas.",
    D: "à teoria da declaração unilateral de vontade, tão somente.",
    E: "ora à teoria da criação, ora à teoria da emissão, ora à teoria da declaração unilateral de vontade."
  },
  gab: "E",
  exp: {
    A: "O direito brasileiro não adota uma teoria única. A teoria da criação aparece, por exemplo, no título ao portador, cuja prestação é devida mesmo que ele circule contra a vontade do emitente (art. 905, parágrafo único, CC) — mas não é a única.",
    B: "A teoria da emissão (obrigação nasce quando o emitente entrega voluntariamente o título) convive com outras soluções; não é exclusiva.",
    C: "Deixa de fora a declaração unilateral de vontade, que a banca considera também presente no ordenamento.",
    D: "A declaração unilateral de vontade não é a única base: há dispositivos que seguem a criação e a emissão.",
    E: "Gabarito da banca: a legislação brasileira é eclética e, conforme o título e a situação, adota soluções da teoria da criação, da emissão e da declaração unilateral de vontade."
  },
  fund: "Doutrina; arts. 887 e 905 do Código Civil."
},
{
  id: "q44", gb: 44,
  banca: "Avança SP", ano: 2023, prova: "Prefeitura de São Lourenço da Serra/SP — Tesoureiro",
  tema: "Nota promissória", assunto: "Conceito",
  enunciado: "É um título de crédito que representa uma promessa de pagamento feita pelo próprio devedor em favor de um credor. Equivale a uma promessa unilateral de pagamento, que deverá ocorrer à vista ou a prazo, envolvendo certo montante. Pela sua característica de ser emitido pelo devedor, este título não costuma ser utilizado em operações comerciais de venda. O enunciado está a se referir à:",
  alt: {
    A: "Ação Preferencial.",
    B: "Debênture.",
    C: "Nota Promissória.",
    D: "Letra Hipotecária.",
    E: "Letra Imobiliária."
  },
  gab: "C",
  exp: {
    A: "Ação preferencial é fração do capital social de uma S/A, com vantagens patrimoniais (art. 17 LSA). Não é promessa de pagamento.",
    B: "Debênture é valor mobiliário emitido por S/A, em série, para captar recursos de investidores (art. 52 LSA) — não uma promessa individual do devedor ao seu credor.",
    C: "A nota promissória é promessa de pagamento feita pelo próprio devedor (emitente/subscritor) em favor do beneficiário (art. 75 LUG). Por isso não é usada para cobrar vendas — para isso existe a duplicata, sacada pelo vendedor.",
    D: "Letra hipotecária é título emitido por instituições financeiras, lastreado em créditos hipotecários.",
    E: "Letra imobiliária é título emitido por entidades do Sistema Financeiro da Habitação."
  },
  fund: "Arts. 75 a 78 da LUG."
},
{
  id: "q45", gb: 45,
  banca: "FUNDATEC", ano: 2023, prova: "BRDE — Analista de Projetos (Direito)",
  tema: "Cédulas de crédito", assunto: "CCB e CCI",
  enunciado: "Sobre as cédulas de crédito bancário e títulos de crédito imobiliário, à luz da regulamentação apresentada pela Lei nº 10.931/2004, assinale a alternativa correta.",
  alt: {
    A: "A Cédula de Crédito Imobiliário (CCI), será emitida pelo credor do crédito imobiliário e somente poderá ser integral.",
    B: "A Cédula de Crédito Bancário (CCB), é título de crédito emitido, por pessoa física ou jurídica, em favor de instituição financeira ou de entidade a esta equiparada, representando promessa de pagamento em dinheiro, decorrente de operação de crédito, de qualquer modalidade.",
    C: "A CCB deverá ser sempre emitida, com garantia, real ou fidejussória, cedularmente constituída.",
    D: "Dentre os requisitos essenciais da CCB está o nome da instituição credora, vedada a inclusão de cláusula à ordem.",
    E: "Nos contratos de comercialização de imóveis, de financiamento imobiliário em geral e nos de arrendamento mercantil de imóveis, excetuados os títulos e valores mobiliários por eles originados, com prazo mínimo de trinta e seis meses, é admitida estipulação de cláusula de reajuste, com periodicidade mensal, por índices de preços setoriais ou gerais ou pelo índice de remuneração básica dos depósitos de poupança."
  },
  gab: "B",
  exp: {
    A: "A CCI pode ser integral (todo o crédito) ou fracionária (parte dele) (art. 18, §1º, Lei 10.931/04).",
    B: "Literal do art. 26 da Lei 10.931/04.",
    C: "A CCB pode ser emitida com ou sem garantia, real ou fidejussória (art. 27).",
    D: "O nome da instituição credora é requisito, mas a CCB pode conter cláusula à ordem (art. 29, IV).",
    E: "O art. 46 admite o reajuste mensal também nos títulos e valores mobiliários originados desses contratos (“bem como”), e não “excetuados”."
  },
  fund: "Arts. 18, 26, 27, 29 e 46 da Lei 10.931/04."
},
/* ---------- Discursivas (só Grau A) ---------- */
{
  id: "d13", ga: 13, tipo: "discursiva",
  banca: "FGV", ano: 2021, prova: "OAB — XXXIII Exame de Ordem (2ª fase)",
  tema: "Nota promissória", assunto: "Prescrição e ação monitória",
  enunciado: "Laminação Alto Taquari Ltda. emitiu nota promissória em favor do Banco Araputanga S/A no valor de R$ 29.000,00 (vinte e nove mil reais), endossada para Avícola Colíder Ltda. Após a prescrição da pretensão à execução do título, o endossatário ajuizou ação monitória em face do subscritor e do endossante no lugar do pagamento, Pedra Preta/MT, para ser ressarcido do valor do título e consectários legais. O endossante alegou sua ilegitimidade passiva diante da ocorrência da prescrição da ação cambial. O subscritor alegou que o autor pleiteia valor superior ao devido.\n\nObs.: fundamente suas respostas. A mera citação do dispositivo legal não confere pontuação.",
  itens: [
    {
      letra: "A", pergunta: "Procede a alegação do endossante de ilegitimidade passiva?", valor: 0.65,
      resposta: "Sim. Com a prescrição da ação cambial, o credor somente poderá exigir o valor da dívida e consectários legais do devedor principal, que na nota promissória é o subscritor, equiparado ao aceitante da letra de câmbio. Os coobrigados ficaram desonerados com a prescrição. Amparo legal: art. 48 do Decreto nº 2.044/1908 c/c art. 78, 1ª alínea, do Decreto nº 57.663/66.",
      criterios: [
        { t: "Disse que sim e que, prescrita a ação cambial, só se cobra do devedor principal — o subscritor, equiparado ao aceitante", p: 0.30 },
        { t: "Disse que os coobrigados (endossante) ficaram desonerados com a prescrição", p: 0.25 },
        { t: "Citou art. 48 do Dec. 2.044/1908 c/c art. 78 da LUG", p: 0.10 }
      ]
    },
    {
      letra: "B", pergunta: "Que providência o subscritor deve tomar diante da alegação que suscitou?", valor: 0.60,
      resposta: "O subscritor (réu) deve declarar de imediato o valor que entende correto, apresentando demonstrativo discriminado e atualizado da dívida, com fundamento no art. 702, §2º, do CPC.",
      criterios: [
        { t: "Declarar de imediato o valor que entende correto", p: 0.20 },
        { t: "Apresentar demonstrativo discriminado e atualizado da dívida", p: 0.30 },
        { t: "Citou art. 702, §2º, do CPC", p: 0.10 }
      ]
    }
  ],
  fund: "Art. 48 do Dec. 2.044/1908; art. 78 da LUG; art. 702, §2º, do CPC."
},
{
  id: "d14", ga: 14, tipo: "discursiva",
  banca: "FGV", ano: null, prova: "OAB — Exame de Ordem (2ª fase)",
  tema: "Nota promissória", assunto: "Solidariedade, protesto e prescrição",
  enunciado: "Miranda, em 28 de fevereiro de 2018, subscreveu nota promissória à vista, no valor R$ 35.000,00, contendo cláusula “sem despesas” em favor de Ladário. Antes da apresentação a pagamento, o título foi avalizado em branco por Glória e endossado a Ribas. A apresentação a pagamento do título ao subscritor foi realizada no mesmo dia de sua emissão, não tendo sido adimplida a obrigação.\n\nProposta ação cambial pelo portador em face de Ladário no dia 1º de abril de 2019, este invocou carência do direito de ação do autor pela ausência do protesto por falta de pagamento e a ocorrência da prescrição.\n\nObs.: fundamente suas respostas. A mera citação do dispositivo legal não confere pontuação.",
  itens: [
    {
      letra: "A", pergunta: "Quem são os obrigados cambiários na nota promissória descrita no enunciado? Há solidariedade entre eles?", valor: 0.50,
      resposta: "Os obrigados cambiários são o subscritor da nota promissória Miranda, sua avalista Glória (aval em branco é dado em favor do subscritor, com base no art. 77, última alínea, do Decreto nº 57.663/66 — LUG) e o endossante Ladário, que respondem solidariamente pelo pagamento perante o endossatário Ribas, com fundamento no art. 77 c/c art. 47 da LUG.",
      criterios: [
        { t: "Identificou o subscritor Miranda", p: 0.20 },
        { t: "Identificou a avalista Glória (aval em branco favorece o subscritor)", p: 0.10 },
        { t: "Identificou o endossante Ladário", p: 0.10 },
        { t: "Respondem solidariamente — art. 77 c/c art. 47 da LUG", p: 0.10 }
      ]
    },
    {
      letra: "B", pergunta: "Procedem as alegações invocadas por Ladário na ação cambial?", valor: 0.75,
      resposta: "B1) Prescrição: o argumento procede, pois o prazo de 1 ano é contado do dia da apresentação a pagamento, que é o do vencimento no título à vista (28/02/2018), com fundamento no art. 77 c/c art. 70, 2ª alínea, da LUG. A ação foi proposta em 01/04/2019, depois de 28/02/2019.\n\nB2) Falta de protesto: o argumento é improcedente, pois a cláusula “sem despesas” dispensa o portador de promover o protesto para exercer seus direitos de ação em face de quaisquer dos signatários, de acordo com o art. 77 c/c art. 46 da LUG.",
      criterios: [
        { t: "Prescrição procede: 1 ano contado da apresentação/vencimento do título à vista (28/02/2018)", p: 0.25 },
        { t: "Citou art. 77 c/c art. 70, 2ª alínea, da LUG", p: 0.10 },
        { t: "Protesto improcede: a cláusula “sem despesas” dispensa o protesto contra qualquer signatário", p: 0.30 },
        { t: "Citou art. 77 c/c art. 46 da LUG", p: 0.10 }
      ]
    }
  ],
  fund: "Arts. 46, 47, 70, 77 e 78 da LUG."
}
];
