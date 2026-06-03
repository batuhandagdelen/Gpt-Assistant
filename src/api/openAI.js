import axios from 'axios';
const { apiKey } = require('../constants');

const client = axios.create({
  headers: {
    Authorization: 'Bearer ' + apiKey,
    'Content-Type': 'application/json',
  },
});

const chatGptEndpoint = 'https://api.openai.com/v1/responses';

const dalleEndpoint = 'https://api.openai.com/v1/images/generations';

const getText = data => {
  return (
    data?.output_text ||
    data?.output
      ?.flatMap(item => item.content || [])
      ?.find(content => content.type == 'output_text')?.text
  );
};
export const apiCall = async (prompt, messages = []) => {
  try {
    console.log('istek atılıyor...');
    const res = await client.post(chatGptEndpoint, {
      model: 'gpt-5-mini',
      input: [
        {
          role: 'user',
          content: `Bu mesaj bir yapa zeka resmi, görseli, sanatı veya benzer bir şey oluşturma istiyor mu? ${prompt}. Sadece evet veya hayır olarak cevap ver.`,
        },
      ],
    });

    console.log('res', res.data);

    let isArt = getText(res.data)?.trim().toLowerCase();

    if (isArt?.includes('evet')) {
      console.log('resim api kullanılacak');
      return await dalleApiCall(prompt, messages);
    } else {
      console.log('chatgpt api kullanılacak');
      return await chatGptApiCall(prompt, messages);
    }
  } catch (error) {
    console.log('error: ', error.response?.data || error.message);
    return {
      success: false,
      msg: error.response?.data?.error?.message || error.message,
    };
  }
};

// ChatGPT API CALL

const chatGptApiCall = async (prompt, messages = []) => {
  try {
    const updatedMessages = [...messages];
    const res = await client.post(chatGptEndpoint, {
      model: 'gpt-5-mini',
      input: updatedMessages,
    });

    const answer =
      res.data?.output_text ||
      res.data?.output?.[0]?.content?.[0]?.text ||
      res.data?.choices?.[0]?.message?.content;

    if (!answer) {
      return {
        success: false,
        msg: 'Cevap alınamadı',
      };
    }

    updatedMessages.push({ role: 'assistant', content: answer });
    return {
      success: true,
      data: updatedMessages,
    };
  } catch (error) {
    console.log('hata', error.response?.data || error.message);
    return {
      success: false,
      msg: error.response?.data?.message || error.message,
    };
  }
};

// DALLE APİ CALL

const dalleApiCall = async (prompt, messages = []) => {
  try {
    const res = await client.post(dalleEndpoint, {
      model: 'gpt-image-1',
      prompt,
      n: 1,
      size: '1024x1024',
    });
    const imageBase64 = res?.data?.data?.[0]?.b64_json;

    if (!imageBase64) {
      return {
        success: false,
        msg: 'Resim alınamadı',
      };
    }

    const imageUri = `data:image/png;base64,${imageBase64}`;

    messages.push({ role: 'assistant', content: imageUri });
    return {
      success: true,
      data: messages,
    };
  } catch (error) {
    console.log('resim alınamadı', error.response?.data || error.message);
    return {
      success: false,
      msg: error.response?.data?.message || error.message,
    };
  }
};
