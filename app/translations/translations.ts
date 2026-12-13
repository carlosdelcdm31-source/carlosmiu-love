export type Translation = {
  // Navbar
  navbarHome: string;
  navbarStory: string;
  navbarGallery: string;
  navbarLetter: string;
  navbarAlbum: string;
  navbarVideos: string;
  navbarCountdown: string;
  navbarFinal: string;

  // Hero
  heroTitle: string;
  heroSubtitle: string;

  // Welcome
  welcomeTitle: string;
  welcomeText: string;
  welcomeButton: string;

  // Story
  storyTitle: string;
  chapter1Date: string;
  chapter1Title: string;
  chapter1Text: string;
  chapter2Date: string;
  chapter2Title: string;
  chapter2Text: string;
  chapter3Date: string;
  chapter3Title: string;
  chapter3Text: string;
  chapter4Date: string;
  chapter4Title: string;
  chapter4Text: string;

  // Love Letter
  loveLetter: string;
  letterOpen: string;
  letterClose: string;
  letterGreeting: string;
  letterParagraph1: string;
  letterParagraph2: string;
  letterParagraph3: string;
  letterParagraph4: string;
  letterParagraph5: string;
  letterParagraph6: string;
  letterParagraph7: string;
  letterParagraph8: string;
  letterLove: string;
  letterSignature: string;
  letterName: string;

  // Gallery and album
  gallery: string;
  album: string;
  memory1Date: string;
  memory1Title: string;
  memory1Text: string;
  memory2Date: string;
  memory2Title: string;
  memory2Text: string;
  memory3Date: string;
  memory3Title: string;
  memory3Text: string;
  memory4Date: string;
  memory4Title: string;
  memory4Text: string;
  memory5Date: string;
  memory5Title: string;
  memory5Text: string;
  memory6Date: string;
  memory6Title: string;
  memory6Text: string;

  // Videos
  videos: string;
  video1Title: string;
  video1Description: string;
  video2Title: string;
  video2Description: string;
  video3Title: string;
  video3Description: string;
  videosComingSoon: string;

  // Countdown
  countdown: string;
  countdownTitle: string;
  countdownDays: string;
  countdownHours: string;
  countdownMinutes: string;
  countdownSeconds: string;

  // Music
  music: string;

  // Final Message
  finalTitle: string;
  finalParagraph1: string;
  finalParagraph2: string;
  finalParagraph3: string;
  finalLove1: string;
  finalLove2: string;
  finalLove3: string;
  finalSignature: string;
  finalFor: string;

  // Footer
  footerTitle: string;
  footerDescription: string;
  footerForever: string;
  footer: string;

  // Admin
  adminTitle: string;
  adminPhotos: string;
  adminVideos: string;
  adminLetter: string;
  adminCounter: string;
  adminUploadPhoto: string;
  adminUploadVideo: string;
  adminUploading: string;
  adminComingSoon: string;
  adminImageUploaded: string;
  adminImageError: string;
  adminVideoUploaded: string;
  adminVideoError: string;
  loadingMessage: string;
  notFoundMessage: string;
  backHome: string;
};

