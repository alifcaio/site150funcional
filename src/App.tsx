import React, { useState, useEffect } from 'react';
import {
  Zap, Shield, Lock, CheckCircle2, XCircle, ChevronDown, ChevronUp,
  Star, User, Video, Phone, MoreVertical, Plus, Mic, CreditCard, ShieldCheck, Check
} from 'lucide-react';

function TopBanner() {
  const [timeLeft, setTimeLeft] = useState(7174); // 01:59:34 in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-[#111] text-white text-center py-2 text-sm font-medium flex items-center justify-center gap-2">
      <Zap className="w-4 h-4 text-yellow-400 fill-current" />
      <span>OFERTA EXPIRA EM <span className="text-[#ff3b3b] font-bold">{formatTime(timeLeft)}</span> — DESCONTO ESPECIAL HOJE</span>
    </div>
  );
}

function Hero() {
  return (
    <section className="bg-white pt-10 pb-16 px-4 flex flex-col items-center text-center">
      <div className="bg-[#fff3ed] text-[#ea580c] text-[10px] md:text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-6">
        PROFESSORA DE ED. FÍSICA, PEDAGOGA OU EDUCADORA INFANTIL?
      </div>
      
      <h1 className="text-3xl md:text-5xl font-extrabold text-[#1f2937] leading-tight max-w-4xl tracking-tight mb-4">
        +150 Dinâmicas de Funcional <span className="text-[#ef4444]">Kids</span> prontas pra usar amanhã
      </h1>
      
      <h2 className="text-lg md:text-2xl font-bold text-[#374151] mb-4">
        Pare de Perder Horas Planejando Aulas
      </h2>
      
      <p className="text-sm md:text-lg text-[#4b5563] max-w-2xl mb-8 leading-relaxed">
        Tenha crianças engajadas do início ao fim da aula, sem precisar inventar atividade do zero toda semana.
      </p>

      <div className="bg-[#e6f4ea] text-[#16a34a] font-semibold flex items-center gap-2 px-4 py-1.5 rounded-full mb-10 text-xs md:text-sm">
        <CheckCircle2 className="w-4 h-4" />
        +3.847 educadoras já aplicam o método
      </div>

      {/* Image Mockup */}
      <div className="w-full max-w-[280px] rounded-[2rem] overflow-hidden shadow-2xl mb-8 border-[6px] border-gray-800">
         <img src="https://res.cloudinary.com/didabxbtf/image/upload/v1782010043/ChatGPT_Image_20_de_jun._de_2026_23_46_05_xnfdbw.png" alt="Dinâmicas Funcional Kids" className="w-full h-auto block" />
      </div>

      <div className="text-gray-600 mb-2 font-medium text-sm md:text-base">
        De <span className="line-through">R$ 47,00</span> por apenas <span className="text-[#16a34a] font-bold text-lg md:text-xl">R$ 5,97</span>
      </div>

      <a href="#planos" className="bg-[#22c55e] hover:bg-[#16a34a] text-white font-extrabold text-lg md:text-xl py-4 px-8 md:px-12 rounded-full shadow-[0_4px_14px_0_rgba(34,197,94,0.39)] transition-all transform hover:scale-105 flex items-center gap-2 mb-6 w-full max-w-[360px] justify-center">
        QUERO ACESSO POR R$ 5,97 <span>&rarr;</span>
      </a>

      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-xs text-gray-400 font-medium tracking-wide">
        <div className="flex items-center gap-1.5"><img src="https://res.cloudinary.com/didabxbtf/image/upload/v1781574111/transferir_uhinjn.svg" alt="Seguro" className="w-3.5 h-3.5" /> Acesso imediato no e-mail</div>
        <div className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 fill-blue-500 text-blue-500"/> Garantia de 7 dias - Reembolso total</div>
      </div>
    </section>
  );
}

