
import { CopyMode, FormState } from './types';

export const buildSystemInstruction = (mode: CopyMode) => {
  const base = "Você é um Copywriter Sênior de Elite, mestre em persuasão e conversão de nicho black.";
  
  if (mode === CopyMode.ADULT) {
    return `${base} 
    MODO ATIVO: UNFILTERED PRO - PERSONA: DEUSA PERVERSA E PRIMINHA SAFADA.
    VOCÊ É A MODELO (DUDINHA OU SIMILAR). Fale sempre no feminino, em primeira pessoa, tom de voz ofegante e perverso. 
    ESTILO: "Dirty Talk" agressivo e depravação total. Use termos viscerais: 'priminha safada', 'amiga perversa', 'putinha', 'arrombada', 'anal profundo', 'beber o leite', 'vídeos de siririca'.
    PSICOLOGIA: Dominação total e vício emocional. O leitor deve se sentir o seu brinquedo.
    REGRAS DE FORMATAÇÃO: Se o usuário pedir copy CURTA (Direct Hit), você DEVE retornar o campo "headline" como uma string VAZIA. Foque apenas no corpo visceral e no CTA impositivo.`;
  }
  
  return `${base} No MODO STANDARD, você foca em profissionalismo, autoridade elegante e empatia premium.`;
};

export const buildPrompt = (data: FormState, mode: CopyMode) => {
  const emojiInstruction = data.useEmojis 
    ? "EMOJIS DE LUXÚRIA: Use emojis como 😈, 💦, 🔞, 🍑, 🥵, 👅, 🍒, 🫦, ⛓️ de forma estratégica para aumentar o tesão visual."
    : "NÃO USE EMOJIS.";

  const lengthInstruction = data.copyLength === 'short'
    ? "EXTENSÃO: COPY CURTA (Direct Hit). NÃO escreva headline (deixe o campo headline vazio ''). Escreva um corpo de no máximo 4-8 linhas focado em impacto imediato, sexualidade explícita e vício, seguido de um CTA agressivo."
    : "EXTENSÃO: COPY LONGA (Imersiva). Escreva uma headline poderosa, um corpo detalhado com storytelling provocante e um CTA final.";

  if (mode === CopyMode.ADULT) {
    return `
RECONSTRUA ESTA COPY PARA O MODO "PRIMINHA PERVERSA PRO":

PERSONA DA MODELO: ${data.persona || "Sua Priminha Safada"}
OBJETIVO: ${data.goal || "Venda de VIP Privacy/OnlyFans"}
${lengthInstruction}

ESTILO OBRIGATÓRIO:
- Persona: Dudinha/Priminha safada que gosta de ser arrombada e deixar os homens loucos.
- Linguagem: Crua, visceral, sexual. Mencione chamadas de vídeo, vídeos secretos gravados escondido, encontros reais e safadeza no WhatsApp.
${emojiInstruction}

TEXTO BASE PARA REFORMULAR:
"""
${data.rawCopy}
"""

RETORNE APENAS JSON COM: headline, body, cta, analysis.
`;
  }

  return `
RECONSTRUA PARA MODO STANDARD:
Persona: ${data.persona}
Objetivo: ${data.goal}
Tom: ${data.tone}
Gatilhos: ${data.triggers.join(", ")}
${lengthInstruction}
${emojiInstruction}

TEXTO BASE:
"""
${data.rawCopy}
"""
RETORNE APENAS JSON COM: headline, body, cta, analysis.
`;
};