export const translations: Record<"es" | "en" | "vi", Translation> = {
  es: {
    navbarHome: "Inicio",
    navbarStory: "Nuestra Historia",
    navbarGallery: "Galería",
    navbarLetter: "Carta",
    navbarAlbum: "Álbum",
    navbarVideos: "Videos",
    navbarCountdown: "Cuenta Regresiva",
    navbarFinal: "Final",

    heroTitle: "Carlos ❤️ Miu",
    heroSubtitle: "Nuestra historia de amor",

    welcomeTitle: "Bienvenido ",
    welcomeText:
      "Este pequeño lugar fue creado para guardar\nnuestros recuerdos, fotografías, videos y\nmomentos más especiales.\n\nEspero que cada vez que entres aquí,\nrecuerdes cuánto significas para mí.",
    welcomeButton: "Entrar ❤️",

    storyTitle: "Nuestra Historia",
    chapter1Date: 'MAYO 2025',
    chapter1Title: '🎮 El día que comenzó todo',
    chapter1Text: 'Nos conocimos durante una batalla de TikTok. Lo que parecía un momento cualquiera terminó abriendo la puerta a una historia que ninguno de los dos esperaba.',
    chapter2Date: 'MAYO 2025',
    chapter2Title: '💬 Nuestro primer mensaje',
    chapter2Text: 'Después de aquella batalla empezamos a hablar. Una pregunta sencilla sobre los Cheetos se convirtió en el comienzo de muchas conversaciones y recuerdos.',
    chapter3Date: '13 JULIO 2025',
    chapter3Title: '❤️ Elegimos estar juntos',
    chapter3Text: 'Ese día comenzó oficialmente nuestra relación. Desde entonces, cada llamada, cada fotografía y cada momento compartido fue dando forma a nuestra historia.',
    chapter4Date: 'NUESTRO PRESENTE',
    chapter4Title: '♾️ Una historia que continúa',
    chapter4Text: 'Todavía tenemos sueños, lugares por descubrir y muchas páginas por escribir. Lo más bonito es que nuestra historia sigue avanzando.',

    loveLetter: "Carta de Amor",
    letterOpen: "Abrir Carta",
    letterClose: "Cerrar Carta",
    letterGreeting: 'Mi querida Miu:',
    letterParagraph1: 'A veces pienso en lo inesperado que fue encontrarte. Una batalla de TikTok y una conversación sencilla terminaron convirtiéndose en una parte muy importante de mi vida.',
    letterParagraph2: 'Me gusta recordar cómo empezamos a conocernos, nuestras primeras conversaciones y todas esas pequeñas cosas que poco a poco fueron creando un vínculo especial entre nosotros.',
    letterParagraph3: 'La distancia no siempre ha sido fácil. Hay días en los que quisiera poder estar a tu lado, compartir un abrazo y vivir contigo esos momentos cotidianos que tanto significan.',
    letterParagraph4: 'También sé que una relación se construye con paciencia, sinceridad, respeto y escucha. No se trata de ser perfectos, sino de aprender, reconocer los errores y cuidar lo que sentimos.',
    letterParagraph5: 'Quiero que nunca olvidemos las risas, las llamadas, las fotografías y los recuerdos que nos han traído hasta aquí. Cada uno forma parte de nuestra historia.',
    letterParagraph6: 'Deseo que podamos seguir creciendo, apoyando nuestros sueños y creando momentos felices, sin dejar de ser nosotros mismos.',
    letterParagraph7: 'Gracias por los momentos bonitos que hemos compartido y por formar parte de este capítulo de mi vida. Este pequeño rincón guarda recuerdos, pero lo más importante siempre será lo que construyamos día a día.',
    letterParagraph8: 'Ojalá, cuando volvamos a leer estas palabras, podamos sonreír al recordar todo lo que hemos vivido y todo lo bueno que todavía podemos crear.',
    letterLove: 'Te quiero, Miu ❤️',
    letterSignature: 'Con todo mi cariño,',
    letterName: 'Carlos',

    gallery: "Galería",
    album: "Álbum",

    memory1Date: "MAYO 2025",
    memory1Title: "🎮 Nuestro primer encuentro",
    memory1Text:
      "Todo comenzó durante una batalla de TikTok. Lo que parecía una simple transmisión terminó siendo el inicio de la historia más bonita de nuestras vidas. Ninguno imaginaba que aquel momento cambiaría nuestro destino.",
    memory2Date: "MAYO 2025",
    memory2Title: "💬 Nuestro primer mensaje",
    memory2Text:
      "Después de aquella batalla empezamos a hablar. Aún recuerdo cuando te pregunté: «¿Te gustan los Cheetos?». Esa conversación tan sencilla terminó siendo el primer paso de algo maravilloso.",
    memory3Date: "13 JULIO 2025",
    memory3Title: "💖 El comienzo de nosotros",
    memory3Text:
      "Ese día decidimos caminar juntos. Desde entonces cada llamada, cada fotografía, cada risa y cada momento compartido hicieron que nuestro amor creciera cada día un poco más.",
    memory4Date: "AGOSTO 2025",
    memory4Title: "🌙 Noches interminables",
    memory4Text:
      "Pasábamos horas hablando hasta quedarnos dormidos. No importaba la distancia ni la diferencia de horario; siempre encontrábamos tiempo para estar juntos.",
    memory5Date: "SEPTIEMBRE 2025",
    memory5Title: "❤️ Aprendiendo a amar",
    memory5Text:
      "Aprendimos que amar también significa tener paciencia, confiar y apoyarnos incluso cuando las cosas no son fáciles. Cada dificultad nos hizo más fuertes.",
    memory6Date: "HOY",
    memory6Title: "♾️ Nuestra promesa",
    memory6Text:
      "Todavía nos queda mucho camino por recorrer. Sueño con viajar contigo, construir un hogar, cumplir nuestras metas y seguir escribiendo nuevos capítulos de esta hermosa historia.",

    videos: "Videos",
    video1Title: "Nuestro primer video",
    video1Description:
      "Aquí aparecerá el primer video de nuestros recuerdos cuando lo subamos.",
    video2Title: "Viajes juntos",
    video2Description:
      "En esta sección guardaremos los videos de todos los lugares que conozcamos.",
    video3Title: "Momentos especiales",
    video3Description:
      "Cada sonrisa, cada abrazo y cada aventura tendrá un lugar aquí para que podamos recordarlos siempre.",
    videosComingSoon:
      "Muy pronto este espacio estará lleno de nuestros mejores recuerdos en video.",

    countdown: "Cuenta Regresiva",
    countdownTitle: "❤️ Tiempo que llevamos juntos ❤️",
    countdownDays: "Días",
    countdownHours: "Horas",
    countdownMinutes: "Minutos",
    countdownSeconds: "Segundos",

    music: "Reproducir música",

    finalTitle: "Para Siempre",
    finalParagraph1:
      "Gracias por aparecer en mi vida cuando menos lo esperaba. Desde el primer momento en que comenzamos a hablar, algo dentro de mí cambió para siempre. Hoy puedo decir con toda seguridad que eres una de las personas más importantes que han llegado a mi vida.",
    finalParagraph2:
      "No importa cuántos kilómetros nos separen, cuántos desafíos tengamos que superar o cuánto tiempo pase. Siempre elegiré caminar a tu lado, apoyarte, cuidarte y hacer todo lo posible para verte feliz. Mi sueño es que algún día podamos mirar hacia atrás y recordar todo este camino con una gran sonrisa.",
    finalParagraph3:
      "Este pequeño rincón fue creado para guardar nuestra historia, pero nuestro verdadero libro todavía tiene muchísimas páginas en blanco. Prometo seguir llenándolas contigo, creando nuevos recuerdos, viajando juntos, riendo, aprendiendo y construyendo un futuro lleno de amor. Te amo hoy, mañana y todos los días de mi vida.",
    finalLove1: "Con todo mi amor ❤️",
    finalLove2: "Siempre juntos",
    finalLove3: "Para toda la vida",
    finalSignature: "Con amor",
    finalFor: "Para Miu ❤️",

    footerTitle: "Carlos ❤️ Miu",
    footerDescription:
      "Nuestra historia continuará escribiéndose cada día.",
    footerForever: "Para siempre.",
    footer: "Hecho con ❤️ por Carlos",

    adminTitle: "Panel de Administración ❤️",
    adminPhotos: "Fotos",
    adminVideos: "Videos",
    adminLetter: "Carta",
    adminCounter: "Contador",
    adminUploadPhoto: "Subir Foto",
    adminUploadVideo: "Subir Video",
    adminUploading: "Subiendo...",
    adminComingSoon: "Próximamente...",
    adminImageUploaded: "✅ Imagen subida correctamente",
    adminImageError: "❌ Error al subir la imagen",
    adminVideoUploaded: "✅ Video subido correctamente",
    adminVideoError: "❌ Error al subir el video",
    loadingMessage: "Toda historia de amor merece su propio lugar...",
    notFoundMessage: "Esta página no existe.",
    backHome: "Volver al inicio",
  },

  en: {
    navbarHome: "Home",
    navbarStory: "Our Story",
    navbarGallery: "Gallery",
    navbarLetter: "Letter",
    navbarAlbum: "Album",
    navbarVideos: "Videos",
    navbarCountdown: "Countdown",
    navbarFinal: "Final",

    heroTitle: "Carlos ❤️ Miu",
    heroSubtitle: "Our Love Story",

    welcomeTitle: "Welcome ",
    welcomeText:
      "This little place was created to keep our memories, photos, videos and the most beautiful moments we have shared together.\n\nI hope that every time you visit, you remember how much you mean to me and how deeply I love you.",
    welcomeButton: "Enter ❤️",

    storyTitle: "Our Story",
    chapter1Date: 'MAY 2025',
    chapter1Title: '🎮 The day it all began',
    chapter1Text: 'We met during a TikTok battle. What seemed like an ordinary moment opened the door to a story neither of us expected.',
    chapter2Date: 'MAY 2025',
    chapter2Title: '💬 Our first message',
    chapter2Text: 'After that battle, we started talking. A simple question about Cheetos became the beginning of many conversations and memories.',
    chapter3Date: 'JULY 13, 2025',
    chapter3Title: '❤️ We chose each other',
    chapter3Text: 'That was the day our relationship officially began. Every call, photo and moment shared has helped shape our story.',
    chapter4Date: 'OUR PRESENT',
    chapter4Title: '♾️ A story still unfolding',
    chapter4Text: 'We still have dreams to pursue, places to discover and many pages left to write. The beautiful part is that our story continues.',

    loveLetter: "Love Letter",
    letterOpen: "Open Letter",
    letterClose: "Close Letter",
    letterGreeting: 'My dear Miu,',
    letterParagraph1: 'Sometimes I think about how unexpectedly we found each other. A TikTok battle and a simple conversation became an important part of my life.',
    letterParagraph2: 'I love remembering how we first got to know each other, our early conversations and all the little things that slowly created a special bond between us.',
    letterParagraph3: 'Distance has not always been easy. Some days I wish I could be beside you, share a hug and enjoy the everyday moments that mean so much.',
    letterParagraph4: 'I also know that a relationship is built with patience, honesty, respect and listening. It is not about being perfect, but about learning, admitting mistakes and caring for what we share.',
    letterParagraph5: 'I never want us to forget the laughter, calls, photos and memories that brought us here. Each one is part of our story.',
    letterParagraph6: 'I hope we can keep growing, supporting each other’s dreams and creating happy moments while always being ourselves.',
    letterParagraph7: 'Thank you for the beautiful moments we have shared and for being part of this chapter of my life. This little place keeps memories, but what matters most is what we build day by day.',
    letterParagraph8: 'I hope that when we read these words again, we can smile as we remember everything we have lived through and all the good things still ahead.',
    letterLove: 'I love you, Miu ❤️',
    letterSignature: 'With all my affection,',
    letterName: 'Carlos',

    gallery: "Gallery",
    album: "Album",

    memory1Date: "MAY 2025",
    memory1Title: "🎮 Our First Meeting",
    memory1Text:
      "Everything started during a TikTok battle. What seemed like an ordinary live stream became the beginning of the most beautiful story of our lives. Neither of us imagined that such a simple moment would completely change our destiny.",
    memory2Date: "MAY 2025",
    memory2Title: "💬 Our First Message",
    memory2Text:
      "After that battle we started talking. I still remember asking you, 'Do you like Cheetos?'. It sounded like such a simple question, yet it became the first step toward countless conversations. Little by little I discovered the wonderful person you are, and before I knew it, every message from you had become the happiest part of my day.",
    memory3Date: "JULY 13, 2025",
    memory3Title: "💖 The Beginning of Us",
    memory3Text:
      "That day we decided to walk through life together and begin this beautiful love story. From that moment on, I knew I wanted to share my time, my dreams and my future with you. Every phone call, every photo, every laugh and every little moment made our love grow stronger. Even when distance tried to test us, we never stopped believing in our future together.",
    memory4Date: "AUGUST 2025",
    memory4Title: "🌙 Endless Nights",
    memory4Text:
      "We spent countless nights talking until we fell asleep. Sometimes we laughed about the smallest things, other times we shared our dreams, fears and plans for the future. No matter how many kilometers separated us or how different our schedules were, we always found time for each other. Those conversations became some of the happiest memories I will always keep in my heart.",
    memory5Date: "SEPTEMBER 2025",
    memory5Title: "❤️ Learning to Love",
    memory5Text:
      "Our journey has not always been easy. We faced challenges, misunderstandings and difficult moments, but each one taught us something valuable. We learned that true love is built with patience, trust, forgiveness and the desire to keep choosing each other every single day. Every obstacle made our relationship stronger and our hearts even closer.",
    memory6Date: "TODAY",
    memory6Title: "♾️ Our Promise",
    memory6Text:
      "Our story is only beginning. I dream of traveling the world with you, creating unforgettable memories, building a home filled with happiness and spending the rest of my life by your side. I hope that many years from now we can open this album again, smile together and remember that everything started with one simple conversation. I love you today, tomorrow and forever.",

    videos: "Videos",
    video1Title: "Our First Video",
    video1Description:
      "Our first special memory on video will appear here.",
    video2Title: "Trips Together",
    video2Description:
      "This section will hold every adventure and every place we discover together.",
    video3Title: "Special Moments",
    video3Description:
      "Every smile, every hug and every unforgettable moment will always have a place here.",
    videosComingSoon:
      "Soon this space will be filled with even more beautiful memories.",

    countdown: "Countdown",
    countdownTitle: "❤️ Time We've Been Together ❤️",
    countdownDays: "Days",
    countdownHours: "Hours",
    countdownMinutes: "Minutes",
    countdownSeconds: "Seconds",

    music: "Play Music",

    finalTitle: "Forever",
    finalParagraph1:
      "Thank you for coming into my life when I least expected it. From the very first moment we started talking, something inside me changed forever. Today I can honestly say that you are one of the most important people I have ever met, and every day I feel grateful for having you by my side.",
    finalParagraph2:
      "No matter how many kilometers separate us, how many challenges we must overcome or how much time passes, I will always choose you. I want to support you, protect you, make you smile and build a future where we can achieve all of our dreams together.",
    finalParagraph3:
      "This little place was created to preserve our memories, but our real story is still being written. I hope we continue filling every page with adventures, laughter, hugs, travels and unforgettable moments. I will love you today, tomorrow and for the rest of my life.",
    finalLove1: "With all my love ❤️",
    finalLove2: "Always together",
    finalLove3: "Forever",
    finalSignature: "With love",
    finalFor: "For Miu ❤️",

    footerTitle: "Carlos ❤️ Miu",
    footerDescription:
      "Our story will continue to be written every single day.",
    footerForever: "Forever.",
    footer: "Made with ❤️ by Carlos",

    adminTitle: "Administration Panel ❤️",
    adminPhotos: "Photos",
    adminVideos: "Videos",
    adminLetter: "Letter",
    adminCounter: "Countdown",
    adminUploadPhoto: "Upload Photo",
    adminUploadVideo: "Upload Video",
    adminUploading: "Uploading...",
    adminComingSoon: "Coming soon...",
    adminImageUploaded: "✅ Image uploaded successfully",
    adminImageError: "❌ Failed to upload image",
    adminVideoUploaded: "✅ Video uploaded successfully",
    adminVideoError: "❌ Failed to upload video",
    loadingMessage: "Every love story deserves its own place...",
    notFoundMessage: "This page does not exist.",
    backHome: "Back to Home",
  },

  vi: {
    navbarHome: "Trang chủ",
    navbarStory: "Câu chuyện của chúng ta",
    navbarGallery: "Thư viện ảnh",
    navbarLetter: "Lá thư",
    navbarAlbum: "Kỷ niệm",
    navbarVideos: "Video",
    navbarCountdown: "Thời gian",
    navbarFinal: "Kết thúc",

    heroTitle: "Carlos ❤️ Miu",
    heroSubtitle: "Câu chuyện tình yêu của chúng ta",

    welcomeTitle: "Chào mừng ",
    welcomeText:
      "Nơi nhỏ bé này được tạo ra để lưu giữ những kỷ niệm, hình ảnh, video và những khoảnh khắc đẹp nhất của chúng ta.\n\nAnh hy vọng mỗi lần em ghé thăm nơi này, em sẽ nhớ rằng em quan trọng với anh đến nhường nào và anh yêu em nhiều biết bao.",
    welcomeButton: "Vào ❤️",

    storyTitle: "Câu chuyện của chúng ta",
    chapter1Date: 'THÁNG 5/2025',
    chapter1Title: '🎮 Ngày mọi chuyện bắt đầu',
    chapter1Text: 'Chúng ta gặp nhau trong một trận PK trên TikTok. Khoảnh khắc tưởng chừng bình thường ấy lại mở ra một câu chuyện mà cả hai đều không ngờ tới.',
    chapter2Date: 'THÁNG 5/2025',
    chapter2Title: '💬 Tin nhắn đầu tiên',
    chapter2Text: 'Sau trận PK đó, chúng ta bắt đầu trò chuyện. Một câu hỏi đơn giản về Cheetos đã trở thành khởi đầu của rất nhiều cuộc trò chuyện và kỷ niệm.',
    chapter3Date: '13/07/2025',
    chapter3Title: '❤️ Chúng ta chọn ở bên nhau',
    chapter3Text: 'Đó là ngày tình yêu của chúng ta chính thức bắt đầu. Mỗi cuộc gọi, mỗi bức ảnh và từng khoảnh khắc bên nhau đã góp phần viết nên câu chuyện này.',
    chapter4Date: 'HIỆN TẠI',
    chapter4Title: '♾️ Câu chuyện vẫn tiếp tục',
    chapter4Text: 'Chúng ta vẫn còn những ước mơ, những nơi muốn khám phá và nhiều trang giấy đang chờ được viết tiếp. Điều đẹp nhất là câu chuyện của chúng ta vẫn đang tiếp diễn.',

    loveLetter: "Lá thư tình",
    letterOpen: "Mở thư",
    letterClose: "Đóng thư",
    letterGreeting: 'Miu yêu quý của anh,',
    letterParagraph1: 'Đôi khi anh nghĩ về việc chúng ta đã gặp nhau bất ngờ như thế nào. Một trận PK trên TikTok và một cuộc trò chuyện giản dị đã trở thành một phần rất quan trọng trong cuộc sống của anh.',
    letterParagraph2: 'Anh thích nhớ lại những ngày đầu chúng ta làm quen, những cuộc trò chuyện đầu tiên và những điều nhỏ bé dần tạo nên sự gắn kết đặc biệt giữa hai đứa.',
    letterParagraph3: 'Khoảng cách không phải lúc nào cũng dễ dàng. Có những ngày anh chỉ muốn được ở bên em, ôm em và cùng em tận hưởng những khoảnh khắc bình dị hằng ngày.',
    letterParagraph4: 'Anh cũng hiểu rằng một mối quan hệ được xây dựng bằng sự kiên nhẫn, chân thành, tôn trọng và lắng nghe. Không cần phải hoàn hảo, mà cần biết học hỏi, nhận lỗi và trân trọng tình cảm của nhau.',
    letterParagraph5: 'Anh mong chúng ta sẽ luôn nhớ những tiếng cười, cuộc gọi, bức ảnh và kỷ niệm đã đưa hai đứa đến ngày hôm nay. Tất cả đều là một phần câu chuyện của chúng ta.',
    letterParagraph6: 'Anh hy vọng chúng ta sẽ tiếp tục trưởng thành, ủng hộ ước mơ của nhau và tạo thêm nhiều khoảnh khắc hạnh phúc, đồng thời vẫn luôn là chính mình.',
    letterParagraph7: 'Cảm ơn em vì những khoảnh khắc đẹp chúng ta đã chia sẻ và vì đã trở thành một phần trong chương này của cuộc đời anh. Nơi nhỏ bé này lưu giữ kỷ niệm, nhưng điều quan trọng nhất vẫn là những gì chúng ta cùng xây dựng mỗi ngày.',
    letterParagraph8: 'Anh hy vọng một ngày nào đó khi đọc lại những dòng này, chúng ta sẽ mỉm cười khi nhớ về những điều đã trải qua và những điều tốt đẹp vẫn còn ở phía trước.',
    letterLove: 'Anh yêu em, Miu ❤️',
    letterSignature: 'Với tất cả tình yêu,',
    letterName: 'Carlos',

    gallery: "Thư viện ảnh",
    album: "Kỷ niệm",

    memory1Date: "THÁNG 5/2025",
    memory1Title: "🎮 Lần đầu chúng ta gặp nhau",
    memory1Text:
      "Mọi chuyện bắt đầu từ một trận PK trên TikTok. Điều tưởng chừng chỉ là một buổi livestream bình thường lại trở thành khởi đầu cho câu chuyện đẹp nhất của cuộc đời chúng ta. Không ai trong hai chúng ta có thể ngờ rằng khoảnh khắc ấy sẽ thay đổi mọi thứ.",
    memory2Date: "THÁNG 5/2025",
    memory2Title: "💬 Tin nhắn đầu tiên",
    memory2Text:
      "Sau trận PK đó, chúng ta bắt đầu trò chuyện. Anh vẫn nhớ rất rõ khi anh hỏi em: 'Em có thích Cheetos không?'. Một câu hỏi rất đơn giản nhưng lại mở đầu cho biết bao cuộc trò chuyện kéo dài hàng giờ. Dần dần anh nhận ra em là một người thật đặc biệt, và mỗi tin nhắn của em đều khiến ngày của anh trở nên hạnh phúc hơn.",
    memory3Date: "13/07/2025",
    memory3Title: "💖 Khởi đầu của chúng ta",
    memory3Text:
      "Ngày hôm đó chúng ta quyết định cùng nhau bước tiếp và bắt đầu câu chuyện tình yêu này. Kể từ giây phút ấy, anh biết rằng anh muốn chia sẻ thời gian, ước mơ và cả tương lai của mình với em. Mỗi cuộc gọi, mỗi bức ảnh, mỗi nụ cười và từng khoảnh khắc bên nhau đều khiến tình yêu của chúng ta lớn dần theo từng ngày. Dù khoảng cách nhiều lần thử thách chúng ta, anh chưa bao giờ ngừng tin vào tương lai của hai đứa.",
    memory4Date: "THÁNG 8/2025",
    memory4Title: "🌙 Những đêm không ngủ",
    memory4Text:
      "Chúng ta đã có rất nhiều đêm thức khuya để trò chuyện cho đến khi cả hai ngủ quên. Có lúc cùng nhau cười vì những điều rất nhỏ, có lúc chia sẻ những nỗi sợ, những ước mơ và kế hoạch cho tương lai. Dù cách xa nhau hàng nghìn cây số hay khác múi giờ, chúng ta vẫn luôn dành thời gian cho nhau. Những cuộc trò chuyện ấy sẽ mãi là một trong những ký ức đẹp nhất trong trái tim anh.",
    memory5Date: "THÁNG 9/2025",
    memory5Title: "❤️ Học cách yêu nhau",
    memory5Text:
      "Hành trình của chúng ta không phải lúc nào cũng dễ dàng. Đã có những lúc hiểu lầm, những khó khăn và thử thách khiến cả hai phải trưởng thành hơn. Nhưng chính những điều đó đã dạy chúng ta biết kiên nhẫn, biết lắng nghe, biết tha thứ và biết trân trọng nhau nhiều hơn. Anh tin rằng tình yêu thật sự không phải là không có khó khăn, mà là luôn chọn ở lại bên nhau.",
    memory6Date: "HÔM NAY",
    memory6Title: "♾️ Lời hứa của chúng ta",
    memory6Text:
      "Câu chuyện của chúng ta chỉ mới bắt đầu. Anh mơ một ngày được cùng em đi du lịch khắp nơi, xây dựng một mái ấm hạnh phúc và cùng nhau thực hiện tất cả những ước mơ còn dang dở. Anh hy vọng nhiều năm sau, khi mở lại cuốn album này, chúng ta sẽ mỉm cười vì đã cùng nhau viết nên một câu chuyện tình yêu thật đẹp. Anh sẽ luôn yêu em hôm nay, ngày mai và mãi mãi.",

    videos: "Video",
    video1Title: "Video đầu tiên của chúng ta",
    video1Description:
      "Video kỷ niệm đầu tiên của chúng ta sẽ được lưu tại đây.",
    video2Title: "Những chuyến đi cùng nhau",
    video2Description:
      "Nơi lưu giữ tất cả những chuyến đi và những cuộc phiêu lưu của hai chúng ta.",
    video3Title: "Những khoảnh khắc đặc biệt",
    video3Description:
      "Mỗi nụ cười, mỗi cái ôm và từng khoảnh khắc đáng nhớ sẽ luôn được lưu giữ tại đây.",
    videosComingSoon:
      "Sắp tới nơi này sẽ có thêm thật nhiều kỷ niệm đẹp của chúng ta.",

    countdown: "Thời gian",
    countdownTitle: "❤️ Thời gian chúng ta bên nhau ❤️",
    countdownDays: "Ngày",
    countdownHours: "Giờ",
    countdownMinutes: "Phút",
    countdownSeconds: "Giây",

    music: "Phát nhạc",

    finalTitle: "Mãi mãi",
    finalParagraph1:
      "Cảm ơn em đã xuất hiện trong cuộc đời anh vào đúng thời điểm anh không ngờ nhất. Kể từ lần đầu tiên chúng ta trò chuyện, trái tim anh đã thay đổi mãi mãi. Hôm nay anh có thể tự tin nói rằng em là một trong những người quan trọng nhất trong cuộc đời anh, và mỗi ngày anh đều biết ơn vì có em bên cạnh.",
    finalParagraph2:
      "Dù chúng ta có cách xa nhau bao nhiêu cây số, dù phải vượt qua bao nhiêu khó khăn hay thử thách, anh vẫn sẽ luôn chọn em. Anh muốn cùng em mỉm cười, cùng em trưởng thành, cùng em thực hiện những ước mơ và xây dựng một tương lai thật hạnh phúc.",
    finalParagraph3:
      "Nơi nhỏ bé này được tạo ra để lưu giữ những kỷ niệm của chúng ta, nhưng câu chuyện thật sự vẫn đang tiếp tục được viết. Anh hy vọng chúng ta sẽ cùng nhau lấp đầy từng trang bằng những chuyến đi, những cái ôm, những tiếng cười và thật nhiều khoảnh khắc đẹp. Anh yêu em hôm nay, ngày mai và mãi mãi.",
    finalLove1: "Yêu em bằng cả trái tim ❤️",
    finalLove2: "Mãi mãi bên nhau",
    finalLove3: "Mãi mãi",
    finalSignature: "Yêu em",
    finalFor: "Dành tặng Miu ❤️",

    footerTitle: "Carlos ❤️ Miu",
    footerDescription:
      "Câu chuyện của chúng ta sẽ tiếp tục được viết mỗi ngày.",
    footerForever: "Mãi mãi.",
    footer: "Được tạo bằng ❤️ bởi Carlos",

    adminTitle: "Bảng quản trị ❤️",
    adminPhotos: "Ảnh",
    adminVideos: "Video",
    adminLetter: "Lá thư",
    adminCounter: "Đếm ngược",
    adminUploadPhoto: "Tải ảnh lên",
    adminUploadVideo: "Tải video lên",
    adminUploading: "Đang tải...",
    adminComingSoon: "Sắp ra mắt...",
    adminImageUploaded: "✅ Tải ảnh lên thành công",
    adminImageError: "❌ Lỗi khi tải ảnh lên",
    adminVideoUploaded: "✅ Tải video lên thành công",
    adminVideoError: "❌ Lỗi khi tải video lên",
    loadingMessage: "Mỗi câu chuyện tình yêu đều xứng đáng có một nơi riêng...",
    notFoundMessage: "Trang này không tồn tại.",
    backHome: "Quay về trang chủ",
  },
};
