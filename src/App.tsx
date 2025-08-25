import React, { useEffect, useRef, useState } from 'react';
import { Play, Clock, Code, Infinity, BookOpen, Users, Gamepad2, DollarSign, Star, ChevronRight, Zap, Gift, Shield, CheckCircle } from 'lucide-react';
import logoArcode from './logoarcode.png';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import VSL from './pages/VSL';
import Home from './pages/Home';

// Declaração de tipo para o fbq
declare global {
  interface Window {
    fbq: any;
    _fbq: any;
  }
}

function App() {
  const barRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [countdown, setCountdown] = useState({ hours: 23, minutes: 59, seconds: 59 });
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, size: number, color: string}>>([]);
  const [showAccessButton, setShowAccessButton] = useState(false);
  const [buttonCountdown, setButtonCountdown] = useState(240); // 240 segundos = 4 minutos
  
  // Inicializar o Pixel do Facebook
  useEffect(() => {
    // Adicionar o Pixel do Facebook
    const addFacebookPixel = () => {
      const script = document.createElement('script');
      script.innerHTML = `
        !function(f,b,e,v,n,t,s) {
          if(f.fbq)return;
          n=f.fbq=function(){n.callMethod ? n.callMethod.apply(n,arguments) : n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)
        }(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '623455410665212');
        fbq('track', 'PageView');
      `;
      document.head.appendChild(script);
    };

    // Executar a função para adicionar o pixel
    addFacebookPixel();

    // Opcionalmente rastrear o evento ViewContent
    if (window.fbq) {
      window.fbq('track', 'ViewContent');
    }
  }, []);
  
  // Mostrar botão após 4 minutos e contagem regressiva
  useEffect(() => {
    if (buttonCountdown > 0 && !showAccessButton) {
      const timer = setInterval(() => {
        setButtonCountdown(prev => prev - 1);
      }, 1000);
      
      return () => clearInterval(timer);
    } else if (buttonCountdown === 0 && !showAccessButton) {
      setShowAccessButton(true);
    }
  }, [buttonCountdown, showAccessButton]);
  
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
  
  // Configurar barra de progresso
  useEffect(() => {
    const videoDuration = 600; // em segundos, ajuste conforme necessário
    
    if (barRef.current) {
      barRef.current.style.animationDuration = `${videoDuration}s`;
    }
    
    return () => {
      if (barRef.current) {
        barRef.current.style.animationDuration = '';
      }
    };
  }, []);
  
  return (
    <Router>
      <Routes>
        <Route path="/" element={<VSL />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;