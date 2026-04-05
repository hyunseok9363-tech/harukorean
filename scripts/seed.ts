import { initializeApp } from "firebase/app";
import {
  getFirestore,
  doc,
  setDoc,
  collection,
} from "firebase/firestore";

const app = initializeApp({
  apiKey: "AIzaSyDxTt6Zbuq0EqjTmPDhFJ6_ITybtQmPfsY",
  authDomain: "haru-korean.firebaseapp.com",
  projectId: "haru-korean",
});

const db = getFirestore(app);

// ===== 문장 데이터 (60개: 3 카테고리 x 2 레벨 x 10개) =====

const sentences = [
  // ===== DAILY - BEGINNER =====
  {
    korean: "안녕하세요",
    romanization: "annyeonghaseyo",
    translations: { en: "Hello", ms: "Hello / Hai", "zh-CN": "你好" },
    contexts: {
      en: "A polite greeting used in most situations when meeting someone.",
      ms: "Ucapan sopan yang digunakan dalam kebanyakan situasi apabila bertemu seseorang.",
      "zh-CN": "在大多数场合遇见人时使用的礼貌问候语。",
    },
    grammarTips: {
      en: "This is the formal/polite form. The casual form is 안녕 (annyeong).",
      ms: "Ini bentuk formal/sopan. Bentuk santai ialah 안녕 (annyeong).",
      "zh-CN": "这是正式/礼貌形式。随意形式是 안녕 (annyeong)。",
    },
    category: "daily",
    level: "beginner",
    difficultyOrder: 1,
  },
  {
    korean: "감사합니다",
    romanization: "gamsahamnida",
    translations: { en: "Thank you", ms: "Terima kasih", "zh-CN": "谢谢" },
    contexts: {
      en: "The most common way to say thank you politely in any situation.",
      ms: "Cara paling biasa untuk mengucapkan terima kasih dengan sopan.",
      "zh-CN": "在任何场合最常见的礼貌表达感谢的方式。",
    },
    grammarTips: {
      en: "A more casual version is 고마워요 (gomawoyo).",
      ms: "Versi lebih santai ialah 고마워요 (gomawoyo).",
      "zh-CN": "更随意的说法是 고마워요 (gomawoyo)。",
    },
    category: "daily",
    level: "beginner",
    difficultyOrder: 2,
  },
  {
    korean: "죄송합니다",
    romanization: "joesonghamnida",
    translations: { en: "I'm sorry", ms: "Maaf", "zh-CN": "对不起" },
    contexts: {
      en: "Used to apologize formally. Shows respect and sincerity.",
      ms: "Digunakan untuk meminta maaf secara formal.",
      "zh-CN": "用于正式道歉。表示尊重和诚意。",
    },
    grammarTips: {
      en: "Casual form: 미안해요 (mianhaeyo). Very casual: 미안 (mian).",
      ms: "Bentuk santai: 미안해요 (mianhaeyo). Sangat santai: 미안 (mian).",
      "zh-CN": "随意形式：미안해요 (mianhaeyo)。非常随意：미안 (mian)。",
    },
    category: "daily",
    level: "beginner",
    difficultyOrder: 3,
  },
  {
    korean: "네, 알겠습니다",
    romanization: "ne, algetsseumnida",
    translations: { en: "Yes, I understand", ms: "Ya, saya faham", "zh-CN": "好的，我明白了" },
    contexts: {
      en: "Used to acknowledge that you understand what someone said.",
      ms: "Digunakan untuk mengakui bahawa anda faham apa yang dikatakan.",
      "zh-CN": "用于表示你理解了别人说的话。",
    },
    grammarTips: {
      en: "네 (ne) means 'yes'. 알겠습니다 comes from 알다 (to know) + future tense.",
      ms: "네 (ne) bermaksud 'ya'. 알겠습니다 datang dari 알다 (tahu) + masa depan.",
      "zh-CN": "네 (ne) 意思是'是的'。알겠습니다 来自 알다 (知道) + 将来时。",
    },
    category: "daily",
    level: "beginner",
    difficultyOrder: 4,
  },
  {
    korean: "이것은 얼마예요?",
    romanization: "igeoseun eolmayeyo?",
    translations: { en: "How much is this?", ms: "Berapa harga ini?", "zh-CN": "这个多少钱？" },
    contexts: {
      en: "Essential phrase for shopping. Point at the item and ask.",
      ms: "Frasa penting untuk membeli-belah. Tunjuk barang dan tanya.",
      "zh-CN": "购物必备句型。指着物品询问。",
    },
    grammarTips: {
      en: "이것 (igeot) = this thing. 은 (eun) = topic marker. 얼마 (eolma) = how much.",
      ms: "이것 (igeot) = benda ini. 은 (eun) = penanda topik. 얼마 (eolma) = berapa.",
      "zh-CN": "이것 (igeot) = 这个。은 (eun) = 主题标记。얼마 (eolma) = 多少。",
    },
    category: "daily",
    level: "beginner",
    difficultyOrder: 5,
  },
  {
    korean: "물 주세요",
    romanization: "mul juseyo",
    translations: { en: "Water, please", ms: "Tolong bagi air", "zh-CN": "请给我水" },
    contexts: {
      en: "Use at restaurants or cafes to ask for water politely.",
      ms: "Gunakan di restoran atau kafe untuk meminta air dengan sopan.",
      "zh-CN": "在餐厅或咖啡厅礼貌地要水时使用。",
    },
    grammarTips: {
      en: "주세요 (juseyo) means 'please give me'. You can replace 물 with any item.",
      ms: "주세요 (juseyo) bermaksud 'tolong beri saya'. Boleh ganti 물 dengan apa-apa.",
      "zh-CN": "주세요 (juseyo) 意思是'请给我'。可以把 물 替换成任何物品。",
    },
    category: "daily",
    level: "beginner",
    difficultyOrder: 6,
  },
  {
    korean: "화장실이 어디예요?",
    romanization: "hwajangsiri eodiyeyo?",
    translations: { en: "Where is the bathroom?", ms: "Di mana tandas?", "zh-CN": "洗手间在哪里？" },
    contexts: {
      en: "One of the most useful phrases to know in any language!",
      ms: "Salah satu frasa paling berguna dalam mana-mana bahasa!",
      "zh-CN": "任何语言中最有用的短语之一！",
    },
    grammarTips: {
      en: "어디 (eodi) = where. 예요 (yeyo) is the polite ending for location questions.",
      ms: "어디 (eodi) = di mana. 예요 (yeyo) ialah akhiran sopan untuk soalan lokasi.",
      "zh-CN": "어디 (eodi) = 哪里。예요 (yeyo) 是位置问题的礼貌结尾。",
    },
    category: "daily",
    level: "beginner",
    difficultyOrder: 7,
  },
  {
    korean: "맛있어요",
    romanization: "masisseoyo",
    translations: { en: "It's delicious", ms: "Sedap", "zh-CN": "好吃" },
    contexts: {
      en: "Say this when you enjoy food. Koreans love hearing this compliment!",
      ms: "Katakan ini apabila anda menikmati makanan. Orang Korea suka mendengarnya!",
      "zh-CN": "当你享受美食时说这个。韩国人很喜欢听到这个赞美！",
    },
    grammarTips: {
      en: "맛 (mat) = taste, 있다 (itda) = to exist. So literally 'taste exists'.",
      ms: "맛 (mat) = rasa, 있다 (itda) = wujud. Jadi secara literal 'rasa wujud'.",
      "zh-CN": "맛 (mat) = 味道，있다 (itda) = 存在。所以字面意思是'味道存在'。",
    },
    category: "daily",
    level: "beginner",
    difficultyOrder: 8,
  },
  {
    korean: "저는 한국어를 배우고 있어요",
    romanization: "jeoneun hangugeoreul baeugo isseoyo",
    translations: {
      en: "I am learning Korean",
      ms: "Saya sedang belajar bahasa Korea",
      "zh-CN": "我正在学韩语",
    },
    contexts: {
      en: "A great conversation starter when meeting Korean people.",
      ms: "Pembuka perbualan yang baik apabila bertemu orang Korea.",
      "zh-CN": "遇到韩国人时很好的开场白。",
    },
    grammarTips: {
      en: "~고 있어요 is the present progressive form (am doing). 저는 = I (formal).",
      ms: "~고 있어요 ialah bentuk sedang berlaku. 저는 = saya (formal).",
      "zh-CN": "~고 있어요 是正在进行时。저는 = 我（正式）。",
    },
    category: "daily",
    level: "beginner",
    difficultyOrder: 9,
  },
  {
    korean: "안녕히 가세요",
    romanization: "annyeonghi gaseyo",
    translations: { en: "Goodbye (to someone leaving)", ms: "Selamat tinggal", "zh-CN": "再见（对离开的人说）" },
    contexts: {
      en: "Said to someone who is leaving, while you stay. If you're the one leaving, say 안녕히 계세요.",
      ms: "Dikatakan kepada seseorang yang pergi, sementara anda tinggal.",
      "zh-CN": "对要离开的人说，而你留下。如果你是离开的人，说 안녕히 계세요。",
    },
    grammarTips: {
      en: "가세요 comes from 가다 (to go). 계세요 comes from 있다 (to stay).",
      ms: "가세요 datang dari 가다 (pergi). 계세요 datang dari 있다 (tinggal).",
      "zh-CN": "가세요 来自 가다（去）。계세요 来自 있다（留下）。",
    },
    category: "daily",
    level: "beginner",
    difficultyOrder: 10,
  },

  // ===== DAILY - INTERMEDIATE =====
  {
    korean: "오늘 날씨가 정말 좋네요",
    romanization: "oneul nalssiga jeongmal joneyo",
    translations: { en: "The weather is really nice today", ms: "Cuaca hari ini sangat baik", "zh-CN": "今天天气真好" },
    contexts: {
      en: "A common way to start small talk in Korean.",
      ms: "Cara biasa untuk memulakan perbualan ringan dalam bahasa Korea.",
      "zh-CN": "用韩语开始闲聊的常见方式。",
    },
    grammarTips: {
      en: "~네요 is an exclamatory ending showing surprise or admiration.",
      ms: "~네요 ialah akhiran seru yang menunjukkan kejutan atau kekaguman.",
      "zh-CN": "~네요 是表示惊讶或赞叹的感叹结尾。",
    },
    category: "daily",
    level: "intermediate",
    difficultyOrder: 1,
  },
  {
    korean: "주말에 뭐 할 거예요?",
    romanization: "jumare mwo hal geoyeyo?",
    translations: { en: "What are you going to do on the weekend?", ms: "Apa yang anda akan buat hujung minggu?", "zh-CN": "周末打算做什么？" },
    contexts: { en: "Asking about weekend plans - great for making friends!", ms: "Bertanya tentang rancangan hujung minggu.", "zh-CN": "询问周末计划——交朋友的好话题！" },
    grammarTips: { en: "~할 거예요 is the future tense form (going to do).", ms: "~할 거예요 ialah bentuk masa depan.", "zh-CN": "~할 거예요 是将来时形式（打算做）。" },
    category: "daily",
    level: "intermediate",
    difficultyOrder: 2,
  },
  {
    korean: "저는 매운 음식을 잘 못 먹어요",
    romanization: "jeoneun maeun eumsigeul jal mot meogeoyo",
    translations: { en: "I can't eat spicy food well", ms: "Saya tidak boleh makan makanan pedas", "zh-CN": "我不太能吃辣" },
    contexts: { en: "Very useful in Korea where many dishes are spicy!", ms: "Sangat berguna di Korea di mana banyak hidangan pedas!", "zh-CN": "在韩国很有用，因为很多菜都是辣的！" },
    grammarTips: { en: "잘 못 = cannot do well. 매운 is the adjective form of 맵다 (spicy).", ms: "잘 못 = tidak boleh buat dengan baik. 매운 ialah bentuk sifat 맵다 (pedas).", "zh-CN": "잘 못 = 不太能。매운 是 맵다（辣）的形容词形式。" },
    category: "daily",
    level: "intermediate",
    difficultyOrder: 3,
  },
  {
    korean: "약속이 있어서 먼저 가볼게요",
    romanization: "yaksogi isseoseo meonjeo gabolgeyo",
    translations: { en: "I have plans, so I'll go first", ms: "Saya ada temu janji, jadi saya pergi dulu", "zh-CN": "我有约，先走了" },
    contexts: { en: "Polite way to excuse yourself from a gathering.", ms: "Cara sopan untuk minta diri dari perhimpunan.", "zh-CN": "礼貌地从聚会中告辞。" },
    grammarTips: { en: "~아서/어서 means 'because/so'. ~볼게요 softens 'I will go'.", ms: "~아서/어서 bermaksud 'kerana/jadi'. ~볼게요 melembut 'saya akan pergi'.", "zh-CN": "~아서/어서 表示'因为/所以'。~볼게요 让'我要走了'更委婉。" },
    category: "daily",
    level: "intermediate",
    difficultyOrder: 4,
  },
  {
    korean: "이 근처에 맛집 추천해 주세요",
    romanization: "i geuncheoe matjip chucheonhae juseyo",
    translations: { en: "Please recommend a good restaurant nearby", ms: "Tolong cadangkan restoran yang sedap berdekatan", "zh-CN": "请推荐附近的好餐厅" },
    contexts: { en: "Great for asking locals about food recommendations.", ms: "Bagus untuk bertanya penduduk tempatan tentang cadangan makanan.", "zh-CN": "非常适合向当地人询问美食推荐。" },
    grammarTips: { en: "맛집 = delicious restaurant (맛 + 집). 추천하다 = to recommend.", ms: "맛집 = restoran sedap (맛 + 집). 추천하다 = mencadangkan.", "zh-CN": "맛집 = 美食店（맛 + 집）。추천하다 = 推荐。" },
    category: "daily",
    level: "intermediate",
    difficultyOrder: 5,
  },
  {
    korean: "한국 드라마를 보면서 한국어를 배웠어요",
    romanization: "hanguk deuramareul bomyeonseo hangugeoreul baewosseoyo",
    translations: { en: "I learned Korean while watching Korean dramas", ms: "Saya belajar bahasa Korea sambil menonton drama Korea", "zh-CN": "我是看韩剧学的韩语" },
    contexts: { en: "Many people learn Korean this way - it's a great conversation topic!", ms: "Ramai orang belajar bahasa Korea cara ini!", "zh-CN": "很多人是这样学韩语的——很好的聊天话题！" },
    grammarTips: { en: "~면서 means 'while doing'. 배웠어요 is past tense of 배우다 (to learn).", ms: "~면서 bermaksud 'sambil'. 배웠어요 ialah bentuk lampau 배우다 (belajar).", "zh-CN": "~면서 表示'一边……一边'。배웠어요 是 배우다（学习）的过去时。" },
    category: "daily",
    level: "intermediate",
    difficultyOrder: 6,
  },
  {
    korean: "시간이 되면 같이 밥 먹어요",
    romanization: "sigani doemyeon gachi bap meogeoyo",
    translations: { en: "Let's eat together if you have time", ms: "Jom makan bersama kalau ada masa", "zh-CN": "有时间的话一起吃饭吧" },
    contexts: { en: "Casual invitation to eat together - a big part of Korean culture.", ms: "Jemputan santai untuk makan bersama - budaya Korea.", "zh-CN": "随意邀请一起吃饭——韩国文化的重要部分。" },
    grammarTips: { en: "~면 = if. 같이 = together. 밥 literally means rice but also means meal.", ms: "~면 = jika. 같이 = bersama. 밥 bermaksud nasi tetapi juga makanan.", "zh-CN": "~면 = 如果。같이 = 一起。밥 字面意思是米饭，但也指饭/餐。" },
    category: "daily",
    level: "intermediate",
    difficultyOrder: 7,
  },
  {
    korean: "요즘 일이 너무 바빠요",
    romanization: "yojeum iri neomu bappayo",
    translations: { en: "I'm very busy with work lately", ms: "Saya sangat sibuk dengan kerja kebelakangan ini", "zh-CN": "最近工作太忙了" },
    contexts: { en: "Common response when asked how you've been.", ms: "Jawapan biasa apabila ditanya khabar.", "zh-CN": "被问近况时的常见回答。" },
    grammarTips: { en: "요즘 = these days. 너무 = too much/very. 바쁘다 = to be busy.", ms: "요즘 = kebelakangan ini. 너무 = terlalu/sangat. 바쁘다 = sibuk.", "zh-CN": "요즘 = 最近。너무 = 太/非常。바쁘다 = 忙。" },
    category: "daily",
    level: "intermediate",
    difficultyOrder: 8,
  },
  {
    korean: "그 영화 재미있었어요?",
    romanization: "geu yeonghwa jaemiisseosseoyo?",
    translations: { en: "Was that movie fun/interesting?", ms: "Filem itu menarik tak?", "zh-CN": "那部电影有意思吗？" },
    contexts: { en: "Asking someone's opinion about a movie they watched.", ms: "Bertanya pendapat seseorang tentang filem yang ditonton.", "zh-CN": "询问别人看过的电影的意见。" },
    grammarTips: { en: "재미있다 = to be fun/interesting. ~었어요 is past tense.", ms: "재미있다 = menarik. ~었어요 ialah bentuk lampau.", "zh-CN": "재미있다 = 有意思。~었어요 是过去时。" },
    category: "daily",
    level: "intermediate",
    difficultyOrder: 9,
  },
  {
    korean: "내일 시간 괜찮으세요?",
    romanization: "naeil sigan gwaenchaneuseyo?",
    translations: { en: "Are you free tomorrow?", ms: "Adakah anda lapang esok?", "zh-CN": "明天有空吗？" },
    contexts: { en: "Polite way to check someone's availability.", ms: "Cara sopan untuk menyemak kelapangan seseorang.", "zh-CN": "礼貌地确认对方是否有空。" },
    grammarTips: { en: "괜찮다 = to be okay/fine. ~으세요 is the honorific polite ending.", ms: "괜찮다 = okay. ~으세요 ialah akhiran sopan hormat.", "zh-CN": "괜찮다 = 没问题/可以。~으세요 是尊敬的礼貌结尾。" },
    category: "daily",
    level: "intermediate",
    difficultyOrder: 10,
  },

  // ===== TRAVEL - BEGINNER =====
  {
    korean: "공항이 어디예요?",
    romanization: "gonghyangi eodiyeyo?",
    translations: { en: "Where is the airport?", ms: "Di mana lapangan terbang?", "zh-CN": "机场在哪里？" },
    contexts: { en: "Essential travel phrase when looking for the airport.", ms: "Frasa penting ketika mencari lapangan terbang.", "zh-CN": "找机场时的基本旅行用语。" },
    grammarTips: { en: "공항 (gonghyang) = airport. 이 (i) is the subject marker after consonant.", ms: "공항 = lapangan terbang. 이 (i) penanda subjek selepas konsonan.", "zh-CN": "공항 = 机场。이 (i) 是辅音后的主语标记。" },
    category: "travel",
    level: "beginner",
    difficultyOrder: 1,
  },
  {
    korean: "택시 불러 주세요",
    romanization: "taeksi bulleo juseyo",
    translations: { en: "Please call a taxi", ms: "Tolong panggil teksi", "zh-CN": "请帮我叫出租车" },
    contexts: { en: "Ask hotel staff or anyone to help you get a taxi.", ms: "Minta staf hotel atau sesiapa untuk bantu dapatkan teksi.", "zh-CN": "请酒店工作人员或任何人帮你叫出租车。" },
    grammarTips: { en: "불러 comes from 부르다 (to call). ~주세요 = please do for me.", ms: "불러 datang dari 부르다 (panggil). ~주세요 = tolong buatkan.", "zh-CN": "불러 来自 부르다（叫）。~주세요 = 请帮我做。" },
    category: "travel",
    level: "beginner",
    difficultyOrder: 2,
  },
  {
    korean: "여기에서 가까워요?",
    romanization: "yeogieseo gakkawoyo?",
    translations: { en: "Is it close from here?", ms: "Adakah dekat dari sini?", "zh-CN": "从这里近吗？" },
    contexts: { en: "Ask about distance when getting directions.", ms: "Tanya tentang jarak ketika mendapat arah.", "zh-CN": "问路时询问距离。" },
    grammarTips: { en: "여기 = here. 에서 = from. 가깝다 = to be close.", ms: "여기 = sini. 에서 = dari. 가깝다 = dekat.", "zh-CN": "여기 = 这里。에서 = 从。가깝다 = 近。" },
    category: "travel",
    level: "beginner",
    difficultyOrder: 3,
  },
  {
    korean: "호텔 예약했어요",
    romanization: "hotel yeyakhaesseoyo",
    translations: { en: "I have a hotel reservation", ms: "Saya ada tempahan hotel", "zh-CN": "我预订了酒店" },
    contexts: { en: "Tell hotel staff when checking in.", ms: "Beritahu staf hotel ketika daftar masuk.", "zh-CN": "入住时告诉酒店工作人员。" },
    grammarTips: { en: "예약 = reservation. 했어요 = past tense of 하다 (to do).", ms: "예약 = tempahan. 했어요 = bentuk lampau 하다 (buat).", "zh-CN": "예약 = 预订。했어요 = 하다（做）的过去时。" },
    category: "travel",
    level: "beginner",
    difficultyOrder: 4,
  },
  {
    korean: "사진 찍어 주세요",
    romanization: "sajin jjigeo juseyo",
    translations: { en: "Please take a photo for me", ms: "Tolong ambil gambar untuk saya", "zh-CN": "请帮我拍照" },
    contexts: { en: "Ask someone to take a photo of you at tourist spots.", ms: "Minta seseorang ambil gambar anda di tempat pelancongan.", "zh-CN": "在旅游景点请别人帮你拍照。" },
    grammarTips: { en: "사진 = photo. 찍다 = to take (a photo). ~어 주세요 = please do for me.", ms: "사진 = gambar. 찍다 = ambil (gambar). ~어 주세요 = tolong buatkan.", "zh-CN": "사진 = 照片。찍다 = 拍。~어 주세요 = 请帮我做。" },
    category: "travel",
    level: "beginner",
    difficultyOrder: 5,
  },
  {
    korean: "지도 있어요?",
    romanization: "jido isseoyo?",
    translations: { en: "Do you have a map?", ms: "Ada peta?", "zh-CN": "有地图吗？" },
    contexts: { en: "Ask at tourist information centers or hotels.", ms: "Tanya di pusat maklumat pelancong atau hotel.", "zh-CN": "在旅游信息中心或酒店询问。" },
    grammarTips: { en: "지도 = map. 있어요 = exists/have (polite).", ms: "지도 = peta. 있어요 = ada (sopan).", "zh-CN": "지도 = 地图。있어요 = 有（礼貌）。" },
    category: "travel",
    level: "beginner",
    difficultyOrder: 6,
  },
  {
    korean: "몇 시에 출발해요?",
    romanization: "myeot sie chulbalhaeyo?",
    translations: { en: "What time does it depart?", ms: "Pukul berapa bertolak?", "zh-CN": "几点出发？" },
    contexts: { en: "Ask about departure times for buses, trains, or tours.", ms: "Tanya tentang waktu bertolak bas, kereta api, atau lawatan.", "zh-CN": "询问巴士、火车或旅游团的出发时间。" },
    grammarTips: { en: "몇 시 = what time. 출발하다 = to depart.", ms: "몇 시 = pukul berapa. 출발하다 = bertolak.", "zh-CN": "몇 시 = 几点。출발하다 = 出发。" },
    category: "travel",
    level: "beginner",
    difficultyOrder: 7,
  },
  {
    korean: "메뉴판 주세요",
    romanization: "menyupan juseyo",
    translations: { en: "Menu, please", ms: "Tolong bagi menu", "zh-CN": "请给我菜单" },
    contexts: { en: "First thing to say when sitting down at a restaurant.", ms: "Perkara pertama untuk dikatakan ketika duduk di restoran.", "zh-CN": "在餐厅坐下后首先说的话。" },
    grammarTips: { en: "메뉴판 = menu (board/paper). 주세요 = please give.", ms: "메뉴판 = menu (papan/kertas). 주세요 = tolong beri.", "zh-CN": "메뉴판 = 菜单。주세요 = 请给。" },
    category: "travel",
    level: "beginner",
    difficultyOrder: 8,
  },
  {
    korean: "와이파이 비밀번호가 뭐예요?",
    romanization: "waipai bimilbeonhoga mwoyeyo?",
    translations: { en: "What is the WiFi password?", ms: "Apa kata laluan WiFi?", "zh-CN": "WiFi密码是什么？" },
    contexts: { en: "Essential at cafes, hotels, and guesthouses!", ms: "Penting di kafe, hotel, dan rumah tamu!", "zh-CN": "在咖啡厅、酒店和民宿必备！" },
    grammarTips: { en: "비밀번호 = password (secret number). 뭐 = what.", ms: "비밀번호 = kata laluan (nombor rahsia). 뭐 = apa.", "zh-CN": "비밀번호 = 密码（秘密号码）。뭐 = 什么。" },
    category: "travel",
    level: "beginner",
    difficultyOrder: 9,
  },
  {
    korean: "계산해 주세요",
    romanization: "gyesanhae juseyo",
    translations: { en: "Check, please / Bill, please", ms: "Tolong kira bil", "zh-CN": "请结账" },
    contexts: { en: "Say this when you're ready to pay at a restaurant.", ms: "Katakan ini apabila anda sedia untuk membayar di restoran.", "zh-CN": "在餐厅准备付款时说这个。" },
    grammarTips: { en: "계산 = calculation/bill. 하다 = to do. ~해 주세요 = please do.", ms: "계산 = pengiraan/bil. 하다 = buat. ~해 주세요 = tolong buat.", "zh-CN": "계산 = 计算/账单。하다 = 做。~해 주세요 = 请做。" },
    category: "travel",
    level: "beginner",
    difficultyOrder: 10,
  },

  // ===== TRAVEL - INTERMEDIATE =====
  {
    korean: "이 버스가 명동에 가나요?",
    romanization: "i beoseuga myeongdonge ganayo?",
    translations: { en: "Does this bus go to Myeongdong?", ms: "Adakah bas ini ke Myeongdong?", "zh-CN": "这辆公交车去明洞吗？" },
    contexts: { en: "Confirm bus routes before boarding.", ms: "Sahkan laluan bas sebelum menaiki.", "zh-CN": "上车前确认公交路线。" },
    grammarTips: { en: "~에 = to (destination). ~나요 = question ending (softer than ~어요?).", ms: "~에 = ke (destinasi). ~나요 = akhiran soalan (lebih lembut).", "zh-CN": "~에 = 到（目的地）。~나요 = 疑问结尾（比~어요?更柔和）。" },
    category: "travel",
    level: "intermediate",
    difficultyOrder: 1,
  },
  {
    korean: "환전하고 싶어요",
    romanization: "hwanjeonhago sipeoyo",
    translations: { en: "I want to exchange currency", ms: "Saya ingin menukar wang", "zh-CN": "我想换钱" },
    contexts: { en: "Use at banks, exchange booths, or hotels.", ms: "Gunakan di bank, kaunter pertukaran, atau hotel.", "zh-CN": "在银行、兑换处或酒店使用。" },
    grammarTips: { en: "환전 = currency exchange. ~고 싶다 = want to do.", ms: "환전 = pertukaran wang. ~고 싶다 = mahu buat.", "zh-CN": "환전 = 换钱。~고 싶다 = 想要做。" },
    category: "travel",
    level: "intermediate",
    difficultyOrder: 2,
  },
  {
    korean: "체크인은 몇 시부터예요?",
    romanization: "chekeuineun myeot sibuteoyeyo?",
    translations: { en: "What time is check-in from?", ms: "Pukul berapa boleh daftar masuk?", "zh-CN": "几点可以办理入住？" },
    contexts: { en: "Ask at hotels when you arrive early.", ms: "Tanya di hotel apabila anda tiba awal.", "zh-CN": "提前到酒店时询问。" },
    grammarTips: { en: "~부터 = from (time). 몇 시 = what time.", ms: "~부터 = dari (masa). 몇 시 = pukul berapa.", "zh-CN": "~부터 = 从（时间）。몇 시 = 几点。" },
    category: "travel",
    level: "intermediate",
    difficultyOrder: 3,
  },
  {
    korean: "짐을 맡길 수 있나요?",
    romanization: "jimeul matgil su innayo?",
    translations: { en: "Can I leave my luggage?", ms: "Boleh saya tinggalkan bagasi?", "zh-CN": "可以寄存行李吗？" },
    contexts: { en: "Ask at hotels or train stations for luggage storage.", ms: "Tanya di hotel atau stesen kereta api untuk simpanan bagasi.", "zh-CN": "在酒店或火车站询问行李寄存。" },
    grammarTips: { en: "짐 = luggage. 맡기다 = to entrust/leave. ~ㄹ 수 있다 = can do.", ms: "짐 = bagasi. 맡기다 = menitipkan. ~ㄹ 수 있다 = boleh buat.", "zh-CN": "짐 = 行李。맡기다 = 寄存。~ㄹ 수 있다 = 可以做。" },
    category: "travel",
    level: "intermediate",
    difficultyOrder: 4,
  },
  {
    korean: "여기서 지하철역까지 걸어서 얼마나 걸려요?",
    romanization: "yeogiseo jihacheolyeokkkaji georeoseo eolmana geollyeoyo?",
    translations: { en: "How long does it take to walk to the subway station from here?", ms: "Berapa lama berjalan ke stesen metro dari sini?", "zh-CN": "从这里走到地铁站要多久？" },
    contexts: { en: "Useful for navigating Korean cities.", ms: "Berguna untuk navigasi bandar Korea.", "zh-CN": "在韩国城市导航时很有用。" },
    grammarTips: { en: "걸어서 = by walking. 얼마나 = how much/long. 걸리다 = to take (time).", ms: "걸어서 = dengan berjalan. 얼마나 = berapa lama. 걸리다 = mengambil (masa).", "zh-CN": "걸어서 = 步行。얼마나 = 多久。걸리다 = 花费（时间）。" },
    category: "travel",
    level: "intermediate",
    difficultyOrder: 5,
  },
  {
    korean: "이 음식에 땅콩이 들어있나요?",
    romanization: "i eumsige ttangkongi deureoinnayo?",
    translations: { en: "Does this food contain peanuts?", ms: "Adakah makanan ini mengandungi kacang?", "zh-CN": "这道菜里有花生吗？" },
    contexts: { en: "Important for people with food allergies!", ms: "Penting untuk orang yang ada alahan makanan!", "zh-CN": "对食物过敏的人来说很重要！" },
    grammarTips: { en: "들어있다 = to be contained in. ~나요 = question form.", ms: "들어있다 = terkandung dalam. ~나요 = bentuk soalan.", "zh-CN": "들어있다 = 含有。~나요 = 疑问形式。" },
    category: "travel",
    level: "intermediate",
    difficultyOrder: 6,
  },
  {
    korean: "한국 전통 시장에 가고 싶어요",
    romanization: "hanguk jeontong sijange gago sipeoyo",
    translations: { en: "I want to go to a Korean traditional market", ms: "Saya ingin pergi ke pasar tradisional Korea", "zh-CN": "我想去韩国传统市场" },
    contexts: { en: "Traditional markets are a must-visit for authentic Korean experience!", ms: "Pasar tradisional wajib dilawati untuk pengalaman Korea sebenar!", "zh-CN": "传统市场是体验地道韩国的必去之处！" },
    grammarTips: { en: "전통 = traditional. 시장 = market. ~에 가다 = to go to.", ms: "전통 = tradisional. 시장 = pasar. ~에 가다 = pergi ke.", "zh-CN": "전통 = 传统。시장 = 市场。~에 가다 = 去某处。" },
    category: "travel",
    level: "intermediate",
    difficultyOrder: 7,
  },
  {
    korean: "이 카드로 결제할 수 있어요?",
    romanization: "i kadeuro gyeoljehal su isseoyo?",
    translations: { en: "Can I pay with this card?", ms: "Boleh bayar dengan kad ini?", "zh-CN": "可以用这张卡支付吗？" },
    contexts: { en: "Ask before paying at shops or restaurants.", ms: "Tanya sebelum membayar di kedai atau restoran.", "zh-CN": "在商店或餐厅付款前询问。" },
    grammarTips: { en: "카드 = card. ~로 = with/by means of. 결제하다 = to pay.", ms: "카드 = kad. ~로 = dengan. 결제하다 = membayar.", "zh-CN": "카드 = 卡。~로 = 用。결제하다 = 支付。" },
    category: "travel",
    level: "intermediate",
    difficultyOrder: 8,
  },
  {
    korean: "추천 메뉴가 뭐예요?",
    romanization: "chucheon menyuga mwoyeyo?",
    translations: { en: "What's the recommended menu?", ms: "Apa menu yang dicadangkan?", "zh-CN": "推荐什么菜？" },
    contexts: { en: "Let restaurant staff suggest their best dishes.", ms: "Biarkan staf restoran cadangkan hidangan terbaik.", "zh-CN": "让餐厅工作人员推荐拿手菜。" },
    grammarTips: { en: "추천 = recommendation. 메뉴 = menu item.", ms: "추천 = cadangan. 메뉴 = item menu.", "zh-CN": "추천 = 推荐。메뉴 = 菜品。" },
    category: "travel",
    level: "intermediate",
    difficultyOrder: 9,
  },
  {
    korean: "면세점은 어디에 있어요?",
    romanization: "myeonsejeomeun eodie isseoyo?",
    translations: { en: "Where is the duty-free shop?", ms: "Di mana kedai bebas cukai?", "zh-CN": "免税店在哪里？" },
    contexts: { en: "Ask at the airport before your flight.", ms: "Tanya di lapangan terbang sebelum penerbangan.", "zh-CN": "在机场登机前询问。" },
    grammarTips: { en: "면세점 = duty-free shop. 어디에 = where (location).", ms: "면세점 = kedai bebas cukai. 어디에 = di mana.", "zh-CN": "면세점 = 免税店。어디에 = 在哪里。" },
    category: "travel",
    level: "intermediate",
    difficultyOrder: 10,
  },

  // ===== BUSINESS - BEGINNER =====
  {
    korean: "처음 뵙겠습니다",
    romanization: "cheoeum boepgetsseumnida",
    translations: { en: "Nice to meet you (formal)", ms: "Salam perkenalan (formal)", "zh-CN": "初次见面（正式）" },
    contexts: { en: "Formal first greeting in business settings.", ms: "Ucapan pertama formal dalam suasana perniagaan.", "zh-CN": "商务场合的正式初次问候。" },
    grammarTips: { en: "처음 = first time. 뵙다 = humble form of 보다 (to see/meet).", ms: "처음 = kali pertama. 뵙다 = bentuk rendah 보다 (bertemu).", "zh-CN": "처음 = 第一次。뵙다 = 보다（见面）的谦虚形式。" },
    category: "business",
    level: "beginner",
    difficultyOrder: 1,
  },
  {
    korean: "명함 드리겠습니다",
    romanization: "myeongham deurigetsseumnida",
    translations: { en: "Let me give you my business card", ms: "Izinkan saya berikan kad perniagaan saya", "zh-CN": "给您我的名片" },
    contexts: { en: "Exchange business cards when meeting someone new in business.", ms: "Tukar kad perniagaan apabila bertemu seseorang baharu.", "zh-CN": "在商务场合认识新朋友时交换名片。" },
    grammarTips: { en: "명함 = business card. 드리다 = humble form of 주다 (to give).", ms: "명함 = kad perniagaan. 드리다 = bentuk rendah 주다 (memberi).", "zh-CN": "명함 = 名片。드리다 = 주다（给）的谦虚形式。" },
    category: "business",
    level: "beginner",
    difficultyOrder: 2,
  },
  {
    korean: "회의가 몇 시에 시작해요?",
    romanization: "hoeiga myeot sie sijakhaeyo?",
    translations: { en: "What time does the meeting start?", ms: "Pukul berapa mesyuarat bermula?", "zh-CN": "会议几点开始？" },
    contexts: { en: "Ask about meeting schedules at work.", ms: "Tanya tentang jadual mesyuarat di tempat kerja.", "zh-CN": "在工作中询问会议时间。" },
    grammarTips: { en: "회의 = meeting. 시작하다 = to start.", ms: "회의 = mesyuarat. 시작하다 = bermula.", "zh-CN": "회의 = 会议。시작하다 = 开始。" },
    category: "business",
    level: "beginner",
    difficultyOrder: 3,
  },
  {
    korean: "이메일로 보내 드리겠습니다",
    romanization: "imeilro bonae deurigetsseumnida",
    translations: { en: "I will send it to you by email", ms: "Saya akan hantar melalui emel", "zh-CN": "我会通过邮件发给您" },
    contexts: { en: "Promise to follow up via email after a meeting.", ms: "Janji untuk membuat susulan melalui emel selepas mesyuarat.", "zh-CN": "会议后承诺通过邮件跟进。" },
    grammarTips: { en: "~로 = by/via. 보내다 = to send. 드리다 = give (humble).", ms: "~로 = melalui. 보내다 = menghantar. 드리다 = memberi (rendah).", "zh-CN": "~로 = 通过。보내다 = 发送。드리다 = 给（谦虚）。" },
    category: "business",
    level: "beginner",
    difficultyOrder: 4,
  },
  {
    korean: "수고하셨습니다",
    romanization: "sugohasyeosseumnida",
    translations: { en: "Thank you for your hard work", ms: "Terima kasih atas kerja keras anda", "zh-CN": "辛苦了" },
    contexts: { en: "Said when leaving the office or after completing work together.", ms: "Dikatakan ketika meninggalkan pejabat atau selepas kerja.", "zh-CN": "下班或一起完成工作后说。" },
    grammarTips: { en: "수고 = effort/hard work. ~하셨습니다 = honorific past tense.", ms: "수고 = usaha. ~하셨습니다 = bentuk lampau hormat.", "zh-CN": "수고 = 辛苦/努力。~하셨습니다 = 尊敬的过去时。" },
    category: "business",
    level: "beginner",
    difficultyOrder: 5,
  },
  {
    korean: "잠시만 기다려 주세요",
    romanization: "jamsiman gidaryeo juseyo",
    translations: { en: "Please wait a moment", ms: "Sila tunggu sebentar", "zh-CN": "请稍等" },
    contexts: { en: "Politely ask someone to wait.", ms: "Minta seseorang menunggu dengan sopan.", "zh-CN": "礼貌地请别人等一下。" },
    grammarTips: { en: "잠시만 = just a moment. 기다리다 = to wait.", ms: "잠시만 = sebentar sahaja. 기다리다 = menunggu.", "zh-CN": "잠시만 = 稍等。기다리다 = 等待。" },
    category: "business",
    level: "beginner",
    difficultyOrder: 6,
  },
  {
    korean: "알겠습니다. 확인하겠습니다",
    romanization: "algetsseumnida. hwaginhagetsseumnida",
    translations: { en: "Understood. I will check on it", ms: "Faham. Saya akan semak", "zh-CN": "明白了。我来确认一下" },
    contexts: { en: "Acknowledge a request and promise to follow up.", ms: "Akui permintaan dan janji untuk menyusulinya.", "zh-CN": "接受请求并承诺跟进。" },
    grammarTips: { en: "알다 = to know/understand. 확인하다 = to check/confirm.", ms: "알다 = tahu/faham. 확인하다 = semak/sahkan.", "zh-CN": "알다 = 知道/明白。확인하다 = 确认/核实。" },
    category: "business",
    level: "beginner",
    difficultyOrder: 7,
  },
  {
    korean: "죄송하지만 다시 한번 말씀해 주세요",
    romanization: "joesonghajiman dasi hanbeon malsseum hae juseyo",
    translations: { en: "Sorry, but could you say that again?", ms: "Maaf, boleh ulang sekali lagi?", "zh-CN": "不好意思，能再说一遍吗？" },
    contexts: { en: "Politely ask someone to repeat what they said.", ms: "Minta seseorang mengulangi apa yang dikatakan dengan sopan.", "zh-CN": "礼貌地请别人重复一遍。" },
    grammarTips: { en: "다시 = again. 한번 = one time. 말씀 = speech (honorific of 말).", ms: "다시 = lagi. 한번 = satu kali. 말씀 = perkataan (hormat).", "zh-CN": "다시 = 再次。한번 = 一次。말씀 = 话（尊敬语）。" },
    category: "business",
    level: "beginner",
    difficultyOrder: 8,
  },
  {
    korean: "도와주셔서 감사합니다",
    romanization: "dowajusyeoseo gamsahamnida",
    translations: { en: "Thank you for helping me", ms: "Terima kasih kerana membantu", "zh-CN": "谢谢您的帮助" },
    contexts: { en: "Express gratitude after someone helps you at work.", ms: "Luahkan rasa terima kasih selepas seseorang membantu.", "zh-CN": "别人在工作中帮助你后表示感谢。" },
    grammarTips: { en: "도와주다 = to help. ~셔서 = because (honorific).", ms: "도와주다 = membantu. ~셔서 = kerana (hormat).", "zh-CN": "도와주다 = 帮助。~셔서 = 因为（尊敬）。" },
    category: "business",
    level: "beginner",
    difficultyOrder: 9,
  },
  {
    korean: "내일까지 보고서를 제출하겠습니다",
    romanization: "naeilkkaji bogoseoreul jechulhagetsseumnida",
    translations: { en: "I will submit the report by tomorrow", ms: "Saya akan serahkan laporan sebelum esok", "zh-CN": "我会在明天之前提交报告" },
    contexts: { en: "Commit to a deadline at work.", ms: "Berkomitmen kepada tarikh akhir di tempat kerja.", "zh-CN": "在工作中承诺截止日期。" },
    grammarTips: { en: "~까지 = by/until. 보고서 = report. 제출하다 = to submit.", ms: "~까지 = sehingga. 보고서 = laporan. 제출하다 = menyerahkan.", "zh-CN": "~까지 = 到/之前。보고서 = 报告。제출하다 = 提交。" },
    category: "business",
    level: "beginner",
    difficultyOrder: 10,
  },

  // ===== BUSINESS - INTERMEDIATE =====
  {
    korean: "이번 프로젝트에 대해 의견을 말씀드리겠습니다",
    romanization: "ibeon peurojekteu daehae uigyeoneul malsseumdeurigetsseumnida",
    translations: { en: "I would like to share my opinion about this project", ms: "Saya ingin berkongsi pendapat tentang projek ini", "zh-CN": "我想就这个项目说一下我的意见" },
    contexts: { en: "Formally express your opinion in a meeting.", ms: "Menyatakan pendapat secara formal dalam mesyuarat.", "zh-CN": "在会议中正式表达你的意见。" },
    grammarTips: { en: "~에 대해 = about/regarding. 말씀드리다 = humble form of 말하다.", ms: "~에 대해 = tentang. 말씀드리다 = bentuk rendah 말하다.", "zh-CN": "~에 대해 = 关于。말씀드리다 = 말하다（说）的谦虚形式。" },
    category: "business",
    level: "intermediate",
    difficultyOrder: 1,
  },
  {
    korean: "일정을 조율할 수 있을까요?",
    romanization: "iljeoneul joyulhal su isseulkkayo?",
    translations: { en: "Could we coordinate the schedule?", ms: "Boleh kita selaraskan jadual?", "zh-CN": "可以协调一下日程吗？" },
    contexts: { en: "Request to adjust meeting times or project timelines.", ms: "Meminta untuk menyesuaikan masa mesyuarat atau garis masa projek.", "zh-CN": "请求调整会议时间或项目时间表。" },
    grammarTips: { en: "일정 = schedule. 조율하다 = to coordinate. ~ㄹ 수 있을까요 = polite 'could we'.", ms: "일정 = jadual. 조율하다 = menyelaraskan.", "zh-CN": "일정 = 日程。조율하다 = 协调。~ㄹ 수 있을까요 = 可以……吗？" },
    category: "business",
    level: "intermediate",
    difficultyOrder: 2,
  },
  {
    korean: "다음 주 월요일까지 가능할까요?",
    romanization: "daeum ju woryoilkkaji ganeunghalkkayo?",
    translations: { en: "Would it be possible by next Monday?", ms: "Adakah mungkin sebelum Isnin depan?", "zh-CN": "下周一之前可以吗？" },
    contexts: { en: "Set a deadline or check feasibility.", ms: "Tetapkan tarikh akhir atau semak kebolehlaksanaan.", "zh-CN": "设定截止日期或确认可行性。" },
    grammarTips: { en: "다음 주 = next week. 가능하다 = to be possible.", ms: "다음 주 = minggu depan. 가능하다 = mungkin.", "zh-CN": "다음 주 = 下周。가능하다 = 可能。" },
    category: "business",
    level: "intermediate",
    difficultyOrder: 3,
  },
  {
    korean: "이 부분에 대해 좀 더 설명해 주시겠어요?",
    romanization: "i bubune daehae jom deo seolmyeonghae jusigesseoyo?",
    translations: { en: "Could you explain this part a bit more?", ms: "Boleh terangkan bahagian ini lebih lanjut?", "zh-CN": "能再详细解释一下这部分吗？" },
    contexts: { en: "Ask for clarification during presentations or meetings.", ms: "Minta penjelasan semasa pembentangan atau mesyuarat.", "zh-CN": "在演示或会议中请求说明。" },
    grammarTips: { en: "부분 = part. 설명하다 = to explain. ~주시겠어요 = would you please.", ms: "부분 = bahagian. 설명하다 = menerangkan.", "zh-CN": "부분 = 部分。설명하다 = 解释。~주시겠어요 = 能请您……吗。" },
    category: "business",
    level: "intermediate",
    difficultyOrder: 4,
  },
  {
    korean: "회의록을 공유해 드리겠습니다",
    romanization: "hoeuirogeul gongyuhae deurigetsseumnida",
    translations: { en: "I will share the meeting minutes with you", ms: "Saya akan kongsikan minit mesyuarat", "zh-CN": "我会把会议记录分享给您" },
    contexts: { en: "Follow up after a meeting with notes.", ms: "Susulan selepas mesyuarat dengan nota.", "zh-CN": "会后跟进并分享笔记。" },
    grammarTips: { en: "회의록 = meeting minutes. 공유하다 = to share.", ms: "회의록 = minit mesyuarat. 공유하다 = berkongsi.", "zh-CN": "회의록 = 会议记录。공유하다 = 分享。" },
    category: "business",
    level: "intermediate",
    difficultyOrder: 5,
  },
  {
    korean: "예산이 좀 부족한 것 같습니다",
    romanization: "yesani jom bujokhan geot gatseumnida",
    translations: { en: "It seems the budget is a bit insufficient", ms: "Nampaknya bajet agak tidak mencukupi", "zh-CN": "预算似乎有点不够" },
    contexts: { en: "Diplomatically raise budget concerns.", ms: "Kemukakan kebimbangan bajet secara diplomatik.", "zh-CN": "委婉地提出预算问题。" },
    grammarTips: { en: "예산 = budget. 부족하다 = insufficient. ~것 같다 = it seems like.", ms: "예산 = bajet. 부족하다 = tidak mencukupi. ~것 같다 = nampaknya.", "zh-CN": "예산 = 预算。부족하다 = 不足。~것 같다 = 似乎。" },
    category: "business",
    level: "intermediate",
    difficultyOrder: 6,
  },
  {
    korean: "고객님의 피드백을 반영하겠습니다",
    romanization: "gogaengnimui pideubaekeul banyeonghagetsseumnida",
    translations: { en: "We will reflect the customer's feedback", ms: "Kami akan mengambil kira maklum balas pelanggan", "zh-CN": "我们会采纳客户的反馈" },
    contexts: { en: "Promise to incorporate client feedback.", ms: "Janji untuk memasukkan maklum balas pelanggan.", "zh-CN": "承诺采纳客户反馈。" },
    grammarTips: { en: "고객님 = customer (honorific). 피드백 = feedback. 반영하다 = to reflect/incorporate.", ms: "고객님 = pelanggan (hormat). 반영하다 = mengambil kira.", "zh-CN": "고객님 = 客户（尊称）。반영하다 = 反映/采纳。" },
    category: "business",
    level: "intermediate",
    difficultyOrder: 7,
  },
  {
    korean: "이번 분기 실적이 좋았습니다",
    romanization: "ibeon bungi siljeogi joasseumnida",
    translations: { en: "This quarter's performance was good", ms: "Prestasi suku tahun ini bagus", "zh-CN": "本季度业绩不错" },
    contexts: { en: "Report positive business results.", ms: "Laporkan keputusan perniagaan positif.", "zh-CN": "汇报积极的业务成果。" },
    grammarTips: { en: "분기 = quarter. 실적 = performance/results.", ms: "분기 = suku tahun. 실적 = prestasi/keputusan.", "zh-CN": "분기 = 季度。실적 = 业绩。" },
    category: "business",
    level: "intermediate",
    difficultyOrder: 8,
  },
  {
    korean: "협력해 주셔서 감사드립니다",
    romanization: "hyeomnyeokhae jusyeoseo gamsadeurimnida",
    translations: { en: "Thank you for your cooperation", ms: "Terima kasih atas kerjasama anda", "zh-CN": "感谢您的合作" },
    contexts: { en: "Formal thanks after collaboration.", ms: "Ucapan terima kasih formal selepas kerjasama.", "zh-CN": "合作后正式表示感谢。" },
    grammarTips: { en: "협력 = cooperation. 감사드리다 = humble form of 감사하다.", ms: "협력 = kerjasama. 감사드리다 = bentuk rendah 감사하다.", "zh-CN": "협력 = 合作。감사드리다 = 감사하다 的谦虚形式。" },
    category: "business",
    level: "intermediate",
    difficultyOrder: 9,
  },
  {
    korean: "다음에 또 좋은 기회가 있으면 연락드리겠습니다",
    romanization: "daeume tto joeun gihoega isseumyeon yeollakdeurigetsseumnida",
    translations: { en: "I will contact you if there's another good opportunity", ms: "Saya akan hubungi anda jika ada peluang baik lagi", "zh-CN": "如果有好的机会我会再联系您" },
    contexts: { en: "Professional way to end a business relationship or conversation.", ms: "Cara profesional untuk mengakhiri hubungan perniagaan.", "zh-CN": "结束商务关系或对话的专业方式。" },
    grammarTips: { en: "기회 = opportunity. 연락드리다 = humble form of 연락하다 (to contact).", ms: "기회 = peluang. 연락드리다 = bentuk rendah 연락하다.", "zh-CN": "기회 = 机会。연락드리다 = 연락하다（联系）的谦虚形式。" },
    category: "business",
    level: "intermediate",
    difficultyOrder: 10,
  },
];

