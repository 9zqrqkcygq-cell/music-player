// ===== 曲データベース =====
// 新しい曲を追加するときはこの配列に追加してください
const songsDatabase = [
  {
    id: 1,
    title: "トレモロ",
    artist: "原因は自分にある。",
    jacket: "jacket.jpg",
    audio: "toremoro.m4a",
    duration: 229, // 秒数
    lyrics: [
      { time: 8.00,  text: "きらめいた朝陽がその横顔を照らしたから", color: "lightpink" },
      { time: 15.30, text: "空気が少し揺れた 少し揺れた", color: "plum" },
      { time: 22.00, text: "知らない声に笑顔で振り向いた君の隣で", color: "yellow" },
      { time: 28.90, text: "笑えない自分を知った 自分を知った", color: "plum" },
      { time: 36.50, text: "描いたままの未来とか", color: "limegreen" },
      { time: 39.90, text: "途方もない360度の藍のカタチ", color: "lightskyblue" },
      { time: 47.50, text: "刻もう", color: "lightskyblue" },
      { time: 51.00, text: "青い。", color: "lightpink" },
      { time: 52.00, text: "空が解くeuphoria ループしてよいつまでも", color: "lightpink" },
      { time: 58.00, text: "ぐるり絡まったまま アンダースタンド？繋がってたい", color: "white" },
      { time: 65.00, text: "急かすチャイムが鳴り響いても僕らは探していたんだ", color: "yellow" },
      { time: 71.80, text: "ノートの端に書いた、数多 その続きは君と", color: "tomato" },
      { time: 92.00, text: "涙から芽生えたぬくもりがすべてを包み込んだ", color: "limegreen" },
      { time: 99.00, text: "君が君でいる理由 僕が僕でいる痛みさえ", color: "plum" },
      { time: 105.50, text: "それさえも", color: "limegreen" },
      { time: 107.00, text: "（幾度考えた）", color: "white" },
      { time: 110.50, text: "（傷もすきもやっぱ）", color: "tomato" },
      { time: 114.00, text: "（いつも光の中）", color: "white" },
      { time: 116.80, text: "思っていたよりも透明だから", color: "lightskyblue" },
      { time: 120.90, text: "（一瞬で過ぎ去った）", color: "tomato" },
      { time: 124.20, text: "（一分でいいから）", color: "white" },
      { time: 127.50, text: "(This Love Will Last Forever)", color: "tomato" },
      { time: 136.80, text: "ひらり空にかざす手のひら リフレインはいつまでも", color: "lightpink" },
      { time: 143.50, text: "白い雲流れた彼方 目を凝らした", color: "yellow" },
      { time: 150.50, text: "君の顔が見えない程に 世界中が照らされて", color: "lightskyblue" },
      { time: 157.50, text: "全部嘘みたいで 全部ホントのこと", color: "white" },
      { time: 164.20, text: "Let Me Show", color: "white" },
      { time: 167.90, text: "青い。", color: "lightpink" },
      { time: 168.90, text: "空が解くeuphoria ループしてよいつまでも", color: "lightpink" },
      { time: 174.70, text: "ぐるり絡まったまま", color: "white" },
      { time: 177.80, text: "アンダースタンド？繋がってたい", color: "white" },
      { time: 181.50, text: "今度振り向いたら言えるかな？答えなんて今は無いさ", color: "yellow" },
      { time: 188.30, text: "いつか大人になる僕ら友達よりも…", color: "tomato" },
      { time: 195.30, text: "いつか大人になる 僕らあの空よりも青い", color: "tomato" }
    ]
  },
  
  // ===== 曲を追加する例 =====
  // 以下のようなフォーマットで追加できます
  /*
  {
    id: 2,
    title: "曲名2",
    artist: "アーティスト名2",
    jacket: "jacket2.jpg",
    audio: "song2.m4a",
    duration: 240,
    lyrics: [
      { time: 0.00, text: "歌詞の内容", color: "lightblue" },
      { time: 5.50, text: "次の歌詞", color: "pink" },
      // ... 歌詞を追加
    ]
  },
  {
    id: 3,
    title: "曲名3",
    artist: "アーティスト名3",
    jacket: "jacket3.jpg",
    audio: "song3.m4a",
    duration: 180,
    lyrics: [
      { time: 0.00, text: "別の曲の歌詞", color: "yellow" },
      // ... 歌詞を追加
    ]
  }
  */
];
