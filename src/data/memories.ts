/**
 * data/memories.ts
 * Array tipado com as 8 memórias/marcos da história de vocês
 * Edite as histórias e perguntas conforme necessário
 */

import { Memory } from '../types/index';
import carousel1 from '../assets/memories/carousel-1.png';
import carousel2 from '../assets/memories/carousel-2.jpg';
import carousel3 from '../assets/memories/carousel-3.png';
import carousel4 from '../assets/memories/carousel-4.png';
import carousel5 from '../assets/memories/carousel-5.png';
import carousel6 from '../assets/memories/carousel-6.png';
import carousel7 from '../assets/memories/carousel-7.png';
import carousel8 from '../assets/memories/carousel-8.png';

export const memories: Memory[] = [
  {
    id: 1,
    phase: 1,
    title: 'Como tudo começou',
    icon: 'Smartphone',
    emoji: '📱',
    description: 'Aquela nossa primeira conversa',
    fullStory:
      'Eu tava na internet só pra passar o tempo, sem intenção nenhuma de namorar. Mas aí a gente começou a conversar e as papeadas eram tão boas que eu adorava até quando você me mandava mensagem de madrugada. Foi muito gostoso ver como a gente foi se aproximando aos pouquinhos.',
    quizQuestion: 'Onde a gente começou a conversar mesmo?',
    quizOptions: [
      { id: 'a', text: 'No Instagram' },
      { id: 'b', text: 'No Facebook Dating' },
      { id: 'c', text: 'No Tinder' },
      { id: 'd', text: 'No Bumble' },
    ],
    correctAnswerId: 'b',
    backgroundColor: 'from-blue-100 via-purple-50 to-pink-100',
    accentColor: 'bg-blue-200',
  },

  {
    id: 2,
    phase: 2,
    title: 'As Aventuras de Chorão',
    icon: 'Dog',
    emoji: '🐕',
    description: 'Histórias do melhor cachorro',
    fullStory:
      'As histórias que você me contava do Chorão eram muito boas! Eu rachava de rir imaginando ele aprontando no quintal e as missões que ele arrumava. De tanto você falar dele com esse carinho, ele acabou ganhando um super espaço no meu coração também.',
    quizQuestion: 'Qual daquelas histórias do Chorão eu mais dava risada?',
    quizOptions: [
      { id: 'a', text: 'A perseguição dos morcegos' },
      { id: 'b', text: 'Quando ele roubou comida' },
      { id: 'c', text: 'A noite na chuva' },
      { id: 'd', text: 'Quando ele caiu na piscina' },
    ],
    correctAnswerId: 'a',
    backgroundColor: 'from-amber-50 via-yellow-50 to-orange-100',
    accentColor: 'bg-yellow-200',
  },

  {
    id: 3,
    phase: 3,
    title: 'O Primeiro Presentinho',
    icon: 'Bird',
    emoji: '🎀',
    description: 'Um mimo feito à mão',
    fullStory:
      'Quando eu fiz aquele presentinho à mão pra você, queria que sentisse o quanto já era especial pra mim. Foi tudo feito com muito carinho, e fico super feliz de ver que você guardou e que acabou virando a nossa marca registrada.',
    quizQuestion: 'Lembra qual foi a primeira coisinha que eu te dei?',
    quizOptions: [
      { id: 'a', text: 'Um ursinho rosa' },
      { id: 'b', text: 'Um pato de perler beads com chapéuzinho' },
      { id: 'c', text: 'Uma aliança de prata' },
      { id: 'd', text: 'Um mangá' },
    ],
    correctAnswerId: 'b',
    backgroundColor: 'from-rose-50 via-pink-100 to-purple-50',
    accentColor: 'bg-pink-200',
  },

  {
    id: 4,
    phase: 4,
    title: 'O Pedido',
    icon: 'Sun',
    emoji: '☀️',
    description: 'Nosso dia no parque',
    fullStory:
      'Aquele piquenique no parque foi bom demais. Quando você me fez a pergunta, parece que tudo fez sentido. Todas as nossas conversas e momentos juntos levaram pra aquele dia, e eu não tive dúvida nenhuma na hora de dizer sim.',
    quizQuestion: 'Que dia mesmo que você me pediu em namoro?',
    quizOptions: [
      { id: 'a', text: '15 de julho de 2025' },
      { id: 'b', text: '20 de julho de 2025' },
      { id: 'c', text: '25 de julho de 2025' },
      { id: 'd', text: '10 de agosto de 2025' },
    ],
    correctAnswerId: 'b',
    backgroundColor: 'from-yellow-50 via-orange-100 to-red-50',
    accentColor: 'bg-yellow-200',
  },

  {
    id: 5,
    phase: 5,
    title: 'Nossos Domingos',
    icon: 'Tv',
    emoji: '🍿',
    description: 'O melhor dia da semana',
    fullStory:
      'Passar o domingo com você é muito bom. Virou sagrado a gente sentar pra ver nossos animes e doramas juntos, ainda mais quando você traz bolo. Eu amo dar risada com você nesses momentos e aproveitar a sua companhia de um jeito tão gostoso e tranquilo.',
    quizQuestion: 'Qual é a nossa programação clássica de domingo?',
    quizOptions: [
      { id: 'a', text: 'Ver anime/dorama comendo o bolo que você traz' },
      { id: 'b', text: 'Levar o Chorão pra passear' },
      { id: 'c', text: 'Ir jantar fora em algum lugar chique' },
      { id: 'd', text: 'Passar o dia inteiro jogando videogame' },
    ],
    correctAnswerId: 'a',
    backgroundColor: 'from-indigo-50 via-purple-100 to-pink-50',
    accentColor: 'bg-purple-200',
  },

  {
    id: 6,
    phase: 6,
    title: 'Meu Porto Seguro',
    icon: 'Heart',
    emoji: '💙',
    description: 'A paz que você me traz',
    fullStory:
      'No fim do dia, o seu cuidado e o seu carinho me trazem muita paz. Você sabe exatamente como me acalmar e me faz me sentir em casa. É muito bom saber que, não importa como seja o dia, eu tenho o meu porto seguro em você.',
    quizQuestion: 'No fim das contas, o que você é pra mim?',
    quizOptions: [
      { id: 'a', text: 'Apenas uma companhia legal' },
      { id: 'b', text: 'Meu porto seguro, a minha paz e o amor da minha vida' },
      { id: 'c', text: 'Alguém pra ver série' },
      { id: 'd', text: 'Um amigo de role' },
    ],
    correctAnswerId: 'b',
    backgroundColor: 'from-blue-100 via-purple-50 to-pink-100',
    accentColor: 'bg-blue-200',
  },
];

