// Guides en portugais du Brésil (texte de base : src/lib/guides.ts).
import type { GuideText } from '../types.ts';

const guides: Record<string, GuideText> = {
  'verifier-terre': {
    title: 'Saber se a terra está seca',
    summary: 'O gesto que evita a maioria dos erros de rega.',
    steps: [
      { title: 'Enfie um dedo', text: 'Enfie o indicador na terra até a segunda falange, uns 2 a 3 cm, perto da borda do vaso.' },
      { title: 'Sinta a textura', text: 'Seca e esfarelando: é hora de regar. Fresca ou grudenta: a planta ainda tem água.' },
      { title: 'Sinta o peso do vaso', text: 'Um vaso seco é bem mais leve. Levante-o logo depois de regar para memorizar a diferença.' },
      { title: 'Olhe a planta', text: 'Folhas murchas ou terra descolando do vaso: sinais de sede. Folhas amarelas com a terra úmida: água demais.' },
      { title: 'Conte para o Mind the Pot', text: 'Ainda úmida? Toque em “Ainda úmida”: o ritmo fica mais espaçado na próxima vez, sem culpa.' },
    ],
  },
  'bien-arroser': {
    title: 'Regar do jeito certo',
    summary: 'Menos vezes, mas a fundo: as raízes adoram.',
    steps: [
      { title: 'Água em temperatura ambiente', text: 'Água fria pode dar um choque nas raízes. Deixe o regador descansar algumas horas: parte do cloro também evapora.' },
      { title: 'Regue até escorrer', text: 'Despeje devagar sobre toda a superfície até a água sair pelo furo de drenagem: assim o torrão inteiro fica úmido.' },
      { title: 'Esvazie o pratinho', text: 'Depois de 15 minutos, jogue fora a água que sobrou no pratinho ou no cachepô. Raízes encharcadas acabam apodrecendo.' },
      { title: 'De preferência de manhã', text: 'A planta aproveita a água durante o dia e as folhas secam antes da noite.' },
      { title: 'Adapte à estação', text: 'Menos no inverno, mais no verão. Com o ajuste sazonal, os lembretes acompanham sozinhos.' },
    ],
  },
  'exces-eau': {
    title: 'Identificar excesso de água',
    summary: 'A principal causa de plantas definhando, e como salvá-las.',
    steps: [
      { title: 'Os sinais', text: 'Folhas amarelas na parte de baixo da planta, caules moles, terra com cheiro de mofo, mosquinhas em volta do vaso.' },
      { title: 'Dê uma pausa na rega', text: 'Deixe a terra secar bem a fundo, mesmo que o lembrete chegue: toque em “Ainda úmida” e o ritmo se ajusta.' },
      { title: 'Confira a drenagem', text: 'O vaso precisa ter furo no fundo. Um cachepô sem furo acumula água: esvazie depois de cada rega.' },
      { title: 'Examine as raízes', text: 'Se a planta não se recuperar, tire-a do vaso. Raízes saudáveis são firmes e claras; marrons e moles, estão apodrecendo.' },
      { title: 'Replante se precisar', text: 'Corte as raízes danificadas com uma tesoura limpa e replante em substrato novo e bem drenado.' },
    ],
  },
  lumiere: {
    title: 'Onde colocar suas plantas',
    summary: 'Entender as etiquetas de luz e ler os sinais da planta.',
    steps: [
      { title: 'Leia a ficha de luz', text: 'Sol pleno: junto à janela mais ensolarada. Luz intensa: perto de uma janela. Indireta: a 1 ou 2 m. Meia-sombra: no fundo de um cômodo claro.' },
      { title: 'Observe a planta', text: 'Caules que se esticam e folhas pálidas: falta luz. Manchas marrons e secas: queimadura de sol.' },
      { title: 'Gire o vaso', text: 'Um quarto de volta a cada lembrete de rotação: a planta cresce reta em vez de se inclinar para a janela.' },
      { title: 'No inverno, aproxime-as', text: 'A luz diminui: aproxime as plantas das janelas e tire o pó das folhas para que captem melhor a luz.' },
    ],
  },
  brumiser: {
    title: 'Umidade e borrifação',
    summary: 'Para plantas tropicais quando o ar fica seco, com aquecedor ou ar-condicionado.',
    steps: [
      { title: 'Quem precisa', text: 'Calateias, samambaias, alocásias e plantas tropicais adoram ar úmido; suculentas e cactos, não.' },
      { title: 'De manhã', text: 'Borrife as folhas de manhã com água em temperatura ambiente, para que sequem durante o dia.' },
      { title: 'Agrupe-as', text: 'Várias plantas juntas criam um pequeno microclima úmido, mais eficaz que borrifar.' },
      { title: 'A bandeja de argila', text: 'Coloque o vaso sobre argila expandida num fundo de água, sem que o vaso encoste na água.' },
    ],
  },
  engrais: {
    title: 'Adubar',
    summary: 'Quando, quanto e qual escolher.',
    steps: [
      { title: 'Na primavera e no verão', text: 'É a estação de crescimento. No inverno, a maioria das plantas descansa: o Mind the Pot pausa o adubo.' },
      { title: 'Com a terra úmida', text: 'Misture o adubo na água da rega: na terra seca, ele pode queimar as raízes.' },
      { title: 'Meia dose na dúvida', text: 'Melhor um pouco menos do que demais. O excesso deixa crostas brancas na terra.' },
      { title: 'O adubo certo', text: 'Adubo para “plantas verdes” para a folhagem; para “plantas floríferas” ou “tomates” para flores e hortaliças.' },
    ],
  },
  tailler: {
    title: 'Podar e despontar',
    summary: 'Uma planta mais cheia e mais saudável.',
    steps: [
      { title: 'Ferramentas limpas', text: 'Tesoura comum ou de poda bem afiada, limpa com álcool: um corte limpo cicatriza melhor.' },
      { title: 'Tire o que está estragado', text: 'Folhas amarelas, secas ou manchadas: corte-as na base do talo.' },
      { title: 'Desponte para adensar', text: 'Corte a ponta de um caule logo acima de uma folha: dali vão sair dois brotos novos.' },
      { title: 'Sem exagero', text: 'Nunca tire mais de um terço da folhagem de uma vez.' },
      { title: 'Guarde os pedaços', text: 'Um caule com duas ou três folhas pode virar uma planta nova: veja o guia “Fazer uma muda”.' },
    ],
  },
  rempoter: {
    title: 'Trocar de vaso sem estresse',
    summary: 'A hora certa, o vaso certo, os gestos certos.',
    steps: [
      { title: 'A hora certa', text: 'Na primavera, quando raízes saem pelo furo do vaso ou a água atravessa o torrão sem umedecê-lo.' },
      { title: 'Um vaso só um pouco maior', text: '2 a 3 cm a mais de diâmetro, com furo no fundo. Um vaso grande demais retém água demais.' },
      { title: 'Tire a planta', text: 'Regue na véspera, depois vire o vaso segurando a base dos caules. Solte com cuidado as raízes que andam em círculo.' },
      { title: 'Acomode a planta', text: 'Uma camada de substrato no fundo, a planta no mesmo nível de antes, depois complete as laterais apertando de leve.' },
      { title: 'Regue e deixe descansar', text: 'Regue bem e mantenha a planta longe do sol direto por alguns dias. Nada de adubo por um mês.' },
    ],
  },
  bouturer: {
    title: 'Fazer uma muda',
    summary: 'Multiplique suas plantas de graça, e dê de presente.',
    steps: [
      { title: 'Escolha um caule saudável', text: 'Um caule de 10 a 15 cm com pelo menos um nó, a pequena saliência de onde saem folhas e raízes.' },
      { title: 'Corte abaixo de um nó', text: 'Faça um corte limpo 1 cm abaixo do nó e tire as folhas de baixo.' },
      { title: 'Na água ou na terra', text: 'Jiboia, filodendro e tradescância enraízam num copo de água; uma muda de suculenta seca por dois dias e depois vai sobre substrato seco.' },
      { title: 'Luz suave', text: 'Coloque a muda perto de uma janela, sem sol direto. Troque a água toda semana.' },
      { title: 'Hora do vaso', text: 'Quando as raízes tiverem 3 a 5 cm, plante num vaso pequeno e mantenha a terra levemente úmida por algumas semanas.' },
    ],
  },
  'potager-balcon': {
    title: 'Começar uma horta na varanda',
    summary: 'Tomates, alfaces e ervas em vaso, mesmo sem quintal.',
    steps: [
      { title: 'Encontre o sol', text: 'Tomates, abobrinhas e pimentas precisam de pelo menos 6 horas de sol. Alface, salsinha e hortelã se contentam com meia-sombra.' },
      { title: 'Vasos grandes o bastante', text: 'Pelo menos 20 litros para um tomateiro, 10 litros para uma abobrinha anã, uma jardineira para alfaces e rabanetes.' },
      { title: 'Um bom substrato', text: 'Substrato para horta misturado com um pouco de composto, com argila expandida no fundo para a drenagem.' },
      { title: 'Semeie na hora certa', text: 'Cada ficha do catálogo mostra os meses de semeadura e de colheita. Comece pelos rabanetes: ficam prontos em um mês.' },
      { title: 'Regue com frequência', text: 'No vaso, a terra seca rápido no verão: regue a cada 1 ou 2 dias, de manhã, junto ao pé da planta.' },
      { title: 'Acompanhe suas colheitas', text: 'Ative o cuidado “Colheita”: um lembrete só durante a temporada, e um registro de cada colheita.' },
    ],
  },
  recolter: {
    title: 'Colher na hora certa',
    summary: 'Colha com frequência para colher por mais tempo.',
    steps: [
      { title: 'De manhã', text: 'Hortaliças e ervas ficam mais firmes e perfumadas no frescor da manhã.' },
      { title: 'Com frequência', text: 'Colher regularmente estimula a produção: abobrinhas, vagens e tomates-cereja dão mais.' },
      { title: 'Os sinais certos', text: 'Tomate: cor uniforme e levemente macio. Abobrinha: 15 a 20 cm. Rabanete: a parte de cima aparece acima da terra.' },
      { title: 'Ervas aromáticas', text: 'Corte acima de um par de folhas, nunca mais de um terço da planta, e retire as flores do manjericão.' },
      { title: 'Guarde um registro', text: 'Toque em “Colheita feita”: o histórico guarda a data e a hora de cada colheita.' },
    ],
  },
  vacances: {
    title: 'Antes de sair de férias',
    summary: 'Uma ou duas semanas longe das suas plantas, sem estresse.',
    steps: [
      { title: 'Regue na véspera', text: 'Uma rega completa logo antes de sair, esvaziando os pratinhos.' },
      { title: 'Junte as plantas', text: 'Agrupe as plantas longe do sol direto: juntas, elas conservam melhor a umidade.' },
      { title: 'Uma reserva de água', text: 'Para uma ou duas semanas: um pavio de algodão entre uma garrafa de água e a terra, ou uma bandeja com argila expandida úmida.' },
      { title: 'Deixe em boas mãos', text: 'Para uma ausência mais longa, crie um link para o cuidador das plantas: ele recebe uma checklist dia a dia, sem precisar de conta.' },
    ],
  },
};

export default guides;
