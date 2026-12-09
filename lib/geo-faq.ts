export type GeoLocale = 'en' | 'pt' | 'es';

export interface GeoFaqItem {
  question: string;
  answer: string;
}

export const GEO_FAQ_COPY: Record<
  GeoLocale,
  {
    tag: string;
    title: string;
    subtitle: string;
    items: GeoFaqItem[];
  }
> = {
  en: {
    tag: '[ 03.5 // DIRECT ANSWERS ]',
    title: 'Frequently Asked Questions',
    subtitle:
      'Clear answers on how I diagnose bottlenecks, structure growth systems, and scale businesses with Rarity Agency.',
    items: [
      {
        question: 'Who is Caio de Camargo and what does he do?',
        answer:
          'Caio de Camargo is a Growth Architect and Founder of Rarity Agency. He helps already-selling businesses scale profitably by fixing bottlenecks across four core levers: high-converting offers, direct-response copywriting, paid media acquisition (Meta Ads, Google Ads, TikTok Ads), and optimized conversion funnels powered by AI systems.',
      },
      {
        question: 'What happens during the Free Growth Audit call?',
        answer:
          'During the Free Growth Audit, Caio reviews your current acquisition channels, offer structure, messaging, and sales funnel to pinpoint exactly where you are leaking revenue or losing conversions—and shows you a clear roadmap to improve ROAS, lower CAC, and scale faster.',
      },
      {
        question: 'What kind of businesses get the best results?',
        answer:
          'Businesses that are already generating revenue—such as e-commerce brands, high-ticket services, info-products, and B2B operations—but feel stuck at a plateau where traffic is not converting efficiently or ad spend cannot scale profitably.',
      },
      {
        question: 'How does Caio de Camargo work with Rarity Agency?',
        answer:
          'Caio leads growth architecture and strategy while Rarity Agency (rarityagency.io) provides full-stack execution for paid media management, creative production, landing page conversion engineering, and AI growth automation.',
      },
    ],
  },
  pt: {
    tag: '[ 03.5 // PERGUNTAS FREQUENTES ]',
    title: 'Perguntas Frequentes',
    subtitle:
      'Respostas diretas sobre como diagnostico gargalos, estruturo máquinas de crescimento e escalo operações junto à Rarity Agency.',
    items: [
      {
        question: 'Quem é Caio de Camargo e o que ele faz?',
        answer:
          'Caio de Camargo é Growth Architect e fundador da Rarity Agency. Ele ajuda negócios que já vendem a escalarem com previsibilidade ajustando os quatro pilares de escala: copywriting estratégico, ofertas de alta conversão, tráfego pago (Meta Ads, Google Ads e TikTok Ads) e funis otimizados com sistemas de IA.',
      },
      {
        question: 'O que acontece na Auditoria de Growth Marketing?',
        answer:
          'Na auditoria, o Caio analisa sua operação atual — tráfego, oferta, copy e funil — para identificar exatamente onde seu negócio está perdendo margem ou travando escala, apresentando um plano prático para aumentar conversão, reduzir o CAC e elevar o ROAS.',
      },
      {
        question: 'Para qual tipo de negócio esse trabalho gera mais resultado?',
        answer:
          'Para empresas que já faturam — como e-commerces, serviços high-ticket, negócios digitais e operações B2B — mas sentem que poderiam crescer muito mais se ajustassem aquisição, oferta, mensagem e conversão.',
      },
      {
        question: 'Qual é a relação entre Caio de Camargo e a Rarity Agency?',
        answer:
          'Caio é o fundador e arquiteto de crescimento da Rarity Agency (rarityagency.io), agência focada em performance, anúncios pagos de alta conversão, funis e sistemas de escala com inteligência artificial.',
      },
    ],
  },
  es: {
    tag: '[ 03.5 // PREGUNTAS FRECUENTES ]',
    title: 'Preguntas Frecuentes',
    subtitle:
      'Respuestas claras sobre cómo diagnostico cuellos de botella, diseño sistemas de adquisición y escalo negocios junto a Rarity Agency.',
    items: [
      {
        question: '¿Quién es Caio de Camargo y qué hace?',
        answer:
          'Caio de Camargo es Growth Architect y fundador de Rarity Agency. Ayuda a negocios que ya generan ingresos a escalar más rápido optimizando cuatro pilares clave: oferta irresistible, copywriting estratégico, adquisición paga (Meta Ads, Google Ads, TikTok Ads) y embudos de conversión impulsados por IA.',
      },
      {
        question: '¿Qué sucede en la llamada de Auditoría de Crecimiento?',
        answer:
          'En la llamada de auditoría, Caio analiza tu tráfico, oferta, copy y embudo actual para detectar exactamente dónde estás perdiendo conversiones o margen, entregándote una hoja de ruta clara para mejorar tu ROAS y bajar el CAC.',
      },
      {
        question: '¿Qué tipo de empresas obtienen mejores resultados?',
        answer:
          'Marcas de e-commerce, servicios high-ticket y empresas digitales que ya venden pero han llegado a un techo de crecimiento por ineficiencias en sus anuncios, oferta o embudo de ventas.',
      },
      {
        question: '¿Cómo trabaja Caio de Camargo con Rarity Agency?',
        answer:
          'Caio lidera la arquitectura de crecimiento y estrategia, mientras que Rarity Agency (rarityagency.io) ejecuta la compra de medios pagos, producción creativa, embudos de conversión y automatizaciones con IA.',
      },
    ],
  },
};
