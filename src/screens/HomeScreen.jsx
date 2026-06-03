import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Features from '../components/features';
import Voice from '@react-native-community/voice';
import { dummyMesajlar } from '../constants';
import { apiCall } from '../api/openAI';
import Tts from 'react-native-tts';
const HomeScreen = () => {
  const [messages, setMessages] = useState(dummyMesajlar);
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [result, setResult] = useState('');
  const ScrollViewRef = useRef();

  const startTextToSpeech = message => {
    if (!message.content) return;

    if (
      !message.content.includes('https') &&
      !message.content.includes('data:image/png;base64')
    ) {
      setSpeaking(true);
      Tts.speak(message.content, {
        iosVoiceId: 'com.apple.ttsbundle.Moira-compact',
        rate: 0.5,
      });
    }
  };

  const speechStartHandler = () => console.log('speechStartHandler');
  const speechEndHandler = () => {
    console.log('speechEndHandler');
    setRecording(false);
  };
  const speechResultsHandler = e => {
    console.log('speechResulstHandler');
    const text = e.value[0];
    console.log(text);
    setResult(text);
  };
  const speechErrorHandler = e => {
    console.log('speechErrorHandler: ', JSON.stringify(e));
  };

  const fetchResponse = () => {
    if (result.trim().length > 0) {
      let newMessages = [...messages];
      newMessages.push({ role: 'user', content: result });
      setMessages(newMessages);

      setLoading(true);

      apiCall(result.trim(), newMessages).then(res => {
        console.log('api call sonucu', res);
        setLoading(false);
        if (res?.success) {
          setMessages([...res.data]);
          setResult('');
          updateScrollView();
          startTextToSpeech(res.data[res.data.length - 1]);
        } else {
          Alert.alert('Hata', res.msg || 'Bir hata oluştu');
        }
      });
    }
  };

  const updateScrollView = () => {
    setTimeout(() => {
      ScrollViewRef?.current?.scrollToEnd({ animated: true });
    }, 1000);
  };

  useEffect(() => {
    Voice.onSpeechStart = speechStartHandler;
    Voice.onSpeechEnd = speechEndHandler;
    Voice.onSpeechResults = speechResultsHandler;
    Voice.onSpeechError = speechErrorHandler;

    Tts.addEventListener('tts-start', event => console.log('start', event));
    Tts.addEventListener('tts-progress', event =>
      console.log('progress', event),
    );
    Tts.addEventListener('tts-finish', event => {
      console.log('finished', event);
      setSpeaking(false);
    });
    Tts.addEventListener('tts-cancel', event => console.log('cancel', event));

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const clear = () => {
    setMessages([]);
    setSpeaking(false);
    try {
      Tts.stop()?.catch(() => {});
    } catch (error) {
      console.log('Tts.stop hata:', error);
    }
  };

  // kayıt başladığında

  const startRecording = async () => {
    try {
      console.log('startRecording');
      setRecording(true);
      setSpeaking(true);
      await Voice.start('tr-TR');
    } catch (error) {
      console.log(error);
      setRecording(false);
    }
  };

  // kayıt durdur
  const stopRecording = async () => {
    try {
      await Voice.stop();
      setRecording(false);
      setSpeaking(false);
      fetchResponse();
    } catch (error) {
      console.log(error);
      setRecording(false);
      setSpeaking(false);
    }
  };

  return (
    <View className="flex-1 bg-white">
      <SafeAreaView className="flex-1 flex mx-5">
        <View className="flex-row justify-center">
          <Image
            source={require('../../assets/images/bot.png')}
            style={{ width: hp(15), height: hp(15) }}
          />
        </View>
        {messages.length > 0 ? (
          <View className="flex-1">
            <Text
              style={{ fontSize: wp(5) }}
              className="text-gray-700 font-semibold ml-1"
            >
              Gpt Assistant
            </Text>

            <ScrollView
              ref={ScrollViewRef}
              bounces={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ gap: hp(2) }}
            >
              {messages.map((message, index) => {
                // assitant message
                if (message.role === 'assistant') {
                  if (
                    message.content.includes('https') ||
                    message.content.includes('data:image/png;base64')
                  )
                    return (
                      <View key={index} className="flex-row justify-start">
                        <View className="p-2 flex rounded-2xl bg-emerald-500 rounded-tl-none">
                          <Image
                            source={{ uri: message.content }}
                            className="rounded-2xl"
                            resizeMode="contain"
                            style={{ width: wp(60), height: wp(60) }}
                          />
                        </View>
                      </View>
                    );
                  else {
                    return (
                      <View
                        style={{ width: wp(70) }}
                        key={index}
                        className="bg-emerald-100 rounded-xl p-2 rounded-tl-none"
                      >
                        <Text>{message.content}</Text>
                      </View>
                    );
                  }
                } else {
                  // kullanıcı message
                  return (
                    <View key={index} className="flex-row justify-end">
                      <View
                        className="bg-white rounded-xl p-2 rounded-tr-none"
                        style={{ maxWidth: wp(70) }}
                      >
                        <Text>{message.content}</Text>
                      </View>
                    </View>
                  );
                }
              })}
            </ScrollView>
          </View>
        ) : (
          <Features />
        )}
        {/* kayıt */}
        <View className="flex justify-center items-center mt-4 ">
          {loading ? (
            <Image
              source={require('../../assets/images/loading.png')}
              style={{ width: hp(8), height: hp(8) }}
            />
          ) : recording ? (
            <TouchableOpacity onPress={stopRecording}>
              <Image
                className="rounded-full"
                source={require('../../assets/images/voiceloadingicon.png')}
                style={{ width: hp(10), height: hp(10) }}
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={startRecording}>
              <Image
                className="rounded-full"
                source={require('../../assets/images/recordingicon.png')}
                style={{ width: hp(10), height: hp(10) }}
              />
            </TouchableOpacity>
          )}
          {messages.length > 0 && (
            <TouchableOpacity
              onPress={clear}
              className="bg-neutral-400 rounded-3xl p-2 absolute right-10"
            >
              <Text>Temizle</Text>
            </TouchableOpacity>
          )}

          {speaking && (
            <TouchableOpacity
              onPress={stopRecording}
              className="bg-red-400 rounded-3xl p-2 absolute left-10"
            >
              <Text>Durdur</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
};

export default HomeScreen;
