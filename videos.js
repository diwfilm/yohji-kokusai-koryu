// ヨージの国際交流 — データ (YouTube の公開フィードと about ページから。2026-12-09 時点)
// 更新方法は CLAUDE.md「データの更新」。文言を足すときは ja と en を両方書く。
window.YOHJI = {
  channel: {
    id: 'UCsiWbFRNNPN8xmGayk1JTMg',
    url: 'https://www.youtube.com/@yohji_kokusaikouryu',
    subscribers: 134000,   // 13.4万人
    views: 212635217,      // 総再生回数
    videos: 656,
    asOf: '2026-12-09',
    instagram: 'https://www.instagram.com/yohji_japan/',
    tiktok: 'https://www.tiktok.com/@yoji_japan',
    email: 'yohjikokusai@gmail.com'
  },

  // 実際に聞いてきた質問 (動画のタイトルから)。shorts の q がこの key を指す
  questions: [
    { key: 'mixed', ja: 'ハーフとして生きるって、どんな感じ？', en: 'What’s it like growing up mixed?' },
    { key: 'discrim', ja: '日本に、差別はありますか？', en: 'Is there discrimination in Japan?' },
    { key: 'date', ja: '日本人と外国人、どっちと付き合いたい？', en: 'Japanese or not — who would you rather date?' },
    { key: 'impress', ja: '日本人の印象は？', en: 'What do you make of Japanese people?' },
    { key: 'message', ja: '日本人に、伝えたいことは？', en: 'What would you like to say to Japanese people?' },
    { key: 'rules', ja: '日本の、変えた方がいいルールは？', en: 'Which Japanese rule would you change?' },
    { key: 'immig', ja: '移民について、どう思う？', en: 'What’s your take on immigration?' },
    { key: 'life', ja: '日本での暮らしは、どう？', en: 'What is life in Japan really like?' },
    { key: 'marry', ja: '結婚願望は、ありますか？', en: 'Do you want to get married?' }
  ],

  // 長尺 (先頭が featured)
  longform: [
    { id: 'qGwqmX70pW4', date: '2026-12-06', ja: '日本で育っても、外国人に見られる？【ハーフの苦悩】', en: 'Raised in Japan, still seen as a foreigner?' },
    { id: 'rXkbG2OX5b8', ja: '日本生まれでも英語ペラペラになれる勉強法についてインタビュー', en: 'Born in Japan, fluent in English — how they learned' },
    { id: 'CpHli7vtAp4', ja: '【英語挫折した人へ】ペラペラの人が教える“おすすめの勉強法”', en: 'For anyone who gave up on English: how fluent speakers study' },
    { id: 'YDkb7nBkv78', ja: '外国人の本音「日本は移民を受け入れるべき！」', en: 'Honest talk: “Japan should welcome immigrants”' },
    { id: '89A16qHWmVI', ja: 'ハーフ女子大生が語る、アメリカでの差別エピソード', en: 'A mixed-Japanese student on facing discrimination in America' },
    { id: 'gTF3ubpwp5w', ja: '初来日の外国人が日本食に大感動！', en: 'First time in Japan, blown away by the food' }
  ],

  // ショート (新しい順)。ja は公開タイトルからハッシュタグを除いたもの、en は要約訳
  shorts: [
    { id: '_kZaxauQSCc', date: '2026-12-07', q: 'discrim', ja: '8ヶ国のルーツを持つ女性に、日本に差別はあるか聞いてみた', en: 'Roots in eight countries — is there discrimination in Japan?' },
    { id: 'pVYB1qPjhTg', date: '2026-12-06', q: 'life', ja: '日本の入れ墨を愛するオーストラリア人男性の、日本での暮らし', en: 'An Australian who loves Japanese tattoos, on life in Japan' },
    { id: 'x0G26dPsOUU', date: '2026-12-05', q: 'mixed', ja: 'フィリピンと日本のハーフ女性に、ハーフとして生きることについて', en: 'Filipino-Japanese, on growing up mixed' },
    { id: 'A5LyQk86NuQ', date: '2026-12-04', q: 'date', ja: 'デンマークハーフ女性に、日本人か外国人どっちと付き合いたいか', en: 'Danish-Japanese: date someone Japanese, or not?' },
    { id: 'v8rKFx_mPe4', date: '2026-12-03', q: 'mixed', ja: 'イギリスと日本のハーフ女性に、ハーフとして生きることについて', en: 'British-Japanese, on growing up mixed' },
    { id: 'susMoprVhNQ', date: '2026-12-02', q: 'message', ja: '南アフリカ人女性が、日本人に伝えたいことは？', en: 'A South African woman’s message to Japan' },
    { id: 'UZcsbK2bSBs', date: '2026-12-01', q: 'impress', ja: 'スウェーデン人男性に、日本人女性の印象を聞いてみた', en: 'A Swede on his impression of Japanese women' },
    { id: 'Bu48TUVKFms', date: '2026-11-28', q: 'date', ja: '韓国人男性に、日本人女性か韓国人女性どっちが好みか', en: 'A Korean man on dating: Japanese or Korean women?' },
    { id: '3jOfo5SdvM8', date: '2026-11-27', q: 'discrim', ja: '日本に留学中の韓国人女性に、日本に差別はあるか聞いてみた', en: 'A Korean student in Japan — is there discrimination?' },
    { id: 'TrE4lVQ4Hck', date: '2026-11-26', q: 'life', ja: '日本語ペラペラのフランス人女性にインタビュー', en: 'A French woman who speaks fluent Japanese' },
    { id: 'MNHLgAsG6t4', date: '2026-11-25', q: 'immig', ja: 'イギリス人男性に、移民についてどう思うか聞いてみた', en: 'A British man on immigration' },
    { id: 'nJ1YvWgXvlo', date: '2026-11-24', q: 'impress', ja: 'ネパールと中国にルーツを持つ女性に、日本人男性の印象を聞いてみた', en: 'Nepali-Chinese roots, on Japanese men' },
    { id: 'OHZPBo8KBC4', date: '2026-11-23', q: 'mixed', ja: '5カ国にルーツを持つ女性に、ハーフとして生きることについて', en: 'Roots in five countries, on growing up mixed' },
    { id: 'JtW5hq_H8GI', date: '2026-11-19', q: 'date', ja: 'アメリカ人女性に、日本人の彼氏との出会いについて聞いてみた', en: 'An American woman on meeting her Japanese boyfriend' },
    { id: 'X0_uV7OHXIQ', date: '2026-11-16', q: 'mixed', ja: 'イランと日本のハーフ女性に、ハーフとして生きることについて', en: 'Iranian-Japanese, on growing up mixed' },
    { id: 'g7aLmzoK0jk', date: '2026-11-13', q: 'marry', ja: '結婚願望はありますか？', en: 'Do you want to get married?' },
    { id: 'GwEyo8Tcgpk', date: '2026-11-10', q: 'rules', ja: 'イギリス人とアメリカ人に、日本の嫌いなルールを聞いてみた', en: 'Brits and Americans on the Japanese rules they dislike' },
    { id: 'T6f9DX3J8Gc', date: '2026-11-06', q: 'rules', ja: 'ベルギーとフランスの女性に、日本の変えた方がいいルールについて', en: 'Belgian and French women on rules Japan should change' }
  ]
};
