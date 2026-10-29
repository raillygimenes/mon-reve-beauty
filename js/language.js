const translations = {
  en: {
    brandSubtitle:"BEAUTY STUDIO", navServices:"Services", navStory:"Our philosophy", navBooking:"Book a visit", navContact:"Contact",
    heroEyebrow:"A little time, just for you", heroTitle:'Your beauty.<br><em>Your own ritual.</em>', heroText:"Personalized care, thoughtful details, and a calm space to feel more like yourself.", heroButton:'Book your visit <span aria-hidden="true">↗</span>', roundNote:"BEAUTY, WITH<br>INTENTION",
    introEyebrow:"The experience", introTitle:'A moment to reconnect<br>with <em>yourself.</em>', introText:"We believe beauty is personal. Every service begins with listening, understanding your goals, and creating an experience that feels considered from beginning to end.",
    servicesEyebrow:"Made for you", servicesTitle:'Explore our <em>services</em>', viewBooking:"Plan your visit ↗", serviceOneTitle:"Lashes", serviceOneText:"Personalized lash styling to complement your features and preferred look.", serviceTwoTitle:"Brows", serviceTwoText:"Thoughtful brow shaping and treatments that frame your natural expression.", serviceThreeTitle:"Beauty rituals", serviceThreeText:"A growing collection of services designed around care, confidence, and you.", learnBook:"Explore & book ↗", serviceNote:"Service names, descriptions, and pricing are placeholders and can be updated before launch.",
    quoteEyebrow:"A note to remember", quote:"“The best beauty routine is the one that feels like you.”", contactEyebrow:"Let's connect", contactTitle:'Your next moment<br><em>starts here.</em>', contactText:"Questions before booking? Get in touch and we’ll help you find the right service.", contactNote:"Update this email and add your social links before publishing.", contactButton:"Request an appointment", footerText:"Beauty with intention.", backTop:"Back to top ↑",
    bookingEyebrow:"Your time, your way", bookingTitle:'Request an <em>appointment.</em>', bookingIntro:"Tell us a little about what you’re looking for. This is a visual prototype; appointment requests are not sent or saved yet.", formName:"Full name", formEmail:"Email address", formPhone:"Phone number", formService:"Service", chooseService:"Choose a service", formDate:"Preferred date", formTime:"Preferred time", chooseTime:"Choose a time", formMessage:"Anything else we should know?", formSubmit:"Preview request", backHome:"← Back to home", consultation:"Consultation / not sure yet", previewMessage:"Preview only: your form is filled in, but no appointment was sent or saved. A backend and booking confirmation flow still need to be connected."
  },
  pt: {
    brandSubtitle:"ESTÚDIO DE BELEZA", navServices:"Serviços", navStory:"Nossa filosofia", navBooking:"Agendar visita", navContact:"Contato",
    heroEyebrow:"Um momento só para você", heroTitle:'Sua beleza.<br><em>Seu próprio ritual.</em>', heroText:"Cuidado personalizado, atenção aos detalhes e um espaço tranquilo para você se sentir ainda mais você.", heroButton:'Agende sua visita <span aria-hidden="true">↗</span>', roundNote:"BELEZA, COM<br>INTENÇÃO",
    introEyebrow:"A experiência", introTitle:'Um momento para se reconectar<br>com <em>você.</em>', introText:"Acreditamos que beleza é algo pessoal. Cada atendimento começa com escuta, compreensão dos seus objetivos e uma experiência pensada do início ao fim.",
    servicesEyebrow:"Feito para você", servicesTitle:'Conheça nossos <em>serviços</em>', viewBooking:"Planeje sua visita ↗", serviceOneTitle:"Cílios", serviceOneText:"Estilização personalizada de cílios para valorizar seus traços e o visual que você deseja.", serviceTwoTitle:"Sobrancelhas", serviceTwoText:"Design e tratamentos para valorizar a expressão natural do seu rosto.", serviceThreeTitle:"Rituais de beleza", serviceThreeText:"Uma coleção de serviços em expansão, pensada para cuidado, confiança e bem-estar.", learnBook:"Conheça e agende ↗", serviceNote:"Nomes, descrições e preços dos serviços são provisórios e podem ser atualizados antes do lançamento.",
    quoteEyebrow:"Uma frase para lembrar", quote:"“A melhor rotina de beleza é aquela que faz você se sentir você.”", contactEyebrow:"Vamos conversar", contactTitle:'Seu próximo momento<br><em>começa aqui.</em>', contactText:"Tem dúvidas antes de agendar? Entre em contato e vamos ajudar você a encontrar o serviço ideal.", contactNote:"Atualize este e-mail e adicione suas redes sociais antes de publicar.", contactButton:"Solicitar agendamento", footerText:"Beleza com intenção.", backTop:"Voltar ao topo ↑",
    bookingEyebrow:"Seu tempo, do seu jeito", bookingTitle:'Solicite um <em>agendamento.</em>', bookingIntro:"Conte um pouco sobre o que você procura. Este é um protótipo visual; os pedidos ainda não são enviados nem salvos.", formName:"Nome completo", formEmail:"E-mail", formPhone:"Telefone", formService:"Serviço", chooseService:"Escolha um serviço", formDate:"Data preferida", formTime:"Horário preferido", chooseTime:"Escolha um período", formMessage:"Mais alguma informação?", formSubmit:"Visualizar solicitação", backHome:"← Voltar ao início", consultation:"Consulta / ainda não sei", previewMessage:"Apenas uma prévia: o formulário está preenchido, mas nenhum agendamento foi enviado ou salvo. Ainda precisamos conectar o sistema de agendamento e o banco de dados."
  }
};

function setLanguage(language) {
  const dictionary = translations[language] || translations.en;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.innerHTML = dictionary[key];
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  try { localStorage.setItem("beautySiteLanguage", language); } catch (_) {}
  window.currentSiteLanguage = language;
}
document.addEventListener("DOMContentLoaded", () => {
  let saved = "en";
  try { saved = localStorage.getItem("beautySiteLanguage") || "en"; } catch (_) {}
  setLanguage(saved);
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });
});
