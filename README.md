# 🤖 GPT ASSISTANT

Sesli komutlarla GPT ve DALL-E modellerini kullanabileceğiniz, yapay zeka destekli bir React Native mobil uygulamasıdır. Konuşarak soru sorabilir, metin yanıtları alabilir ve doğal dil isteklerine göre yapay zeka görselleri oluşturabilirsiniz.

---

## 🛠️ Kullanılan Teknolojiler

- **React Native** 0.85.3
- **React** 19.2.3
- **TypeScript**
- **NativeWind** (Tailwind CSS for React Native)
- **OpenAI API** (GPT-5 Mini & DALL-E / gpt-image-1)
- **@react-native-community/voice** — Ses tanıma
- **react-native-tts** — Metin okuma (Text-to-Speech)
- **@react-navigation/native** — Sayfa navigasyonu
- **Axios** — HTTP istekleri
- **react-native-responsive-screen** — Duyarlı ekran ölçüleri

---

## ⭐ Özellikler

- 🎙️ **Sesli Giriş** — Mikrofon butonu ile sesli soru sorma desteği (Türkçe dil tanıma)
- 🔊 **Metin Okuma (TTS)** — Yapay zeka yanıtlarını sesli olarak dinleme
- 💬 **ChatGPT Entegrasyonu** — GPT-5 Mini modeli ile akıllı metin yanıtları
- 🎨 **DALL-E / Görsel Üretimi** — Kullanıcının isteğine göre otomatik görsel oluşturma
- 🧠 **Akıllı Yönlendirme** — Kullanıcı mesajının resim mi yoksa metin mi istediğini otomatik algılama
- 🖼️ **Görsel Mesaj Baloncukları** — Üretilen görselleri sohbet ekranında önizleme
- 🗂️ **Sohbet Geçmişi** — Tüm konuşma akışını kaydırılabilir listede görüntüleme
- 🧹 **Sohbeti Temizleme** — Tek tıkla konuşma geçmişini sıfırlama
- ⏹️ **TTS Durdurma** — Yapay zeka yanıtı okunurken sesli okumayı durdurabilme
- ⏳ **Yükleme Durumu** — API isteği süresince yükleniyor görseli ile kullanıcı deneyimi
- 📱 **Responsive Tasarım** — `react-native-responsive-screen` ile her ekran boyutuna uyumlu arayüz
- 🌟 **Karşılama Ekranı** — Uygulamaya özel Welcome ekranı ile akıcı giriş deneyimi

---

## 💡 Teknik Özellikler

- **Akıllı Niyet Tespiti** — Gelen mesajın görsel mi yoksa metin mi istediğini belirlemek için ilk GPT isteği yapılır; buna göre ChatGPT veya DALL-E API'sine yönlendirme gerçekleşir
- **Modüler API Katmanı** — `chatGptApiCall` ve `dalleApiCall` fonksiyonları ayrı tutularak temiz mimari
- **Environment Variables** — API anahtarı `react-native-dotenv` ile `.env` üzerinden güvenli şekilde yönetilir
- **NativeWind ile Stil** — Tailwind CSS sınıfları doğrudan React Native bileşenlerine uygulanır
- **Voice Lifecycle Yönetimi** — `useEffect` içinde voice event handler'ları bağlanır, cleanup ile bellek sızıntısı önlenir
- **TTS Event Listener'ları** — `tts-start`, `tts-progress`, `tts-finish`, `tts-cancel` olayları ile speaking durumu yönetimi
- **ScrollView Otomatik Kaydırma** — Her yeni mesajda liste otomatik olarak en alta kaydırılır
- **Stack Navigator** — `WelcomeScreen` ve `HomeScreen` arasında native stack geçişi