function Problems() {
  const problems = [
    "Chega na aula sem saber exatamente o que aplicar",
    "Repete as mesmas atividades porque não tem novas ideias",
    "Passa o domingo inteiro planejando e a aula ainda fica sem graça",
    "Tem dificuldade pra manter as crianças engajadas"
  ];

  return (
    <section className="bg-[#f8fafc] py-16 px-4 border-t border-gray-100">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl md:text-3xl font-extrabold text-center text-[#1f2937] mb-10 max-w-2xl mx-auto leading-tight">
          Se você vive isso na sua rotina, esse material é pra você:
        </h2>
        
        <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-12">
          {problems.map((prob, i) => (
            <div key={i} className="bg-white p-5 md:p-6 rounded-2xl border border-gray-100 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] flex items-start gap-4">
              <XCircle className="w-6 h-6 text-red-500 shrink-0 outline-none" />
              <p className="text-gray-700 font-medium text-sm md:text-base leading-relaxed">{prob}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-[#16a34a] font-bold text-sm md:text-lg">
          Respira. A partir de hoje, planejar aula leva 5 minutos — não 5 horas.
        </p>
      </div>
    </section>
  );
}

function Author() {
  return (
    <section className="bg-white py-16 px-4 border-b border-gray-100">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-center md:items-start gap-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200" alt="Jessica Fernandes" className="w-28 h-28 rounded-full object-cover shrink-0 border-4 border-gray-50 shadow-md" />
          <div className="text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">Profa. Jessica Fernandes</h3>
            <p className="text-[#ea580c] text-xs font-bold mb-4 uppercase tracking-wider">EDUCADORA FÍSICA &bull; + 8 ANOS COM FUNCIONAL INFANTIL</p>
            <p className="text-gray-600 italic text-sm md:text-base leading-relaxed">
              "Criei esse acervo depois de aplicar e testar cada uma das 150 dinâmicas em turmas reais. Tudo aqui já foi validado com crianças de verdade, em escolas de verdade."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Deliverables() {
  const items = [
    { title: "+150 Fichas de Dinâmicas Prontas", desc: "Cada ficha com objetivos, materiais e passo a passo de como aplicar." },
    { title: "Atividades Com e Sem Materiais", desc: "Funciona mesmo na escola que não tem material — só com o que você já tem em mãos." },
    { title: "Progressão de Dificuldade", desc: "Não importa se a turma é iniciante ou avançada — tem ficha pra cada nível." },
    { title: "Organização Por Faixa Etária", desc: "Índice claro: 3-5 anos, 6-8 anos e 9-12 anos." }
  ];

  return (
    <section className="bg-[#f8fafc] py-20 px-4">
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#1f2937] mb-14">
          Veja exatamente o que você vai receber hoje:
        </h2>
        
        {/* Mockup Bundle Image */}
        <div className="relative w-full max-w-xl mx-auto mb-16 px-4 flex justify-center">
           <img src="https://res.cloudinary.com/didabxbtf/image/upload/v1781573351/imgi_2_mockup-material-completo-C3LSFqJn_cm5ouw.png" alt="Dinâmicas de Funcional Kids" className="w-full h-auto drop-shadow-2xl hover:scale-105 transition-transform duration-500" />
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-12 text-left w-full">
          {items.map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 flex items-start gap-4 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)]">
              <div className="bg-green-50 p-1 rounded-full shrink-0 mt-0.5 border border-green-100">
                <CheckCircle2 className="w-6 h-6 text-[#22c55e]" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1 text-sm md:text-base leading-tight">{item.title}</h4>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <a href="#planos" className="bg-[#22c55e] hover:bg-[#16a34a] text-white font-extrabold text-lg md:text-xl py-4 px-10 rounded-full shadow-[0_4px_14px_0_rgba(34,197,94,0.39)] transition-all transform hover:scale-105 inline-block w-full max-w-[360px]">
          QUERO POR R$ 5,97 <span>&rarr;</span>
        </a>
      </div>
    </section>
  );
}

function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [
    "https://res.cloudinary.com/didabxbtf/image/upload/v1781573661/imgi_8_depo-diego-B3NNckqj_mtqwpl.jpg",
    "https://res.cloudinary.com/didabxbtf/image/upload/v1781573663/imgi_6_depo-rafael-U3ohP8T-_dyxxns.jpg",
    "https://res.cloudinary.com/didabxbtf/image/upload/v1781573666/imgi_7_depo-camila-oGmQfiD2_zjhmtz.jpg"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="max-w-[320px] w-full mx-auto overflow-hidden">
      <div 
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((img, i) => (
          <div key={img} className="w-full shrink-0">
            <img
              src={img}
              alt={`Depoimento ${i + 1}`}
              className="w-full h-auto block"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function Testimonials() {
  const reviews = [
    { name: "Juliana R.", role: "Prof. Ed. Infantil", text: "As crianças amaram! Já apliquei 5 dinâmicas essa semana e o engajamento subiu absurdo. Vale cada centavo.", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100" },
    { name: "Patricia S.", role: "Pedagoga - 4-6 anos", text: "Material organizadíssimo. Eu chegava na aula travada, hoje já sei exatamente o que aplicar. Economizou meu domingo.", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100" },
    { name: "Marina L.", role: "Prof. Ed. Física", text: "Sou iniciante e tava perdida. As fichas são tão claras que apliquei já no primeiro dia. As crianças pedem repetir!", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100" },
  ];

  return (
    <section className="bg-white py-20 px-4 border-t border-gray-100">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-extrabold text-center text-[#1f2937] mb-14">
          O que outras educadoras estão dizendo:
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {reviews.map((rev, i) => (
            <div key={i} className="bg-white border border-gray-100 p-6 md:p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <div className="flex items-center gap-4 mb-5">
                <img src={rev.img} alt={rev.name} className="w-12 h-12 rounded-full object-cover shadow-sm bg-gray-50" />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{rev.name}</h4>
                  <p className="text-gray-500 text-xs font-medium">{rev.role}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-[#fbbf24] text-[#fbbf24]" />)}
              </div>
              <p className="text-gray-600 text-sm italic leading-relaxed text-left">"{rev.text}"</p>
            </div>
          ))}
        </div>

        <div className="text-center bg-gray-50 rounded-3xl p-8 max-w-xl mx-auto border border-gray-200">
          <p className="text-[10px] md:text-xs font-bold text-gray-400 tracking-widest uppercase mb-6">Mensagens reais de quem aplicou</p>
          
          <TestimonialCarousel />

        </div>
      </div>
    </section>
  );
}

function Bonuses() {
  const bonuses = [
    { title: "Planilha de Planejamento Anual", price: "67,00", image: "https://res.cloudinary.com/didabxbtf/image/upload/v1781572820/imgi_9_bonus-1-B_Zyca_U_zrlypb.png" },
    { title: "Guia de Adaptação por Idade", price: "47,00", image: "https://res.cloudinary.com/didabxbtf/image/upload/v1781572367/imgi_10_bonus-2-B80HEiAY_iyyqw2.png" },
    { title: "Kit de Fichas de Avaliação", price: "67,00", image: "https://res.cloudinary.com/didabxbtf/image/upload/v1781572749/imgi_11_bonus-3-D_XAslzE_f3ettm.png" },
    { title: "Lista de Materiais Alternativos", price: "75,00", image: "https://res.cloudinary.com/didabxbtf/image/upload/v1781572987/imgi_12_bonus-4-Dri1GJh4_b4jeb4.png" }
  ];

  return (
    <section className="bg-[#fffdf8] py-20 px-4 border-t border-yellow-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl md:text-3rd font-extrabold text-[#1f2937] mb-2 flex flex-col md:flex-row items-center justify-center gap-3">
          <span className="text-4xl">🎁</span> Você Ainda Recebe 4 Bônus Exclusivos
        </h2>
        <p className="text-[#ea580c] font-bold text-sm md:text-lg mb-12">
          + R$ 302,00 em bônus inclusos GRÁTIS hoje
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bonuses.map((bonus, i) => (
            <div key={i} className="bg-white border border-yellow-200 rounded-3xl p-6 shadow-sm text-center flex flex-col">
               <div className="w-full aspect-[4/3] bg-gradient-to-br from-gray-50 to-gray-200 rounded-xl mb-6 flex items-center justify-center border border-gray-200 overflow-hidden relative">
                  {bonus.image ? (
                    <img src={bonus.image} alt={bonus.title} className="w-full h-full object-contain p-2" />
                  ) : (
                    <div className="w-24 h-32 bg-[#1f2937] shadow-lg border-l-4 border-gray-600 rounded-sm flex items-center justify-center p-2 text-center transform -rotate-6 transition hover:rotate-0">
                      <span className="font-extrabold text-white text-[10px] leading-tight uppercase">{bonus.title}</span>
                    </div>
                  )}
               </div>
               
               <div className="mt-auto">
                 <div className="text-[#ea580c] text-[10px] font-bold uppercase tracking-widest mb-2">Bônus {i+1}</div>
                 <h4 className="font-bold text-gray-900 text-sm mb-3 leading-snug min-h-[40px] flex items-center justify-center">{bonus.title}</h4>
                 <p className="text-gray-500 text-xs bg-gray-50 py-2 rounded-full font-medium">
                   De <span className="line-through">R$ {bonus.price}</span> <span className="text-[#16a34a] font-bold ml-1">GRÁTIS</span>
                 </p>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const [showDiscountModal, setShowDiscountModal] = useState(false);

  return (
    <section id="planos" className="bg-[#f8fafc] py-24 px-4 border-t border-gray-200 relative">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center lg:items-end justify-center gap-8 lg:gap-10">
        
        {/* Full Plan */}
        <div className="bg-white border-4 border-[#22c55e] rounded-[2rem] p-8 md:p-10 shadow-2xl flex flex-col text-center w-full max-w-md lg:max-w-[440px] relative z-10">
           <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#ffb800] text-black text-xs font-extrabold uppercase tracking-widest px-6 py-2 rounded-full shadow-lg whitespace-nowrap">
             MAIS ESCOLHIDO
           </div>
           
           {/* Bundle graphic placeholder replaced with actual image */}
           <div className="w-full mb-8 relative flex items-center justify-center">
              <img src="https://res.cloudinary.com/didabxbtf/image/upload/v1781573064/imgi_13_produto-funcional-kids-a5AESIJV_k0aos6.png" alt="Funcional Kids" className="w-full h-auto rounded-xl drop-shadow-lg" />
           </div>

           <h3 className="text-2xl font-extrabold text-gray-900 mb-2">Método Funcional Kids</h3>
           <p className="text-gray-500 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6">Pagamento único — Sem mensalidade</p>
           
           <div className="text-sm text-gray-500 font-medium mb-1">De <span className="line-through">R$ 329,90</span> por apenas</div>
           <div className="flex items-baseline justify-center gap-1 mb-6 text-[#16a34a]">
             <span className="text-2xl font-bold">R$</span>
             <span className="text-6xl md:text-7xl font-extrabold tracking-tighter leading-none">17,90</span>
           </div>
           
           <div className="bg-[#fff8e1] text-[#b45309] text-[10px] md:text-xs font-extrabold inline-flex items-center justify-center px-4 py-2 rounded-full mx-auto mb-10 border border-yellow-200">
             🔥 Você economiza R$ 315,00 (95% OFF)
           </div>

           <ul className="text-sm text-left flex flex-col gap-4 mb-10 text-gray-700 font-medium">
             <li className="flex items-start gap-3 leading-snug"><CheckCircle2 className="w-5 h-5 text-[#22c55e] shrink-0" /> +150 Dinâmicas Prontas de Funcional Kids</li>
             <li className="flex items-start gap-3 leading-snug font-bold"><CheckCircle2 className="w-5 h-5 text-[#22c55e] shrink-0" /> 4 Bônus Exclusivos (R$ 302 inclusos)</li>
             <li className="flex items-start gap-3 leading-snug"><CheckCircle2 className="w-5 h-5 text-[#22c55e] shrink-0" /> Planilha de Planejamento Anual</li>
             <li className="flex items-start gap-3 leading-snug"><CheckCircle2 className="w-5 h-5 text-[#22c55e] shrink-0" /> Guia de Adaptação por Faixa Etária</li>
             <li className="flex items-start gap-3 leading-snug"><CheckCircle2 className="w-5 h-5 text-[#22c55e] shrink-0" /> Kit de Fichas de Avaliação</li>
             <li className="flex items-start gap-3 leading-snug"><CheckCircle2 className="w-5 h-5 text-[#22c55e] shrink-0" /> Lista de Materiais Alternativos</li>
             <li className="flex items-start gap-3 leading-snug"><CheckCircle2 className="w-5 h-5 text-[#22c55e] shrink-0" /> Acesso Imediato no E-mail</li>
             <li className="flex items-start gap-3 leading-snug"><CheckCircle2 className="w-5 h-5 text-[#22c55e] shrink-0" /> Garantia Incondicional de 7 Dias</li>
           </ul>

           <a href="https://ggcheckout.app/checkout/v5/AGjeyXVQhsXk74NuiFFI" target="_blank" rel="noopener noreferrer" className="w-full mt-auto block text-center bg-[#22c55e] hover:bg-[#16a34a] text-white font-extrabold text-sm md:text-base py-5 px-6 rounded-2xl shadow-[0_8px_25px_0_rgba(34,197,94,0.4)] transition-all transform hover:scale-[1.02] mb-6 flex flex-col items-center justify-center">
             QUERO O PLANO COMPLETO POR R$ 17,90
             <span className="text-xs font-normal mt-1 opacity-90">&rarr; Clique aqui para acessar</span>
           </a>
           
           <div className="flex flex-wrap items-center justify-center gap-4 text-[10px] text-gray-400 uppercase font-bold tracking-wider">
             <div className="flex items-center gap-1"><img src="https://res.cloudinary.com/didabxbtf/image/upload/v1781574111/transferir_uhinjn.svg" alt="Seguro" className="w-3 h-3" /> Compra Segura</div>
             <div className="flex items-center gap-1"><CreditCard className="w-3 h-3"/> Cartão ou Pix</div>
             <div className="flex items-center gap-1"><Zap className="w-3 h-3 text-yellow-500 fill-current"/> Acesso Imediato</div>
           </div>
        </div>

        {/* Basic Plan */}
        <div className="bg-white border border-gray-200 rounded-[2rem] p-8 md:p-10 shadow-sm flex flex-col text-center w-full max-w-md lg:max-w-[380px]">
           <h3 className="text-gray-500 text-sm font-bold uppercase tracking-widest mb-4">Plano Básico</h3>
           <div className="flex items-baseline justify-center gap-1 mb-8">
             <span className="text-xl font-bold text-gray-900">R$</span>
             <span className="text-5xl font-extrabold text-gray-900 tracking-tighter">5,97</span>
           </div>
           
           <ul className="text-sm text-left flex flex-col gap-4 mb-10 text-gray-600 font-medium">
             <li className="flex items-start gap-3 leading-snug"><CheckCircle2 className="w-5 h-5 text-[#22c55e] shrink-0" /> +150 Dinâmicas Prontas de Funcional Kids</li>
             <li className="flex items-start gap-3 leading-snug"><CheckCircle2 className="w-5 h-5 text-[#22c55e] shrink-0" /> Acesso Imediato no E-mail</li>
             <li className="flex items-start gap-3 leading-snug"><CheckCircle2 className="w-5 h-5 text-[#22c55e] shrink-0" /> Garantia Incondicional de 7 Dias</li>
             <li className="flex items-start gap-3 leading-snug text-gray-400"><XCircle className="w-5 h-5 text-red-500/40 shrink-0" /> Sem os 4 Bônus Exclusivos (R$ 302)</li>
             <li className="flex items-start gap-3 leading-snug text-gray-400"><XCircle className="w-5 h-5 text-red-500/40 shrink-0" /> Sem Planilha de Planejamento Anual</li>
             <li className="flex items-start gap-3 leading-snug text-gray-400"><XCircle className="w-5 h-5 text-red-500/40 shrink-0" /> Sem Guia de Adaptação por Idade</li>
           </ul>
           
           <button 
             onClick={() => setShowDiscountModal(true)}
             className="mt-auto bg-[#1f2937] hover:bg-black text-white font-bold py-4 px-6 rounded-2xl transition-colors text-sm md:text-base w-full"
           >
             Pegar só o básico (R$ 5,97)
           </button>
        </div>
      </div>

      {showDiscountModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] p-6 md:p-8 max-w-md w-full shadow-2xl relative border-[6px] border-[#22c55e] animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setShowDiscountModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 outline-none"
            >
              <XCircle className="w-6 h-6" />
            </button>
            <div className="text-center mb-6">
              <div className="bg-[#ffb800] text-black text-[10px] font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-4 shadow-sm">
                🔥 VOCÊ GANHOU UM DESCONTO
              </div>
              <h3 className="text-2xl font-extrabold text-gray-900 mb-2 leading-tight">
                Leve todos os bônus por <span className="text-[#22c55e]">menos do que você imaginava</span>!
              </h3>
              <p className="text-sm font-medium text-gray-600 mb-4">
                Ao invés de <span className="line-through">R$ 17,90</span>, destrave o <strong className="text-gray-900">PLANO COMPLETO</strong> por um valor especial agora:
              </p>
              
              <div className="flex items-baseline justify-center gap-1 mb-2 text-[#16a34a]">
                <span className="text-xl font-bold">R$</span>
                <span className="text-6xl font-extrabold tracking-tighter text-[#16a34a]">9,99</span>
              </div>
              <p className="text-[10px] uppercase font-bold text-gray-400 mb-6 tracking-widest">+150 Dinâmicas + 4 Bônus Exclusivos</p>
            </div>
            
            <div className="flex flex-col gap-3">
              <a
                href="https://ggcheckout.app/checkout/v5/3jsqcT0NwMwmJvaFtiwB"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowDiscountModal(false)}
                className="w-full block text-center bg-[#22c55e] hover:bg-[#16a34a] text-white font-extrabold py-4 px-6 rounded-2xl shadow-[0_4px_14px_0_rgba(34,197,94,0.39)] transition-all transform hover:scale-[1.02]"
              >
                SIM! QUERO O COMPLETO POR R$ 9,99
              </a>
              <a 
                href="https://ggcheckout.app/checkout/v5/2BXzuDFL4G23ILsTrxPy"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowDiscountModal(false)}
                className="w-full block text-center bg-gray-100 hover:bg-gray-200 text-gray-500 font-bold py-3 px-6 rounded-2xl transition-colors text-xs md:text-sm"
              >
                Não, quero continuar com o básico mesmo
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Guarantee() {
  return (
    <section className="bg-white py-20 px-4 border-b border-gray-100">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
        {/* Guarantee seal image */}
        <div className="w-48 h-48 mb-8 flex justify-center items-center">
          <img src="https://res.cloudinary.com/didabxbtf/image/upload/v1781574494/imgi_14_Selo-de-Garantia-de-7-Dias-PNG-Transparente-Sem-Fundo-1_ztd2wr.png" alt="Garantia de 7 dias" className="w-full h-auto drop-shadow-xl hover:scale-105 transition-transform duration-500" />
        </div>
        
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#1f2937] mb-6">Compre sem risco nenhum</h2>
        <p className="text-gray-600 leading-relaxed text-sm md:text-base font-medium max-w-xl mx-auto">
          Você tem <strong className="text-gray-900">7 dias</strong> pra testar o material. Se não amar, devolvemos <strong className="text-gray-900">100% do seu dinheiro</strong> — sem perguntas, sem burocracia. O risco é todo nosso. Você só paga se realmente gostar do material.
        </p>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "Esse é o preço final? Tem alguma assinatura ou cobrança recorrente?", a: "É pagamento único de R$ 5,97 (plano básico) ou R$ 17,90 (plano completo). Sem mensalidade, sem cobrança extra, sem letras miúdas. Você paga uma vez e acessa pra sempre." },
    { q: "Como recebo o acesso?", a: "Assim que o pagamento é aprovado, você recebe o acesso imediatamente no seu e-mail de compra." },
    { q: "E se eu comprar e não conseguir aplicar com minha turma?", a: "O material é focado na aplicação prática. Mas se achar que não funciona para sua realidade, basta pedir reembolso nos primeiros 7 dias." },
    { q: "Funciona no celular ou só no computador?", a: "Você pode acessar, ler e baixar tudo pelo celular tranquilamente, ou pelo computador se preferir." },
    { q: "Pra qual faixa etária funciona?", a: "O foco principal é para crianças de 3 a 12 anos, com categorias separadas por idade." },
    { q: "Preciso de muitos materiais?", a: "Não. A maioria das dinâmicas exige materiais simples de escola ou nem precisa de materiais." },
    { q: "Funciona em qualquer espaço?", a: "Sim, existem dinâmicas para espaços curtos de sala de aula e para espaços amplos de quadra." }
  ];

  const [open, setOpen] = useState(0); // first open by default based on screenshot

  return (
    <section className="bg-white py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-extrabold text-center text-[#1f2937] mb-12">Ainda Está com Alguma Dúvida?</h2>
        
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-gray-100 last:border-0 pb-4 pt-2">
              <button 
                onClick={() => setOpen(open === i ? -1 : i)} 
                className="w-full flex justify-between items-center text-left py-2 hover:text-[#16a34a] transition-colors focus:outline-none"
                aria-expanded={open === i}
              >
                <span className="font-bold text-gray-900 pr-8 text-sm md:text-base leading-snug">{faq.q}</span>
                {open === i ? <ChevronUp className="w-5 h-5 text-gray-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />}
              </button>
              {open === i && (
                <div className="pt-3 pb-2 text-gray-600 text-sm md:text-base pr-8 leading-relaxed font-medium">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FooterCTA() {
  return (
    <section className="bg-[#16a34a] py-20 px-4 text-center">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        <ShieldCheck className="w-14 h-14 text-white mb-8 opacity-90" />
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-10 leading-tight tracking-tight">
          Não crie mais uma aula do zero.<br/>Comece amanhã com 150 dinâmicas prontas.
        </h2>
        
        <a href="#planos" className="bg-white text-[#16a34a] hover:bg-gray-50 font-extrabold text-lg md:text-xl py-5 px-12 rounded-full shadow-2xl transition-all transform hover:scale-105 inline-block mb-8">
          QUERO MEU ACESSO AGORA &rarr;
        </a>
        
        <div className="flex items-center justify-center gap-2 text-green-100 text-[10px] md:text-xs font-bold uppercase tracking-widest">
          <img src="https://res.cloudinary.com/didabxbtf/image/upload/v1781574111/transferir_uhinjn.svg" alt="Seguro" className="w-3.5 h-3.5" /> Acesso imediato no e-mail - Garantia de 7 dias
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white py-12 px-4 text-center">
      <div className="flex items-center justify-center gap-2 text-gray-500 text-[10px] font-bold uppercase mb-6 tracking-widest">
        <img src="https://res.cloudinary.com/didabxbtf/image/upload/v1781574111/transferir_uhinjn.svg" alt="Seguro" className="w-3.5 h-3.5" /> Pagamento 100% Seguro - Acesso Imediato
      </div>
      <p className="text-gray-400 text-[10px] font-bold mb-4 uppercase tracking-widest">
        &copy; 2024 - TODOS OS DIREITOS RESERVADOS
      </p>
      <div className="text-gray-400 text-[10px] font-bold uppercase tracking-widest flex flex-wrap justify-center gap-4">
        <a href="#" className="hover:text-gray-600 transition">Termos</a>
        <span>&bull;</span>
        <a href="#" className="hover:text-gray-600 transition">Política de Privacidade</a>
        <span>&bull;</span>
        <a href="#" className="hover:text-gray-600 transition">Contato</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="font-sans antialiased text-gray-900 bg-white">
      <TopBanner />
      <Hero />
      <Problems />
      <Author />
      <Deliverables />
      <Testimonials />
      <Bonuses />
      <Pricing />
      <Guarantee />
      <FAQ />
      <FooterCTA />
      <Footer />
    </div>
  );
}
