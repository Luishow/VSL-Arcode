import React, { useEffect, useState, useRef, useLayoutEffect } from 'react';
import { Clock, Code, Infinity, BookOpen, Users, Gamepad2, DollarSign, Star, ChevronRight, Zap, Gift, Shield, CheckCircle } from 'lucide-react';
import logoArcode from '../logoarcode.png';
// Removendo temporariamente o import do Particles que está causando erro
// import Particles from '../components/Particles';

// Declaração do tipo fbq se ainda não foi declarado em App.tsx
declare global {
  interface Window {
    fbq: any;
  }
}

function VSL() {
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [countdown, setCountdown] = useState({ hours: 23, minutes: 59, seconds: 59 });
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, size: number, color: string}>>([]);
  const [showAccessButton, setShowAccessButton] = useState(false);
  const [showContent, setShowContent] = useState(false); // Estado para controlar a visibilidade do conteúdo
  const [buttonCountdown, setButtonCountdown] = useState(1800); // 1800 segundos = 30 minutos
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [completed, setCompleted] = useState(false);
  
  // Mostrar botão e conteúdo após 30 minutos
  useEffect(() => {
    if (buttonCountdown > 0 && !showAccessButton) {
      const timer = setInterval(() => {
        setButtonCountdown(prev => prev - 1);
      }, 1000);
      
      return () => clearInterval(timer);
    } else if (buttonCountdown === 0 && !showAccessButton) {
      setShowAccessButton(true);
      setShowContent(true); // Mostrar o conteúdo quando o tempo acabar
      
      // Rastrear evento quando o botão de acesso aparece
      if (window.fbq) {
        window.fbq('track', 'ButtonAppeared');
      }
    }
  }, [buttonCountdown, showAccessButton]);
  
  // Rastrear eventos de visualização de página
  useEffect(() => {
    // Rastrear visualização de página específica
    if (window.fbq) {
      window.fbq('track', 'PageView', {
        content_name: 'VSL Arcode',
        content_category: 'Video Sales Letter'
      });
    }
  }, []);
  
  // Monitorar cliques no botão de acesso
  const handleAccessButtonClick = () => {
    if (window.fbq) {
      window.fbq('track', 'Lead');
    }
  };
  
  // Inicializar partículas de fundo
  useEffect(() => {
    const particlesArray = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 2,
      color: Math.random() > 0.5 ? '#5F0EE4' : '#00F961'
    }));
    setParticles(particlesArray);
  }, []);
  
  // Efeito de scroll
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Atualizar contador regressivo
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  // Carregar script do player depois que o componente for montado
  useLayoutEffect(() => {
    if (!scriptLoaded) {
      const script = document.createElement('script');
      script.id = 'scr_67f94d2f6531e7d90eac2c0b';
      script.src = 'https://scripts.converteai.net/28b4cc7e-6002-4cbf-8271-2136d0d2bbfd/players/67f94d2f6531e7d90eac2c0b/player.js';
      script.async = true;
      
      script.onload = () => {
        console.log('Script do player foi carregado');
        setScriptLoaded(true);
      };
      
      document.head.appendChild(script);
      
      return () => {
        if (document.head.contains(script)) {
          document.head.removeChild(script);
        }
      };
    }
  }, [scriptLoaded]);
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#060C28] to-[#0a1235] text-white relative overflow-hidden">
      {/* Removendo temporariamente o componente Particles que estava causando erro */}
      {/* <div className={`w-full h-full ${completed ? "opacity-0" : "opacity-100"} transition-all duration-500`}>
        <Particles
          className="absolute inset-0 opacity-20 -z-10"
          quantity={50}
        />
      </div> */}
      
      {/* Partículas de Fundo */}
      {particles.map(particle => (
        <div 
          key={particle.id}
          className="particle float"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            animationDelay: `${Math.random() * 5}s`,
            pointerEvents: 'none' // Garantir que as partículas não bloqueiem interação
          }}
        />
      ))}
      
      {/* Botão flutuante de ação - só aparece quando o conteúdo estiver visível */}
      {showContent && (
        <div className={`fixed bottom-5 right-5 z-50 transition-all duration-500 ${scrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <a 
            href="https://pay.hotmart.com/Y98726823Q?bid=1744060158928"
            className="bg-[#00F961] hover:bg-[#00d954] text-black font-bold py-3 px-6 rounded-full pulse flex items-center gap-2"
            style={{ display: 'inline-flex', textDecoration: 'none' }}
            onClick={handleAccessButtonClick}
          >
            <Gift className="w-5 h-5" />
            <span>Garantir vaga</span>
          </a>
        </div>
      )}
      
      {/* Hero Section */}
      <header className="relative py-12 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#5F0EE4]/10 pointer-events-none"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="mb-6 animate__animated animate__fadeInDown">
            <span className="inline-block bg-[#5F0EE4]/20 text-[#00F961] text-sm font-semibold px-4 py-1.5 rounded-full mb-3 border border-[#5F0EE4]/30">
              <span className="mr-2 inline-block w-2 h-2 rounded-full bg-[#00F961] animate-pulse"></span>
              Vagas Limitadas - Encerra em {countdown.hours}:{countdown.minutes.toString().padStart(2, '0')}:{countdown.seconds.toString().padStart(2, '0')}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-5 text-white animate__animated animate__fadeIn animate__delay-1s">
            Seu filho já ama jogos. Agora ele pode aprender criando.
          </h1>
          
          <div className="bg-[#0a1235] rounded-xl p-3 md:p-5 shadow-2xl border border-[#5F0EE4]/20 animate__animated animate__fadeIn animate__delay-1s">
            <div className="aspect-video rounded-lg overflow-hidden w-full md:w-[90%] lg:w-[95%] mx-auto">
              {/* Player de Vídeo Converteai - Simplificando a implementação */}
              <div
                className="w-full h-full"
                style={{ 
                  position: 'relative',
                  paddingBottom: '56.25%' // Aspect ratio 16:9
                }}
              >
                <div 
                  id="vid_67f94d2f6531e7d90eac2c0b" 
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: 100
                  }}
                ></div>
              </div>
            </div>
            
            {/* CTA DE URGÊNCIA abaixo do player - sempre visível */}
            <div className="mt-6 py-4 px-5 bg-[#5F0EE4]/10 border border-[#5F0EE4]/30 rounded-lg animate__animated animate__pulse animate__infinite animate__slow">
              <div className="flex flex-col items-center justify-center text-center">
                <p className="text-[#00F961] font-bold text-lg mb-1">IMPORTANTE:</p>
                <p className="text-white text-sm"><span className="text-[#00F961] font-bold">95%</span> das pessoas assistiram este vídeo até o fim!</p>
              </div>
            </div>
            
            {/* Botão de Acesso após 30 minutos */}
            {showAccessButton && (
              <div className="mt-6 w-full md:w-[90%] lg:w-[95%] mx-auto animate__animated animate__bounceIn">
                <a 
                  href="https://pay.hotmart.com/Y98726823Q?bid=1744060158928" 
                  className="bg-[#00F961] hover:bg-[#00d954] text-black font-bold py-4 px-8 rounded-full text-lg flex items-center gap-2 mx-auto transition-colors btn-glow pulse"
                  style={{ display: 'inline-flex', textDecoration: 'none' }}
                  onClick={handleAccessButtonClick}
                >
                  Garantir acesso agora
                  <ChevronRight className="w-5 h-5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Conteúdo que só aparece após 30 minutos */}
      {showContent && (
        <>
          {/* Benefits Section */}
          <section className="py-16 px-4 animate__animated animate__fadeIn">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-4 text-white">Por que escolher a <span className="text-[#00F961]">ARCODE</span>?</h2>
              <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">Nossa plataforma foi desenvolvida para transformar o tempo de jogos do seu filho em aprendizado valioso para o futuro.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { icon: <Clock />, text: 'Aulas curtas', desc: 'Formato ideal para manter a atenção dos jovens' },
                  { icon: <Code />, text: 'Sem programação', desc: 'Interfaces visuais e interativas para criar' },
                  { icon: <Infinity />, text: 'Acesso vitalício', desc: 'Conteúdo disponível para sempre após a compra' },
                  { icon: <BookOpen />, text: 'Conteúdo prático', desc: 'Projetos reais que podem ser compartilhados' },
                ].map((benefit, index) => (
                  <div 
                    key={index} 
                    className="bg-[#0a1235]/50 p-6 rounded-xl border border-[#5F0EE4]/20 flex items-start gap-4 hover:border-[#00F961]/50 transition-colors highlight-card animate__animated animate__fadeInUp"
                    style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
                  >
                    <div className="flex items-center justify-center">
                      <div className="text-[#00F961] bg-[#00F961]/10 p-3 rounded-lg flex items-center justify-center min-w-[48px] min-h-[48px]">
                        {benefit.icon}
                      </div>
                    </div>
                    <div>
                      <span className="text-lg font-semibold block">{benefit.text}</span>
                      <span className="text-gray-400 text-sm">{benefit.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Learning Section */}
          <section className="py-16 px-4 bg-gradient-to-b from-[#5F0EE4]/10 to-transparent">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-4 text-white">O que seu filho vai <span className="text-[#00F961]">aprender</span></h2>
              <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">Habilidades práticas e relevantes para o mundo digital atual e futuro.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { icon: <Gamepad2 />, text: 'Criação de mapas no Fortnite (UEFN)', desc: 'Aprenda a usar as ferramentas oficiais da Epic Games' },
                  { icon: <Users />, text: 'Design de experiências interativas', desc: 'Princípios de game design e engajamento de jogadores' },
                  { icon: <DollarSign />, text: 'Primeiros passos em monetização', desc: 'Como transformar criatividade em oportunidades reais' },
                ].map((item, index) => (
                  <div 
                    key={index} 
                    className="bg-[#0a1235]/50 p-6 rounded-xl border border-[#5F0EE4]/20 text-center hover:border-[#00F961]/50 transition-colors highlight-card animate__animated animate__fadeInUp"
                    style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
                  >
                    <div className="flex items-center justify-center mb-4">
                      <div className="text-[#00F961] bg-[#00F961]/10 p-3 rounded-full w-16 h-16 flex items-center justify-center">
                        {item.icon}
                      </div>
                    </div>
                    <p className="text-lg font-semibold">{item.text}</p>
                    <p className="text-gray-400 text-sm mt-2">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Testimony Section */}
          <section className="py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-4 text-white">O que outros pais estão <span className="text-[#00F961]">dizendo</span></h2>
              <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">Veja os resultados e transformação na vida de outras crianças.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { 
                    name: "Ana Silva", 
                    role: "Mãe de Pedro, 12 anos",
                    text: "Meu filho nunca se conectou tanto com um conteúdo educacional. Ele está empolgado e já pensa no futuro de forma diferente."
                  },
                  { 
                    name: "Carlos Mendes", 
                    role: "Pai de Lucas, 14 anos",
                    text: "Transformou o tempo de tela em aprendizado. Meu filho já criou seu primeiro mapa no Fortnite e está orgulhoso em mostrar para os amigos."
                  }
                ].map((testimonial, index) => (
                  <div
                    key={index}
                    className="bg-[#0a1235]/50 p-8 rounded-xl border border-[#5F0EE4]/20 animate__animated animate__fadeIn"
                    style={{ animationDelay: `${index * 0.2 + 0.5}s` }}
                  >
                    <div className="flex justify-center mb-6">
                      <div className="bg-[#00F961]/10 p-2 rounded-full flex items-center justify-center w-12 h-12">
                        <Star className="text-[#00F961] w-8 h-8" />
                      </div>
                    </div>
                    <p className="text-lg text-center italic text-gray-300 mb-4">
                      "{testimonial.text}"
                    </p>
                    <div className="text-center">
                      <p className="font-semibold text-white">{testimonial.name}</p>
                      <p className="text-sm text-gray-400">{testimonial.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Guarantee Section */}
          <section className="py-16 px-4 bg-gradient-to-b from-[#5F0EE4]/5 to-transparent">
            <div className="max-w-4xl mx-auto">
              <div className="bg-[#0a1235]/80 p-8 rounded-xl border border-[#5F0EE4]/30 text-center relative overflow-hidden animate__animated animate__fadeIn">
                <div className="absolute inset-0 opacity-10 animated-gradient"></div>
                <div className="relative z-10">
                  <div className="flex justify-center mb-6">
                    <div className="bg-[#00F961]/20 p-3 rounded-full flex items-center justify-center w-20 h-20">
                      <Shield className="text-[#00F961] w-12 h-12" />
                    </div>
                  </div>
                  <h2 className="text-3xl font-bold mb-4 text-white">Garantia de <span className="text-[#00F961]">Satisfação</span></h2>
                  <p className="text-gray-300 mb-6 max-w-xl mx-auto">
                    Se em até 7 dias você perceber que o conteúdo não atende às suas expectativas, devolvemos 100% do seu investimento.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                    <div className="flex items-center">
                      <CheckCircle className="text-[#00F961] w-5 h-5 mr-2" />
                      <span className="text-sm">Sem burocracia</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="text-[#00F961] w-5 h-5 mr-2" />
                      <span className="text-sm">Devolução integral</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="text-[#00F961] w-5 h-5 mr-2" />
                      <span className="text-sm">Suporte ágil</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Who Section */}
          <section className="py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-4 text-white">Essa plataforma é <span className="text-[#00F961]">para</span>:</h2>
              <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">Identificamos perfis específicos que aproveitam ao máximo nossa plataforma.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { icon: <Gamepad2 />, text: 'Jovens criativos', desc: 'Que já adoram jogos e querem criar seus próprios mundos' },
                  { icon: <Users />, text: 'Famílias que apoiam inovação', desc: 'Pais que buscam direcionar o interesse dos filhos' },
                  { icon: <Zap />, text: 'Quem quer mais do que só jogar', desc: 'Transformar consumo passivo em criação ativa' },
                ].map((persona, index) => (
                  <div 
                    key={index} 
                    className="bg-[#0a1235]/50 p-6 rounded-xl border border-[#5F0EE4]/20 text-center hover:border-[#00F961]/50 transition-colors highlight-card animate__animated animate__fadeInUp"
                    style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
                  >
                    <div className="flex items-center justify-center mb-4">
                      <div className="text-[#00F961] bg-[#00F961]/10 p-3 rounded-full w-16 h-16 flex items-center justify-center">
                        {persona.icon}
                      </div>
                    </div>
                    <p className="text-lg font-semibold">{persona.text}</p>
                    <p className="text-gray-400 text-sm mt-2">{persona.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 px-4 bg-gradient-to-t from-[#060C28] to-[#0a1235]">
            <div className="max-w-4xl mx-auto text-center relative">
              <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-[#5F0EE4]"></div>
              
              <div className="animate__animated animate__pulse animate__infinite animate__slower">
                <span className="inline-block bg-[#5F0EE4]/20 text-[#00F961] text-sm font-semibold px-4 py-1.5 rounded-full mb-3 border border-[#5F0EE4]/30">
                  <span className="mr-2 inline-block w-2 h-2 rounded-full bg-[#00F961] animate-pulse"></span>
                  Oferta especial por tempo limitado
                </span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-[#5F0EE4] to-[#00F961] bg-clip-text text-transparent">
                Transforme o tempo de tela em aprendizado real
              </h2>
              
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                Invista hoje no futuro do seu filho com habilidades que serão valorizadas no mundo digital.
              </p>
              
              <a 
                href="https://pay.hotmart.com/Y98726823Q?bid=1744060158928"
                className="bg-[#00F961] hover:bg-[#00d954] text-black font-bold py-4 px-8 rounded-full text-lg flex items-center gap-2 mx-auto transition-colors btn-glow"
                style={{ display: 'inline-flex', textDecoration: 'none' }}
                onClick={handleAccessButtonClick}
              >
                Garantir acesso agora
                <ChevronRight className="w-5 h-5" />
              </a>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-10 px-4 bg-[#060C28] border-t border-[#5F0EE4]/20">
            <div className="max-w-5xl mx-auto">
              <div className="flex justify-center items-center">
                <div className="flex flex-col items-center gap-4">
                  <img src={logoArcode} alt="Logo Arcode" className="h-16 w-auto mb-2" />
                  <p className="text-gray-400 text-sm max-w-xs text-center">
                    Transformando o tempo de jogos em oportunidades de aprendizado para os jovens do futuro.
                  </p>
                </div>
              </div>
              
              <div className="mt-10 pt-6 border-t border-[#5F0EE4]/10 flex justify-center">
                <p className="text-gray-500 text-xs">© 2025 ARCODE. Todos os direitos reservados.</p>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default VSL; 