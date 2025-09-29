import React from 'react';

export default function TermsPage() {
  return (
    <div className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg">
        <h1 className="magazine-title">Termos de Compra</h1>
        <p className="body-text text-gray-500">Última atualização: [DATA]</p>

        <h2>1. Objeto</h2>
        <p>O presente contrato tem por objeto estabelecer os termos e condições gerais de compra do curso online "VOLTA", disponibilizado em nossa plataforma.</p>

        <h2>2. Acesso ao Curso</h2>
        <p>O acesso ao conteúdo do curso é pessoal, intransferível e vitalício, concedido exclusivamente ao comprador após a confirmação do pagamento.</p>
        <p>O acesso é liberado sequencialmente. Uma nova aula é disponibilizada após a conclusão da aula anterior, garantindo uma jornada de aprendizado estruturada.</p>

        <h2>3. Pagamento</h2>
        <p>O pagamento pode ser efetuado através das opções disponibilizadas na página de checkout. A liberação do acesso está condicionada à confirmação da transação pela instituição financeira.</p>

        <h2>4. Cancelamento e Reembolso</h2>
        <p>O comprador poderá exercer o direito de arrependimento no prazo de 7 (sete) dias corridos, a contar da data da compra, solicitando o cancelamento e o reembolso integral do valor pago.</p>
        <p>Após o período de 7 dias, não serão realizados reembolsos.</p>

        <h2>5. Propriedade Intelectual</h2>
        <p>Todo o conteúdo disponibilizado (vídeos, textos, áudios, etc.) é de propriedade exclusiva do VOLTA. É expressamente proibida a cópia, reprodução, distribuição ou compartilhamento do material com terceiros.</p>

        <h2>6. Disposições Gerais</h2>
        <p>Reservamo-nos o direito de alterar os termos deste contrato a qualquer momento. Quaisquer alterações entrarão em vigor imediatamente após sua publicação na plataforma.</p>
      </div>
    </div>
  );
}