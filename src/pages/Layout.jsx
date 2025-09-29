

import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { User } from '@/api/entities';
import { NavigationLink } from '@/api/entities';
import { InvokeLLM } from '@/api/integrations';
import { Button } from '@/components/ui/button';
import { LogOut, Menu, X, ArrowRight, Settings, ShoppingCart, CreditCard, Instagram, MessageSquare, Edit } from 'lucide-react';
import ChatPopup from '../components/chat/ChatPopup';

// Helper component to render a single link
const RenderLink = ({ link, onLinkClick }) => {
    const commonClasses = "body-text text-[#1A1A1A] hover:text-gray-700 transition-colors duration-200";
    const content = (
        <>
            {link.label}
        </>
    );

    if (link.page_name) {
        return (
            <Link to={createPageUrl(link.page_name)} className={commonClasses} onClick={onLinkClick}>
                {content}
            </Link>
        );
    }
    if (link.url) {
        return (
            <a href={link.url} target="_blank" rel="noopener noreferrer" className={commonClasses} onClick={onLinkClick}>
                {content}
            </a>
        );
    }
    return <span className={commonClasses}>{content}</span>;
};

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navLinks, setNavLinks] = useState({ header_desktop: [], header_mobile: [], footer: [] });

  // State and logic for Chat
  const [isChatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [isChatLoading, setChatLoading] = useState(false);

  const initialCheckDone = useRef(false);

  useEffect(() => {
    const loadInitialData = async () => {
        if (initialCheckDone.current) return;
        initialCheckDone.current = true;
        
        // Fetch Nav Links
        try {
            const allLinks = await NavigationLink.filter({ is_visible: true }, 'order');
            const linksByLocation = allLinks.reduce((acc, link) => {
                acc[link.location] = acc[link.location] || [];
                acc[link.location].push(link);
                return acc;
            }, { header_desktop: [], header_mobile: [], footer: [] });
            setNavLinks(linksByLocation);
        } catch (error) {
            console.error("Failed to load navigation links:", error);
        }

        // Check Auth and Init Chat
        try {
            const currentUser = await User.me();
            setUser(currentUser);
            setChatMessages([{
                role: 'assistant',
                content: `Olá, ${currentUser.full_name}! Sou seu assistente VOLTA. Como posso te ajudar a aprofundar sua jornada hoje?`
            }]);
        } catch (error) {
            setUser(null);
            setChatMessages([{
                role: 'assistant',
                content: 'Olá! Sou o assistente virtual da mentoria VOLTA. Como posso te ajudar a conhecer mais sobre essa jornada de transformação?'
            }]);
        }
    };
    loadInitialData();
  }, []);
  
  // Analytics scripts injection
  useEffect(() => {
    // --- INÍCIO: SCRIPTS DE ANALYTICS ---
    // Por favor, substitua os valores 'YOUR_...' pelos seus IDs reais.
    
    const GOOGLE_TAG_ID = 'YOUR_GOOGLE_TAG_ID';
    const FACEBOOK_PIXEL_ID = '1994422814703509';

    // Google Analytics (gtag.js)
    if (GOOGLE_TAG_ID && GOOGLE_TAG_ID !== 'YOUR_GOOGLE_TAG_ID') {
      const gaScript = document.createElement('script');
      gaScript.async = true;
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`;
      document.head.appendChild(gaScript);

      const gaScript2 = document.createElement('script');
      gaScript2.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${GOOGLE_TAG_ID}');
      `;
      document.head.appendChild(gaScript2);
    }

    // Facebook Pixel
    if (FACEBOOK_PIXEL_ID && FACEBOOK_PIXEL_ID !== 'YOUR_FACEBOOK_PIXEL_ID') {
      const fbScript = document.createElement('script');
      fbScript.innerHTML = `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${FACEBOOK_PIXEL_ID}');
        fbq('track', 'PageView');
      `;
      document.head.appendChild(fbScript);
    }

    // --- FIM: SCRIPTS DE ANALYTICS ---
  }, []);

  React.useEffect(() => {
    checkAuth();
  }, [location.pathname]);

  const checkAuth = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
    } catch (error) {
      setUser(null);
    }
  };

  const handleLogout = async () => {
    await User.logout();
    setUser(null);
    window.location.href = createPageUrl('Home');
  };

  const handleSendChatMessage = async (input) => {
    if (!input.trim() || isChatLoading) return;

    const userMessage = { role: 'user', content: input };
    setChatMessages((prev) => [...prev, userMessage]);
    setChatLoading(true);

    try {
      const visitorPersona = `Você é um assistente de vendas especialista na mentoria de meditação 'VOLTA'. Um potencial cliente tem uma dúvida. Responda de forma clara, persuasiva e inspiradora, destacando os benefícios (clareza mental, flow, resiliência). Ao final, convide-o sutilmente a se inscrever.`;
      const studentPersona = `Você é um tutor sábio e encorajador da mentoria de meditação 'VOLTA'. O aluno ${user?.full_name || ''} tem uma dúvida. Responda com clareza, profundidade e de forma inspiradora, sempre alinhado aos princípios de autoconhecimento e alta performance do curso. Use o conteúdo das aulas como base se possível.`;

      const persona = user ? studentPersona : visitorPersona;
      const prompt = `${persona}\n\nDúvida do usuário: "${input}"`;

      const response = await InvokeLLM({ prompt });
      const assistantMessage = { role: 'assistant', content: response };
      setChatMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error calling LLM:", error);
      const errorMessage = { role: 'assistant', content: 'Desculpe, estou com dificuldades para me conectar. Tente novamente em alguns instantes.' };
      setChatMessages((prev) => [...prev, errorMessage]);
    } finally {
      setChatLoading(false);
    }
  };


  const filterLinks = (links) => {
      // CORREÇÃO: Checagem de admin sem case-sensitive
      const isAdmin = user?.role?.toLowerCase() === 'admin';
      return links.filter(link => {
          if (link.requires_admin && !isAdmin) return false;
          if (link.requires_auth && !user) return false;
          if (link.hide_on_auth && user) return false;
          return true;
      });
  };
  
  if (currentPageName === 'Santuario' || currentPageName === 'Jornada') {
    return <main>{children}</main>;
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#1A1A1A]">
      <noscript><img height="1" width="1" style={{display: 'none'}}
src="https://www.facebook.com/tr?id=1994422814703509&ev=PageView&noscript=1"
/></noscript>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@400;500;600&family=VT323&display=swap');
        
        .magazine-title {
          font-family: 'Playfair Display', serif;
        }
        
        .body-text {
          font-family: 'Poppins', sans-serif;
        }

        .pixel-font {
          font-family: 'VT323', monospace;
        }
        
        .grid-background {
          background-image:
            linear-gradient(#EAEAEA 1px, transparent 1px),
            linear-gradient(to right, #EAEAEA 1px, transparent 1px);
          background-size: 40px 40px;
        }

        .glitch-hover:hover .glitch-text {
          position: relative;
        }
        .glitch-hover:hover .glitch-text::before {
          content: attr(data-text);
          position: absolute;
          left: -2px;
          top: 0;
          text-shadow: 1px 0 #0057FF;
          overflow: hidden;
          animation: noise-anim 2s infinite linear alternate-reverse;
        }

        @keyframes noise-anim {
          0% { clip-path: inset(30% 0 60% 0); }
          20% { clip-path: inset(90% 0 1% 0); }
          40% { clip-path: inset(50% 0 45% 0); }
          60% { clip-path: inset(10% 0 85% 0); }
          80% { clip-path: inset(80% 0 5% 0); }
          100% { clip-path: inset(40% 0 50% 0); }
        }
      `}</style>

      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-[#EAEAEA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to={createPageUrl('Home')} className="flex items-center space-x-3 group">
              <div className="w-8 h-8 bg-white border-2 border-[#1A1A1A] flex items-center justify-center">
                <div className="w-4 h-4 bg-[#1A1A1A]" />
              </div>
              <div className="pixel-font text-2xl text-[#1A1A1A] group-hover:text-gray-700 transition-colors">
                V O L T A
              </div>
            </Link>

            <div className="hidden md:flex items-center space-x-6">
                <a href="https://instagram.com/lucfete" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-800 transition-colors">
                    <Instagram className="w-6 h-6 text-[#1A1A1A]" />
                </a>
               {filterLinks(navLinks.header_desktop).filter(link => link.label !== 'Instagram').map(link => <RenderLink key={link.id} link={link} />)}

               {user ? (
                 <Button
                  onClick={handleLogout}
                  variant="outline"
                  className="border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white rounded-none">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sair
                  </Button>
               ) : (
                 <Button
                    onClick={() => User.login()}
                    className="bg-[#1A1A1A] text-white hover:bg-gray-800 rounded-none px-6 group">
                      Login
                 </Button>
               )}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md hover:bg-[#EAEAEA] transition-colors duration-200">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen &&
        <div className="md:hidden bg-white border-t border-[#EAEAEA]">
            <div className="px-4 py-6 space-y-4 text-center">
                {filterLinks(navLinks.header_mobile).map(link => (
                    <div key={link.id} className="block w-full text-center">
                        <RenderLink link={link} onLinkClick={() => setMobileMenuOpen(false)} />
                    </div>
                ))}
            
                {user ? (
                   <Button
                      onClick={handleLogout}
                      variant="outline"
                      className="w-full border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white rounded-none">
                        <LogOut className="w-4 h-4 mr-2" />
                        Sair
                   </Button>
                ) : (
                  <Button
                    onClick={() => {User.login();setMobileMenuOpen(false);}}
                    className="w-full bg-[#1A1A1A] text-white hover:bg-gray-800 rounded-none px-6 group">
                      Login
                  </Button>
                )}
            </div>
          </div>
        }
      </nav>

      <main className="relative">
        {children}
      </main>
      
      {/* Floating Chat Widget */}
      <div className="fixed bottom-8 right-8 z-50">
        {!isChatOpen &&
        <Button
          size="icon" className="bg-amber-400 text-primary-foreground text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 w-14 h-14 rounded-full hover:bg-gray-700 shadow-xl"
          onClick={() => setChatOpen(true)}>
            <MessageSquare className="w-8 h-8" />
          </Button>
        }
        <ChatPopup
          isOpen={isChatOpen}
          onClose={() => setChatOpen(false)}
          messages={chatMessages}
          onSendMessage={handleSendChatMessage}
          isLoading={isChatLoading}
          user={user} />
      </div>


      <footer className="bg-[#1A1A1A] text-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h3 className="pixel-font text-3xl text-gray-400 mb-4">VOLTA</h3>
            <p className="body-text text-gray-300 max-w-lg mx-auto">
              Domine a meditação e dê um salto quântico na sua vida. A ponte entre espiritualidade e alta performance.
            </p>
            <div className="mt-8 border-t border-gray-700 pt-8">
              <div className="flex justify-center items-center gap-x-6 gap-y-2 flex-wrap mb-6 body-text text-gray-400">
                <button onClick={() => setChatOpen(true)} className="hover:text-white">Suporte</button>
                {filterLinks(navLinks.footer).filter(l => l.page_name !== 'Ponte' && l.page_name !== 'Sales').map(link => (
                    <RenderLink key={link.id} link={link} />
                ))}
              </div>
              {/* Removed Instagram icon from footer, as it's now in the header */}
              <p className="body-text text-sm text-gray-500 mt-6">
                © 2024 VOLTA. Todos os direitos reservados.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

