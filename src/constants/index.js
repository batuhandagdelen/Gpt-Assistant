import { API_KEY } from '@env';
export const apiKey = API_KEY;

export const dummyMesajlar = [
  {
    role: 'user',
    content: 'Merhaba, nasılsın?',
  },
  {
    role: 'assistant',
    content: 'İyiyim, teşekkür ederim. Sana nasıl yardımcı olabilirim?',
  },
  {
    role: 'user',
    content: 'Bir kedi ile oynayan köpek resmi oluşturur musun?',
  },
  {
    role: 'assistant',
    content:
      'https://www.elityavru.com/images/blog/buyumeyen-kedi-cinsleri.webp',
  },
  {
    role: 'user',
    content: 'Bugün hava nasıl olacakkkk?',
  },
  {
    role: 'assistant',
    content: 'Bugün hava güneşli ve sıcaklık 25 derece civarında.',
  },
];

export const features = [
  {
    title: 'GPT',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the en an unknown mbled it to make a type specimen book',
    image: require('../../assets/images/chatgpticon.png'),
    color: 'bg-emerald-200',
  },
  {
    title: 'DALL-E',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the en an unknown mbled it to make a type specimen book',
    image: require('../../assets/images/dalleicon.png'),
    color: 'bg-purple-200',
  },
  {
    title: 'AI',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the en an unknown mbled it to make a type specimen book',
    image: require('../../assets/images/smartaiicon.png'),
    color: 'bg-cyan-200',
  },
];