export const finalLoveLetterConfig = {
  title: 'Uma Carta Para Você',
  subtitle: '1 Ano Juntos 💙',
  content: `
    Dave,

    Eu admiro muito você por ser um homem incrível e de um caráter tão lindo. Amo ver o cuidado que você tem com o Chorão e com a sua irmã, a Talita. Também gosto muito do jeito que você cuida de mim; mesmo sabendo que eu sei me virar sozinha, você faz questão de me proteger e me apoiar, e eu amo isso.

    Admiro demais o fato de você acordar cedo todos os dias pra cuidar do comércio. Sei que não é fácil, ainda mais aguentando os véi chato que às vezes aparecem lá, mas você faz isso com muita dedicação. Ver o quanto você é um adulto responsável e tá sempre disposto a aprender me enche de orgulho. 

    Eu também admiro muito os seus planos para o futuro. Quero que saiba que eu apoio você em tudo, principalmente porque vejo que seus planos sempre vão mudando pra melhor, evoluindo junto com você.

    Obrigada por me acalmar quando eu preciso e pelo quanto você me faz rir todos os dias. Você é a minha paz e a minha melhor companhia. Feliz um ano de namoro!

    Com todo meu coração,
    Sua Keylla, sua muié
  `,
};

export const photoCarouselConfig = [
  {
    id: 'photo-1',
    src: carousel1,
    caption: '',
  },
  {
    id: 'photo-2',
    src: carousel2,
    caption: '',
  },
  {
    id: 'photo-3',
    src: carousel3,
    caption: '',
  },
  {
    id: 'photo-4',
    src: carousel4,
    caption: '',
  },
  {
    id: 'photo-5',
    src: carousel5,
    caption: '',
  },
  {
    id: 'photo-6',
    src: carousel6,
    caption: '',
  },
  {
    id: 'photo-7',
    src: carousel7,
    caption: '',
  },
  {
    id: 'photo-8',
    src: carousel8,
    caption: '',
  },
];

