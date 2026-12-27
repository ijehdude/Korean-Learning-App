// Hangul course: letters taught by the shape of the mouth, then blocks, finals and sound changes.
// letters: [jamo, sound description, memory hook]
export const HANGUL = [
  {
    id: 'h1', title: 'Six vowels', ko: '아 어 오 우 으 이',
    can: 'Read your first syllables',
    intro: [
      'Hangul was designed in 1443 to be learned quickly. Every syllable is one square block, built from two to four letters.',
      'Vowels are a long line with a short tick. A silent ㅇ holds the consonant spot when a syllable starts with a vowel, so ㅏ on its own is written 아.',
      'Tall vowels stand to the right of the consonant (아). Flat vowels lie underneath it (오).',
    ],
    letters: [
      ['ㅏ', 'a as in “father”', 'Tick points right, away from the wall: “ah!”, stepping outside.'],
      ['ㅓ', 'between “uh” and “aw”; jaw drops, lips relaxed', 'Tick points left, back in: “uh…”.'],
      ['ㅗ', 'o as in “go”, lips tightly rounded', 'Tick points up: something on top. “Oh!”'],
      ['ㅜ', 'oo as in “moon”', 'Tick points down: “ooh”, look below.'],
      ['ㅡ', 'say “oo”, then spread your lips flat', 'A flat line, like your lips: “eu”.'],
      ['ㅣ', 'ee as in “see”', 'A standing person: “ee”.'],
    ],
    pairs: [['어', '오'], ['으', '우'], ['아', '어'], ['오', '우']],
    words: ['아이|child', '오이|cucumber', '이|two; tooth', '우아|elegance'],
  },
  {
    id: 'h2', title: 'Seven consonants', ko: '가 나 다 라 마 바 사',
    can: 'Combine consonants and vowels into blocks',
    intro: [
      'Consonants are drawings of your mouth. ㄱ is the back of the tongue raised, ㄴ is the tongue tip touching behind the teeth, ㅁ is closed lips.',
      'Read a block left to right, then top to bottom: ㄴ + ㅏ = 나, ㄴ + ㅗ = 노.',
      'ㄱ, ㄷ, ㅂ sit between English g/k, d/t and b/p. At the start of a word they are soft and slightly breathy.',
    ],
    letters: [
      ['ㄱ', 'g / k', 'Side view of the tongue, back raised: a “gun” shape.'],
      ['ㄴ', 'n', 'Tongue tip up behind the teeth. Also looks like a nose.'],
      ['ㄷ', 'd / t', 'ㄴ with a lid on it: the same tongue spot, now blocked.'],
      ['ㄹ', 'a quick tap, between r and l', 'The tongue flaps, so the line rattles.'],
      ['ㅁ', 'm', 'A closed mouth.'],
      ['ㅂ', 'b / p', 'A bucket: lips closed, then open at the top.'],
      ['ㅅ', 's (sh before ㅣ)', 'Air hissing between two teeth.'],
    ],
    pairs: [['나', '다'], ['다', '라'], ['바', '마'], ['거', '고'], ['스', '수'], ['너', '노']],
    words: ['나무|tree', '바다|sea', '나라|country', '머리|head; hair', '다리|leg; bridge', '비|rain', '소|cow', '가수|singer', '두부|tofu', '버스|bus'],
  },
  {
    id: 'h3', title: 'ㅇ, ㅈ, ㅎ and the y-vowels', ko: '야 여 요 유',
    can: 'Read yes, no and dozens of everyday words',
    intro: [
      'Add a second tick to a vowel and it gains a y: ㅏ a → ㅑ ya, ㅗ o → ㅛ yo.',
      'ㅇ is silent at the start of a block. Later you’ll see it say “ng” at the bottom.',
      'ㅈ is ㅅ with a lid: the hiss becomes a “j”.',
    ],
    letters: [
      ['ㅑ', 'ya', 'ㅏ with one more tick: add y.'], ['ㅕ', 'yuh / yaw', 'ㅓ with one more tick.'], ['ㅛ', 'yo', 'ㅗ with one more tick.'], ['ㅠ', 'yoo', 'ㅜ with one more tick.'],
      ['ㅇ', 'silent at the start; ng at the end', 'An open, empty throat.'], ['ㅈ', 'j, softer than English', 'ㅅ with a lid on top.'], ['ㅎ', 'h', 'A head wearing a hat, breathing out.'],
    ],
    pairs: [['여', '요'], ['야', '아'], ['유', '우'], ['저', '조'], ['자', '사']],
    words: ['우유|milk', '여자|woman', '요리|cooking', '주스|juice', '하나|one', '휴지|tissue', '어머니|mother', '아버지|father', '지하|underground', '오후|afternoon'],
  },
  {
    id: 'h4', title: 'Breathy consonants', ko: '카 타 파 차',
    can: 'Hear and make the puff of air',
    intro: [
      'Add a stroke, add a puff of air: ㄱ→ㅋ, ㄷ→ㅌ, ㅂ→ㅍ, ㅈ→ㅊ.',
      'Hold your palm in front of your mouth. For ㅋ, ㅌ, ㅍ, ㅊ you should clearly feel air.',
      'In Seoul speech the breathy ones also sit on a higher pitch. Listen for the pitch, not only the puff.',
    ],
    letters: [['ㅋ', 'k, with a strong puff', 'ㄱ plus a stroke of air.'], ['ㅌ', 't, with a strong puff', 'ㄷ plus a stroke of air.'], ['ㅍ', 'p, with a strong puff', 'Two posts with air rushing between.'], ['ㅊ', 'ch, with a strong puff', 'ㅈ plus a spark on top.']],
    pairs: [['가', '카'], ['다', '타'], ['바', '파'], ['자', '차'], ['주', '추'], ['비', '피']],
    words: ['커피|coffee', '코|nose', '토마토|tomato', '기차|train', '치마|skirt', '포도|grapes', '아파트|apartment', '스키|skiing', '피자|pizza', '차|tea; car'],
  },
  {
    id: 'h5', title: 'Tense consonants', ko: '까 따 빠 싸 짜',
    can: 'Tell 달, 탈 and 딸 apart',
    intro: [
      'Doubling a consonant makes it tense: no air at all, throat tight, a sharp clean start. Think of the k in “sky” or the p in “spy”.',
      'Korean has three-way sets: plain 가, breathy 카, tense 까. English speakers need time here, so train your ear first. Your mouth follows.',
    ],
    letters: [['ㄲ', 'tight k, no air (as in “sky”)', 'Two ㄱ squeezed together.'], ['ㄸ', 'tight t, no air (as in “stay”)', 'Two ㄷ squeezed together.'], ['ㅃ', 'tight p, no air (as in “spy”)', 'Two ㅂ squeezed together.'], ['ㅆ', 'tight, sharp s', 'Two ㅅ squeezed together.'], ['ㅉ', 'tight j, no air', 'Two ㅈ squeezed together.']],
    pairs: [['가', '까'], ['카', '까'], ['다', '따'], ['타', '따'], ['바', '빠'], ['사', '싸'], ['자', '짜'], ['차', '짜']],
    words: ['아빠|dad', '오빠|older brother (of a woman)', '코끼리|elephant', '토끼|rabbit', '뿌리|root', '아저씨|middle-aged man', '가짜|fake', '머리띠|headband', '비싸|expensive (casual)'],
  },
  {
    id: 'h6', title: 'Combined vowels', ko: '애 에 와 워 의',
    can: 'Read every vowel in Korean',
    intro: [
      'These are combinations you can already work out: ㅗ + ㅏ said quickly is ㅘ “wa”; ㅜ + ㅓ is ㅝ “wo”.',
      'ㅐ and ㅔ sound the same to nearly all Koreans today. You learn which one to write word by word, just like “there” and “their”.',
      'ㅚ, ㅙ and ㅞ also sound alike: all “we”.',
    ],
    letters: [['ㅐ', 'e as in “bed”', 'ㅏ + ㅣ merged.'], ['ㅔ', 'e as in “bed”', 'ㅓ + ㅣ merged.'], ['ㅘ', 'wa', 'ㅗ + ㅏ.'], ['ㅝ', 'wo, as in “won”', 'ㅜ + ㅓ.'], ['ㅚ', 'we, as in “wet”', 'ㅗ + ㅣ.'], ['ㅟ', 'wi, as in “we”', 'ㅜ + ㅣ.'], ['ㅢ', 'slide from eu to ee', 'ㅡ + ㅣ.'], ['ㅖ', 'ye, as in “yes”', 'ㅔ with one more tick.'], ['ㅙ', 'we, as in “wet”', 'ㅗ + ㅐ.'], ['ㅒ', 'ye, as in “yes” (rare)', 'ㅐ with one more tick.'], ['ㅞ', 'we, as in “wet” (rare)', 'ㅜ + ㅔ.']],
    pairs: [['와', '워'], ['위', '의'], ['외', '위'], ['예', '에'], ['으', '의']],
    words: ['개|dog', '가게|shop', '사과|apple', '의사|doctor', '돼지|pig', '회사|company', '추워|it’s cold (casual)', '시계|clock; watch', '귀|ear', '교회|church', '얘기|talk; story', '스웨터|sweater'],
  },
  {
    id: 'h7', title: 'Final consonants', ko: '한국 물 밥',
    can: 'Read whole words like 한국, 감사 and 선생님',
    intro: [
      'A consonant tucked under the block is a 받침 (batchim), “support”. 하 + ㄴ = 한.',
      'Only seven sounds can end a syllable: ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ. Stop the sound without releasing it: 밥 is “bap” with lips staying shut.',
      'So ㅅ, ㅆ, ㅈ, ㅊ, ㅌ and ㅎ at the end all close as a ㄷ. 옷, 꽃 and 끝 all end the same way.',
    ],
    letters: [['ㄱ', 'final: k, cut short', '국: the tongue closes and stays.'], ['ㄴ', 'final: n', '산'], ['ㄷ', 'final: t, cut short', '곧'], ['ㄹ', 'final: l', '물: tongue stays up.'], ['ㅁ', 'final: m', '밤'], ['ㅂ', 'final: p, cut short', '밥: lips stay shut.'], ['ㅇ', 'final: ng', '방: like “song”.']],
    pairs: [['밤', '방'], ['산', '상'], ['밥', '밤'], ['달', '딸'], ['공', '곰'], ['국', '굳']],
    words: ['한국|Korea', '물|water', '밥|rice; meal', '집|house, home', '옷|clothes', '꽃|flower', '사랑|love', '선생님|teacher', '친구|friend', '화장실|bathroom', '지하철|subway', '김치|kimchi'],
  },
  {
    id: 'h8', title: 'How letters change in speech', ko: '한국어 → 한구거',
    can: 'Understand why words don’t sound the way they’re spelled',
    intro: [
      'Linking: a final consonant slides into a following ㅇ. 한국어 is said 한구거, 있어요 is 이써요.',
      'Nasal softening: ㄱ, ㄷ, ㅂ before ㄴ or ㅁ become ㅇ, ㄴ, ㅁ. That’s why 감사합니다 sounds like “hamnida”.',
      'ㅎ is weak: it vanishes before a vowel (좋아요 → 조아요) and turns ㄱ ㄷ ㅂ ㅈ breathy (못해요 → 모태요).',
      'Tap any word in this app to see how it’s really pronounced. You don’t need to memorize rules. Notice them and move on.',
    ],
    letters: [],
    pairs: [],
    changes: ['한국어', '있어요', '감사합니다', '좋아요', '못해요', '같이', '십만', '학교', '정류장', '읽어요'],
    words: ['한국어|Korean language', '감사합니다|thank you', '좋아요|it’s good; I like it', '같이|together', '맛있어요|it’s delicious', '학교|school', '음악|music', '일요일|Sunday', '작년|last year', '괜찮아요|it’s okay'],
  },
];
