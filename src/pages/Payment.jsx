import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Lock, CreditCard } from 'lucide-react';

export default function PaymentPage() {
    return (
        <div className="min-h-screen bg-gray-100 py-12 sm:py-20 grid-background">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold magazine-title text-[#1A1A1A]">Finalize sua Inscrição</h1>
                    <p className="body-text text-gray-600 mt-2">Você está a um passo de iniciar sua transformação.</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Order Summary */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
                        <h2 className="text-2xl font-bold magazine-title mb-6">Resumo do Pedido</h2>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center body-text">
                                <p className="text-gray-600">Mentoria VOLTA (Acesso Vitalício)</p>
                                <p className="font-semibold text-gray-800">R$ 1.200,00</p>
                            </div>
                            <div className="border-t border-gray-200 my-4"></div>
                            <div className="flex justify-between items-center text-xl">
                                <p className="magazine-title font-bold">Total</p>
                                <p className="font-bold pixel-font text-2xl text-[#1A1A1A]">R$ 1.200,00</p>
                            </div>
                             <p className="text-center text-gray-500 body-text text-sm pt-2">ou em até 12x de R$ 120,45</p>
                        </div>

                         <div className="mt-8 bg-gray-50 p-4 rounded-lg text-center">
                            <p className="body-text text-gray-700 font-semibold flex items-center justify-center">
                                <Lock className="w-4 h-4 mr-2 text-green-600"/>
                                Pagamento 100% Seguro
                            </p>
                        </div>
                    </div>

                    {/* Payment Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
                        <h2 className="text-2xl font-bold magazine-title mb-6">Pagamento</h2>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 pixel-font">NOME COMPLETO</label>
                                <Input placeholder="Seu nome" className="rounded-none"/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 pixel-font">E-MAIL</label>
                                <Input type="email" placeholder="seu@email.com" className="rounded-none"/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 pixel-font">DADOS DO CARTÃO</label>
                                <div className="relative">
                                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
                                    <Input placeholder="Número do Cartão" className="rounded-none pl-10"/>
                                </div>
                                <div className="flex gap-4 mt-4">
                                    <Input placeholder="Validade (MM/AA)" className="rounded-none"/>
                                    <Input placeholder="CVC" className="rounded-none"/>
                                </div>
                            </div>
                             <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md body-text mt-4">
                                <p className="font-bold">Atenção:</p>
                                <p>Este é um formulário de exemplo. A integração com um sistema de pagamento (ex: Stripe) precisa ser configurada.</p>
                            </div>
                            <Button size="lg" className="w-full bg-[#1A1A1A] text-white hover:bg-gray-800 rounded-none py-6 text-lg pixel-font">
                                FINALIZAR PAGAMENTO
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}