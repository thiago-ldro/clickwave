import { Contact, Legal, type Sections } from "../Legal";
import { business } from "../Brand";

export const metadata = {
  title: "Política de Privacidade | CLICKWAVE DIGITAL",
  description:
    "Saiba quais dados são tratados na navegação e nos pedidos de orçamento da CLICKWAVE DIGITAL e como exercer seus direitos.",
};
const sections: Sections = [
  [
    "controladora",
    "Quem cuida dos seus dados",
    <>
      <p>
        A {business.name}, nome fantasia {business.brand}, inscrita no CNPJ nº{" "}
        {business.cnpj}, é a controladora dos dados pessoais tratados para
        operar este site e atender aos seus pedidos.
      </p>
      <p>
        Esta política abrange a navegação, o simulador de orçamento e o contato
        comercial iniciado pelo site. Para dúvidas ou solicitações sobre seus
        dados, fale conosco pelo <Contact />.
      </p>
    </>,
  ],
  [
    "dados",
    "Dados e finalidades",
    <>
      <p>
        <strong>Navegação.</strong> Para entregar as páginas, prevenir abusos e
        diagnosticar falhas, a infraestrutura de hospedagem pode processar o
        endereço IP, a data e a hora do acesso, a página solicitada, informações
        do navegador e registros de erro.
      </p>
      <p>
        <strong>Formulário e simulador.</strong> O formulário pede nome, solução
        de interesse e uma descrição do projeto. O simulador usa o objetivo, os
        serviços e as funcionalidades que você seleciona. O próprio navegador
        monta o texto do pedido. O site não grava esses campos em um banco de
        dados de contatos.
      </p>
      <p>
        <strong>Atendimento.</strong> Se você enviar a mensagem, a equipe
        receberá seu texto, o número de telefone e os dados de perfil visíveis
        no WhatsApp. Usamos essas informações para responder, esclarecer
        requisitos, preparar uma proposta e acompanhar a negociação.
      </p>
    </>,
  ],
  [
    "whatsapp",
    "Contato pelo WhatsApp",
    <>
      <p>
        Quando você continua pelo WhatsApp, o navegador abre um link que contém
        o texto preenchido. O serviço recebe esse texto no endereço do link,
        mesmo que você desista de enviar a mensagem. O endereço também pode
        ficar no histórico do navegador.
      </p>
      <p>
        Você pode editar o texto antes de enviá-lo à equipe. Inclua apenas o
        necessário para o atendimento. Evite senhas, documentos, dados
        bancários, informações de saúde ou dados de terceiros.
      </p>
      <p>
        As demonstrações de automação e os comparadores usam exemplos locais.
        Interagir com esses exemplos não inicia uma conversa real nem efetua
        compras ou reservas.
      </p>
    </>,
  ],
  [
    "preferencias",
    "Preferências e cookies",
    <>
      <p>
        Quando você muda o tema, o site salva a opção clara ou escura no
        armazenamento local do navegador, na chave <code>cw-theme</code>. Ela
        permanece até que você a altere ou apague os dados do site. O som começa
        desativado.
      </p>
      <p>
        O site não instala pixels de publicidade nem usa cookies próprios para
        criar perfis de marketing. A infraestrutura pode usar recursos técnicos
        de segurança. O WhatsApp aplica suas próprias regras ao abrir o link.
      </p>
    </>,
  ],
  [
    "bases-legais",
    "Bases legais",
    <>
      <p>
        Para responder ao seu pedido de orçamento e preparar uma possível
        contratação, usamos a base de procedimentos preliminares a contrato
        solicitados por você. Se houver contratação, também podemos tratar dados
        necessários à execução do contrato.
      </p>
      <p>
        Para manter o site seguro e funcional e lembrar a preferência de tema,
        podemos nos apoiar no legítimo interesse, considerando a necessidade do
        tratamento e os seus direitos. Quando aplicável, também tratamos dados
        para cumprir obrigações legais ou regulatórias e exercer direitos em
        processos.
      </p>
    </>,
  ],
  [
    "fornecedores",
    "Fornecedores e transferências",
    <>
      <p>
        Usamos a{" "}
        <a
          href="https://vercel.com/legal/privacy-policy"
          target="_blank"
          rel="noreferrer"
        >
          Vercel
        </a>{" "}
        para hospedar o site e o{" "}
        <a
          href="https://www.whatsapp.com/legal/privacy-policy"
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>{" "}
        para atendimento. Cada fornecedor pode tratar dados para suas próprias
        finalidades conforme sua política de privacidade.
      </p>
      <p>
        Esses serviços podem envolver processamento fora do Brasil. Quando uma
        transferência internacional estiver sob nossa responsabilidade,
        aplicam-se as garantias e os mecanismos previstos na LGPD e na
        regulamentação da ANPD.
      </p>
      <p>
        Também podemos fornecer dados a autoridades quando a lei ou uma ordem
        válida exigir.
      </p>
    </>,
  ],
  [
    "retencao",
    "Guarda e segurança",
    <>
      <p>
        O prazo de guarda depende da finalidade. Consideramos a duração do
        atendimento e da relação contratual, os prazos legais de conservação e a
        necessidade de resguardar direitos. Encerradas essas necessidades, os
        dados devem ser eliminados ou anonimizados, ressalvadas as hipóteses
        legais de conservação.
      </p>
      <p>
        O site utiliza HTTPS para proteger os dados em trânsito. Em dispositivos
        compartilhados, feche a sessão do WhatsApp e limpe o histórico depois de
        usar o formulário.
      </p>
    </>,
  ],
  [
    "direitos",
    "Seus direitos e contato",
    <>
      <p>
        Nos termos da{" "}
        <a
          href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
          target="_blank"
          rel="noreferrer"
        >
          Lei Geral de Proteção de Dados (LGPD)
        </a>
        , você pode solicitar confirmação de tratamento, acesso, correção,
        informações sobre compartilhamento e, nas hipóteses previstas em lei,
        portabilidade, oposição, anonimização, bloqueio ou eliminação de dados.
        Quando o tratamento depender de consentimento, você pode revogá-lo.
      </p>
      <p>
        Envie sua solicitação pelo <Contact /> com o assunto “Privacidade”.
        Podemos pedir informações mínimas para confirmar sua identidade e
        proteger os dados. O exercício desses direitos é gratuito. Você também
        pode apresentar uma petição à{" "}
        <a
          href="https://www.gov.br/anpd/pt-br"
          target="_blank"
          rel="noreferrer"
        >
          Autoridade Nacional de Proteção de Dados (ANPD)
        </a>
        .
      </p>
      <p>
        Esta política pode mudar quando nossas práticas ou a legislação mudarem.
        A data no início da página indica a revisão mais recente.
      </p>
    </>,
  ],
];
export default function Privacy() {
  return <Legal type="privacy" sections={sections} />;
}
