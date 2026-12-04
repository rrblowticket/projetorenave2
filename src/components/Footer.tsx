const Footer = () => {
  return (
    <footer 
      className="py-[30px] px-5 md:px-[60px] mt-[40px]"
      style={{ backgroundColor: 'hsl(var(--lp-card-black))' }}
    >
      <div className="w-full max-w-4xl mx-auto text-center space-y-[14px]">
        <p 
          className="text-[14px] leading-[1.8]"
          style={{ 
            fontFamily: 'Montserrat, Inter, Lato, system-ui, sans-serif',
            fontWeight: 400,
            color: 'hsl(var(--lp-subtle))'
          }}
        >
          Copyright © 2026 · Todos os direitos reservados.
        </p>

        <p 
          className="text-[13px] leading-[1.6] max-w-xl mx-auto"
          style={{ 
            fontFamily: 'Montserrat, Inter, Lato, system-ui, sans-serif',
            color: 'hsl(var(--lp-muted) / 0.7)'
          }}
        >
          Este é um material educacional independente, sem vínculo, autorização, parceria ou endosso atribuído a CONTRAN, SENATRAN, DETRANs ou integradoras.
        </p>

        <p 
          className="text-[13px] leading-[1.6] max-w-xl mx-auto"
          style={{ 
            fontFamily: 'Montserrat, Inter, Lato, system-ui, sans-serif',
            color: 'hsl(var(--lp-muted) / 0.7)'
          }}
        >
          O conteúdo tem finalidade educativa e de apoio à organização operacional. A compra não regulariza a empresa, não conclui credenciamento ou transferência e não garante financiamento ou ausência de multas. Não inclui sistema integrado, consulta por placa, apuração tributária, consultoria individual ou certificação.
        </p>

        <p 
          className="text-[13px] leading-[1.6] max-w-xl mx-auto"
          style={{ 
            fontFamily: 'Montserrat, Inter, Lato, system-ui, sans-serif',
            color: 'hsl(var(--lp-muted) / 0.7)'
          }}
        >
          Consulte as fontes indicadas e confirme os procedimentos aplicáveis ao caso concreto na UF, na integradora e nos órgãos competentes. Procure orientação profissional quando necessário. A conferência interna não equivale a aprovação oficial.
        </p>

        <p 
          className="text-[13px] leading-[1.6] max-w-xl mx-auto"
          style={{ 
            fontFamily: 'Montserrat, Inter, Lato, system-ui, sans-serif',
            color: 'hsl(var(--lp-muted) / 0.7)'
          }}
        >
          Este site não possui vínculo com Facebook™, Instagram™, Google™ ou outras plataformas mencionadas.
        </p>

        <p 
          className="text-[13px] leading-[1.6] max-w-2xl mx-auto"
          style={{ 
            fontFamily: 'Montserrat, Inter, Lato, system-ui, sans-serif',
            color: 'hsl(var(--lp-muted) / 0.7)'
          }}
        >
          O material é protegido por direitos autorais. Não é permitida sua revenda, distribuição pública ou reprodução não autorizada.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
