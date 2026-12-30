import { Contact, Legal, type Sections } from "../Legal";
import { business, privacy } from "../Brand";

export const metadata = {
  title: "Termos de Uso | CLICKWAVE DIGITAL",
  description:
    "Regras de uso do site da CLICKWAVE DIGITAL, demonstrações, orçamentos e canais de contato.",
};
const sections: Sections = [
  [
    "site",
    "Sobre este site",
    <>
      <p>
        A {business.name}, nome fantasia {business.brand}, inscrita no CNPJ nº{" "}
        {business.cnpj}, mantém este site para apresentar seus serviços,
        divulgar exemplos de trabalho e receber pedidos de contato e orçamento.
      </p>
      <p>
        Estes termos se aplicam à navegação e ao uso das funcionalidades do
        site. As condições específicas de cada serviço são definidas na proposta
        e no contrato correspondente.
      </p>
    </>,
  ],
  [
    "orcamento",
    "Orçamentos e contratação",
    <>
      <p>
        O simulador organiza as escolhas de serviços, objetivos e
        funcionalidades em uma mensagem. Ao abrir o WhatsApp, você pode
        revisá-la e decidir se quer enviar o pedido. Não há cobrança, reserva de
        agenda ou contratação automática.
      </p>
      <p>
        Após analisar as necessidades do projeto, a equipe poderá apresentar uma
        proposta com escopo, prazos, preços, condições de pagamento e entregas.
        Confira esses pontos antes de aprovar qualquer serviço.
      </p>
    </>,
  ],
  [
    "exemplos",
    "Projetos e demonstrações",
    <>
      <p>
        Os projetos indicados como conceituais e os comparativos de antes e
        depois ilustram possibilidades de design e atendimento. As conversas de
        atendimento são simulações. Elas não processam pagamentos, não criam
        pedidos e não confirmam agendamentos reais.
      </p>
      <p>
        Os indicadores apresentados descrevem resultados divulgados pela
        empresa. O desempenho de um novo projeto depende de fatores como
        mercado, investimento, estratégia e execução. Os resultados exibidos não
        garantem desempenho futuro.
      </p>
    </>,
  ],
  [
    "responsabilidades",
    "Uso responsável",
    <>
      <p>
        Use os canais de contato para finalidades legítimas. Forneça informações
        corretas e compartilhe apenas dados e materiais que você tenha
        autorização para enviar.
      </p>
      <p>
        Não use o site para enviar spam, distribuir código malicioso, tentar
        acessar áreas restritas sem autorização, violar direitos de terceiros ou
        prejudicar o funcionamento do serviço.
      </p>
    </>,
  ],
  [
    "conteudo",
    "Marcas e conteúdo",
    <>
      <p>
        Textos, logotipos, imagens, modelos, vídeos, animações e outros
        elementos pertencem à empresa ou aos respectivos titulares. As marcas de
        terceiros mencionadas como referências de design ou tecnologias
        pertencem aos seus titulares. A menção, por si só, não indica patrocínio
        ou parceria.
      </p>
      <p>
        Você pode compartilhar links para as páginas. Para reproduzir, adaptar
        ou explorar comercialmente materiais protegidos, obtenha autorização do
        titular, salvo quando a lei ou a licença aplicável já permitir esse uso.
        Os direitos sobre entregas contratadas seguem o acordo de cada projeto.
      </p>
    </>,
  ],
  [
    "servicos-externos",
    "Serviços externos e privacidade",
    <>
      <p>
        O site contém links para serviços externos, como o WhatsApp. Ao
        acessá-los, consulte os termos e as políticas desses serviços. Nossa{" "}
        <a href={privacy}>Política de Privacidade</a> explica o tratamento de
        dados durante a navegação e o contato.
      </p>
      <p>
        Manutenção, problemas de conexão e limitações do navegador podem afetar
        o acesso a algumas funções. Se uma delas não funcionar, você pode
        solicitar atendimento pelo <Contact />.
      </p>
    </>,
  ],
  [
    "lei",
    "Legislação e contato",
    <>
      <p>
        Estes termos seguem a legislação brasileira e preservam os direitos
        previstos nas normas de proteção ao consumidor e de proteção de dados
        pessoais. Eventuais controvérsias serão encaminhadas ao foro competente
        conforme a legislação aplicável, respeitado o direito do consumidor ao
        foro de seu domicílio quando cabível.
      </p>
      <p>
        Podemos atualizar estes termos quando houver mudanças no site ou na
        legislação. A data no início da página identifica a revisão mais
        recente. Para dúvidas, entre em contato pelo <Contact />.
      </p>
    </>,
  ],
];
export default function Terms() {
  return <Legal type="terms" sections={sections} />;
}