// ===== 시드 실행 =====

async function seed() {
  console.log("🌱 Seeding sentences...");

  const sentenceIds: Record<string, string[]> = {};

  for (const s of sentences) {
    const ref = doc(collection(db, "sentences"));
    await setDoc(ref, {
      ...s,
      isActive: true,
      createdAt: new Date(),
    });

    const key = `${s.level}_${s.category}`;
    if (!sentenceIds[key]) sentenceIds[key] = [];
    sentenceIds[key].push(ref.id);

    console.log(`  ✅ ${s.korean}`);
  }

  console.log(`\n📚 Total sentences: ${sentences.length}`);

  // 오늘 날짜 기준 7일분 dailyLessons 생성
  console.log("\n📅 Creating daily lessons for 7 days...");

  const categories = ["daily", "travel", "business"];
  const levels = ["beginner", "intermediate"];

  for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
    const date = new Date();
    date.setDate(date.getDate() + dayOffset);
    const dateStr = date.toISOString().split("T")[0];

    for (const level of levels) {
      for (const category of categories) {
        const key = `${level}_${category}`;
        const ids = sentenceIds[key];
        if (!ids || ids.length < 10) continue;

        const lessonId = `${dateStr}_${level}_${category}`;

        // 퀴즈 3개 생성
        const quizSentenceIndices = [0, 3, 7].map(
          (i) => (i + dayOffset) % ids.length
        );

        const quizzes = quizSentenceIndices.map((idx, qi) => {
          const correctSentence = sentences.find(
            (s) =>
              s.level === level &&
              s.category === category &&
              s.difficultyOrder === idx + 1
          )!;

          // 오답 3개 선택 (같은 레벨+카테고리에서)
          const sameCat = sentences.filter(
            (s) =>
              s.level === level &&
              s.category === category &&
              s.difficultyOrder !== idx + 1
          );
          const wrongOnes = sameCat.sort(() => Math.random() - 0.5).slice(0, 3);

          const options = [
            {
              id: "a",
              text: {
                ko: correctSentence.korean,
                ...correctSentence.translations,
              },
            },
            ...wrongOnes.map((w, wi) => ({
              id: String.fromCharCode(98 + wi), // b, c, d
              text: { ko: w.korean, ...w.translations },
            })),
          ].sort(() => Math.random() - 0.5);

          const correctOptionId = options.find(
            (o) => o.text.ko === correctSentence.korean
          )!.id;

          return {
            id: `q${qi + 1}`,
            type: qi === 0 ? "korean_to_translation" : qi === 1 ? "translation_to_korean" : "fill_in_blank",
            questionSentenceId: ids[idx],
            questionText: {
              en:
                qi === 0
                  ? `What does "${correctSentence.korean}" mean?`
                  : qi === 1
                    ? `Which Korean sentence means "${correctSentence.translations.en}"?`
                    : `Choose the correct sentence for: ${correctSentence.translations.en}`,
              ms:
                qi === 0
                  ? `Apa maksud "${correctSentence.korean}"?`
                  : qi === 1
                    ? `Ayat Korea mana yang bermaksud "${correctSentence.translations.ms}"?`
                    : `Pilih ayat yang betul untuk: ${correctSentence.translations.ms}`,
              "zh-CN":
                qi === 0
                  ? `"${correctSentence.korean}" 是什么意思？`
                  : qi === 1
                    ? `哪个韩语句子的意思是"${correctSentence.translations["zh-CN"]}"？`
                    : `选择正确的句子：${correctSentence.translations["zh-CN"]}`,
            },
            options,
            correctOptionId,
            explanation: correctSentence.contexts,
          };
        });

        await setDoc(doc(db, "dailyLessons", lessonId), {
          date: dateStr,
          level,
          category,
          sentenceIds: ids.slice(0, 10),
          quizzes,
          createdAt: new Date(),
        });

        console.log(`  📝 ${lessonId}`);
      }
    }
  }

  console.log("\n🎉 Seed completed!");
}

seed().catch(console.error);
