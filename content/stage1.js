// Stage 1 · First words (A1)
// words:  korean|english|part of speech|optional note
// s:      sentence with the {target} in braces|english|wrong options
// d:      speaker|korean|english   ("you" plays 알렉스)
export default [
  {
    id: '1', title: 'Introduce yourself', ko: '저는 알렉스예요', can: 'Say hello, give your name and say what you do',
    words: `
안녕하세요|hello|exp|Works any time of day, with anyone.
저|I, me (polite)|pron
이름|name|n
학생|student|n
회사원|office worker|n
선생님|teacher|n
친구|friend|n
사람|person|n
한국|Korea|n
미국|the U.S.|n
반가워요|nice to meet you|exp`,
    g: {
      id: 'ieyo', name: 'noun + 이에요 / 예요', gist: '“am, is, are”: naming what something is',
      body: ['Stick it straight onto a noun. Ends in a consonant → 이에요. Ends in a vowel → 예요.', 'There is no “a” or “the”, and the verb comes last. 저는 학생이에요 is literally “I student-am.”', 'It never changes for who is speaking. I am, you are, she is: all the same.'],
      ex: `학생이에요.|I’m a student.\n친구예요.|(This is) a friend.\n한국 사람이에요.|(She’s) Korean.`,
      watch: 'Country + 사람 gives nationality: 미국 사람, 한국 사람.',
    },
    s: `
저는 {학생이에요}.|I’m a student.|학생예요,학생요
저는 {알렉스예요}.|I’m Alex.|알렉스이에요,알렉스어요
제 친구는 {회사원이에요}.|My friend is an office worker.|회사원예요,회사원요
저는 미국 {사람이에요}.|I’m American.|사람예요,사람해요
민지 씨는 한국 {사람이에요}?|Are you Korean, Minji?|사람예요,사람있어요
제 이름은 {민지예요}.|My name is Minji.|민지이에요,민지어요`,
    d: { at: 'A language exchange in Hongdae. Your first night in Seoul.', lines: `
민지|안녕하세요! 저는 민지예요.|Hello! I’m Minji.
알렉스|안녕하세요. 저는 알렉스예요.|Hello. I’m Alex.
민지|반가워요, 알렉스 씨. 학생이에요?|Nice to meet you, Alex. Are you a student?
알렉스|아니요, 회사원이에요. 민지 씨는요?|No, I’m an office worker. And you, Minji?
민지|저는 선생님이에요. 알렉스 씨는 미국 사람이에요?|I’m a teacher. Are you American?
알렉스|네, 미국 사람이에요. 반가워요!|Yes, I’m American. Nice to meet you!` },
    tip: '씨 after a name is a polite “Mr./Ms.” for equals. Use it with the given name (민지 씨), and never for yourself.',
    say: 'Introduce yourself in three short sentences: name, nationality, job.|안녕하세요. 저는 알렉스예요. 미국 사람이에요. 회사원이에요.|Hello. I’m Alex. I’m American. I’m an office worker.',
  },
  {
    id: '2', title: 'What you are and aren’t', ko: '학생이 아니에요', can: 'Correct a wrong guess and switch topics',
    words: `
네|yes|intj
아니요|no|intj
제|my (polite)|det
가수|singer|n
의사|doctor|n
요리사|cook, chef|n
영국|the U.K.|n
일본|Japan|n
중국|China|n
아니다|to not be|adj
그럼|then, in that case|adv
누구|who|pron`,
    g: {
      id: 'topic', name: '은 / 는 and 이/가 아니에요', gist: 'setting the topic, and saying “is not”',
      body: ['은 (after a consonant) and 는 (after a vowel) mean “as for…”. They announce what you’re talking about: 저는 = “as for me”.', 'Use them again to contrast: 저는 학생이에요. 민지 씨는 선생님이에요. “I’m a student. Minji (on the other hand) is a teacher.”', 'To say “is not”, use noun + 이/가 아니에요: 학생이 아니에요, 의사가 아니에요.'],
      ex: `저는 가수가 아니에요.|I’m not a singer.\n제 친구는 의사예요.|My friend is a doctor.\n민지 씨는요?|And you, Minji?`,
      watch: 'Once the topic is clear, Koreans drop it. Repeating 저는 in every sentence sounds unnatural.',
    },
    s: `
{저는} 가수가 아니에요.|I’m not a singer.|저은,저를
제 {이름은} 지훈이에요.|My name is Jihoon.|이름는,이름를
저는 {학생이} 아니에요.|I’m not a student.|학생가,학생을
제 친구는 {의사가} 아니에요.|My friend isn’t a doctor.|의사이,의사를
{민지는} 일본 사람이 아니에요.|Minji isn’t Japanese.|민지은,민지을
그 사람은 누구{예요}?|Who is that person?|이에요,아니에요`,
    d: { at: 'Minji’s friend Jihoon joins the table.', lines: `
지훈|안녕하세요. 지훈이에요. 알렉스 씨는 영국 사람이에요?|Hi, I’m Jihoon. Are you British, Alex?
알렉스|아니요, 영국 사람이 아니에요. 미국 사람이에요.|No, I’m not British. I’m American.
지훈|아, 그럼 학생이에요?|Ah, then are you a student?
알렉스|학생이 아니에요. 회사원이에요. 지훈 씨는요?|I’m not a student. I’m an office worker. And you?
지훈|저는 요리사예요.|I’m a chef.
알렉스|와! 그럼 이 사람은 누구예요?|Wow! Then who is this person?
지훈|제 친구예요. 가수예요!|My friend. They’re a singer!` },
    tip: 'Koreans often ask your job and age early. It isn’t nosiness: it tells them how politely to speak to you.',
    say: 'Say two things you are not, and one thing you are.|저는 학생이 아니에요. 의사가 아니에요. 회사원이에요.|I’m not a student. I’m not a doctor. I’m an office worker.',
  },
  {
    id: '3', title: 'What is this?', ko: '이거 뭐예요?', can: 'Ask what things are, the question that teaches you every other word',
    words: `
이거|this (thing)|pron
그거|that (near you)|pron
저거|that (over there)|pron
이|this …|det
그|that …|det
저|that … over there|det
뭐|what|pron
물|water|n
커피|coffee|n
책|book|n
가방|bag|n
휴대폰|mobile phone|n
한국어|Korean (language)|n
영어|English (language)|n`,
    g: {
      id: 'this', name: '이 · 그 · 저', gist: 'near me, near you, over there',
      body: ['이 is close to me. 그 is close to you, or something already mentioned. 저 is away from both of us.', 'Before a noun they stand alone: 이 책, 그 사람, 저 가방. To say “this thing” by itself add 거: 이거, 그거, 저거.', '뭐예요? is “what is it?” Pair it with a pointing finger and you can learn from anyone.'],
      ex: `이거 뭐예요?|What’s this?\n그 책은 한국어 책이에요.|That book (you have) is a Korean book.\n저 사람은 누구예요?|Who’s that person over there?`,
      watch: '이거, 그거 are spoken forms of 이것, 그것. You’ll see the longer forms in writing.',
    },
    s: `
{이거} 뭐예요?|What’s this?|이,누구
이거는 {제} 가방이에요.|This is my bag.|저,저는
{저 사람은} 누구예요?|Who’s that person over there?|저거 사람은,저는 사람은
그거는 물이 {아니에요}.|That’s not water.|이에요,없어요
이 책은 {한국어} 책이에요.|This book is a Korean book.|한국어는,한국어가
그 휴대폰은 제 휴대폰{이에요}.|That phone is my phone.|예요,가요`,
    d: { at: 'Jihoon brings out something he cooked.', lines: `
알렉스|지훈 씨, 이거 뭐예요?|Jihoon, what’s this?
지훈|그거는 김밥이에요. 한국 음식이에요.|That’s gimbap. It’s a Korean dish.
알렉스|그럼 저거는요? 저거도 김밥이에요?|And that over there? Is that gimbap too?
지훈|아니요, 저거는 떡볶이예요.|No, that’s tteokbokki.
알렉스|떡볶이… 네! 이거는 물이에요?|Tteokbokki… okay! Is this water?
지훈|물이 아니에요! 소주예요.|That’s not water! It’s soju.` },
    tip: '“이거 한국어로 뭐예요?” means “What’s this in Korean?” Use it every day and people will happily teach you.',
    say: 'Point at three things around you. Ask what each is, then answer.|이거 뭐예요? 이거는 책이에요. 저거는 커피예요.|What’s this? This is a book. That’s coffee.',
  },
  {
    id: '4', title: 'Have and have not', ko: '시간 있어요?', can: 'Ask if someone has something, or if a shop stocks it',
    words: `
있다|to exist; to have|adj
없다|to not exist; to not have|adj
시간|time; hour|n
돈|money|n
우산|umbrella|n
언니|older sister (of a woman)|n
오빠|older brother (of a woman)|n
동생|younger sibling|n
고양이|cat|n
메뉴|menu|n
와이파이|Wi-Fi|n
지금|now|adv
진짜|really|adv`,
    g: {
      id: 'itda', name: '이/가 있어요 · 없어요', gist: 'there is / I have, and the opposite',
      body: ['Korean uses one verb for “there is” and “have”. 있어요 means it exists, 없어요 means it doesn’t.', 'What exists takes the subject marker: 이 after a consonant, 가 after a vowel. 시간이 있어요, 친구가 있어요.', 'In speech 이/가 is often dropped in short questions: 시간 있어요? 와이파이 있어요?'],
      ex: `저는 동생이 있어요.|I have a younger sibling.\n지금 돈이 없어요.|I don’t have money right now.\n영어 메뉴 있어요?|Do you have an English menu?`,
      watch: '없어요 is its own word. Don’t say 안 있어요.',
    },
    s: `
저는 {동생이} 있어요.|I have a younger sibling.|동생가,동생을
지금 {시간이} 없어요.|I don’t have time right now.|시간가,시간를
{고양이가} 있어요?|Do you have a cat?|고양이이,고양이를
저는 우산이 {없어요}.|I don’t have an umbrella.|안 있어요,아니에요
{와이파이} 있어요?|Is there Wi-Fi?|와이파이를,와이파이은
민지 씨는 오빠가 {있어요}.|Minji has an older brother.|이에요,예요`,
    d: { at: 'It starts to rain outside the café.', lines: `
민지|알렉스 씨, 우산 있어요?|Alex, do you have an umbrella?
알렉스|아니요, 없어요. 민지 씨는요?|No, I don’t. Do you?
민지|저도 없어요. 그럼 지금 시간 있어요? 커피!|Me neither. Do you have time now, then? Coffee!
알렉스|네, 있어요. 여기 와이파이 있어요?|Yes, I do. Is there Wi-Fi here?
민지|네. 어, 고양이가 있어요!|Yes. Oh, there’s a cat!
알렉스|진짜요? 저도 고양이가 있어요!|Really? I have a cat too!` },
    tip: '언니/오빠 are used by women, 누나/형 by men, and not only for family. Close friends a little older get the same titles.',
    say: 'Say one thing you have and one thing you don’t have right now.|저는 커피가 있어요. 우산이 없어요.|I have a coffee. I don’t have an umbrella.',
  },
  {
    id: '5', title: 'Order anything', ko: '커피 두 잔 주세요', can: 'Order food and drinks with the right numbers',
    words: `
주세요|please give me|exp
하나|one|num|Short form 한 before a counter.
둘|two|num|Short form 두.
셋|three|num|Short form 세.
넷|four|num|Short form 네.
다섯|five|num
개|(counter) things|cnt
잔|(counter) cups, glasses|cnt
명|(counter) people|cnt
병|(counter) bottles|cnt
맥주|beer|n
빵|bread|n
여기요|excuse me! (to staff)|exp
더|more|adv
그리고|and, also|conj`,
    g: {
      id: 'count', name: 'noun + number + counter + 주세요', gist: 'coffee, two cups, please',
      body: ['Korean counts with little unit words: 개 for things, 잔 for cups, 명 for people, 병 for bottles. The order is noun, number, counter.', 'Before a counter the first four numbers shrink: 하나 → 한, 둘 → 두, 셋 → 세, 넷 → 네.', 'If you forget the counter, 개 rescues you for almost any object. Or skip it: 커피 하나 주세요 is perfectly normal.'],
      ex: `커피 두 잔 주세요.|Two coffees, please.\n물 한 병 주세요.|One bottle of water, please.\n세 명이에요.|There are three of us.`,
      watch: 'These are native Korean numbers. Money and dates use a second set. That’s lessons 10 and 11.',
    },
    s: `
커피 {두 잔} 주세요.|Two coffees, please.|둘 잔,두 명
빵 {세 개} 주세요.|Three pieces of bread, please.|셋 개,세 명
물 한 {병} 주세요.|One bottle of water, please.|명,마리
{네 명}이에요.|There are four of us.|넷 명,네 잔
맥주 {한 잔} 더 주세요.|One more beer, please.|하나 잔,한 명
커피 하나 그리고 빵 {하나} 주세요.|One coffee and one bread, please.|한,일`,
    d: { at: 'Your first order at a pojangmacha, a street-food tent.', lines: `
직원|안녕하세요. 몇 명이에요?|Hello. How many people?
알렉스|두 명이에요.|Two.
직원|네, 여기 메뉴요.|Okay, here’s the menu.
알렉스|여기요! 김밥 하나, 떡볶이 하나 주세요.|Excuse me! One gimbap and one tteokbokki, please.
직원|네. 물은 저기 있어요.|Sure. Water’s over there.
알렉스|그리고 맥주 두 병 주세요.|And two bottles of beer, please.
직원|네, 맥주 두 병이요.|Okay, two beers.` },
    tip: 'Calling 여기요! across a restaurant isn’t rude, it’s expected. Many tables also have a call button.',
    say: 'Order drinks for you and two friends, plus something to eat.|여기요! 커피 세 잔, 그리고 빵 두 개 주세요.|Excuse me! Three coffees and two pieces of bread, please.',
  },
  {
    id: '6', title: 'Where is it?', ko: '화장실이 어디에 있어요?', can: 'Ask where something is and understand the answer',
    words: `
어디|where|pron
여기|here|pron
저기|over there|pron
화장실|bathroom|n
지하철역|subway station|n
편의점|convenience store|n
집|house, home|n
앞|front|n
뒤|behind, back|n
옆|next to, side|n
안|inside|n
위|top, above|n
밑|under, below|n
근처|nearby area|n`,
    g: {
      id: 'e-loc', name: 'place + 에 있어요', gist: 'saying where things are',
      body: ['에 marks the spot where something is: 집에 있어요, “(I’m) at home.”', 'Position words come after the noun, like “the café’s front”: 카페 앞에, 집 옆에, 가방 안에.', '어디에 있어요? and 어디예요? both mean “where is it?” The second is shorter and very common.'],
      ex: `화장실이 어디예요?|Where’s the bathroom?\n편의점은 역 앞에 있어요.|The convenience store is in front of the station.\n휴대폰이 가방 안에 있어요.|My phone is in the bag.`,
      watch: 'The position word follows the place. “In front of the house” is 집 앞, not 앞 집.',
    },
    s: `
화장실이 {어디에} 있어요?|Where is the bathroom?|어디를,뭐에
편의점은 역 {앞에} 있어요.|The convenience store is in front of the station.|앞은,앞을
휴대폰이 가방 {안에} 있어요.|The phone is inside the bag.|위에,뒤에
저는 지금 {집에} 있어요.|I’m at home now.|집을,집이
고양이가 책 {위에} 있어요.|The cat is on top of the book.|안에,밑에
지하철역이 이 {근처에} 있어요?|Is there a subway station near here?|근처를,근처가`,
    d: { at: 'You’re looking for the meeting spot. Minji is on the phone.', lines: `
민지|알렉스 씨, 지금 어디에 있어요?|Alex, where are you now?
알렉스|지하철역 앞에 있어요. 카페가 어디예요?|I’m in front of the subway station. Where’s the café?
민지|편의점 있어요? 카페는 편의점 옆에 있어요.|Is there a convenience store? The café is next to it.
알렉스|아, 저기! 민지 씨는 카페 안에 있어요?|Ah, over there! Are you inside the café?
민지|아니요, 뒤에 있어요!|No, I’m behind you!
알렉스|뒤에요? 아, 안녕하세요!|Behind me? Oh, hello!` },
    tip: 'Seoul navigates by subway exits. “홍대입구역 9번 출구” (Hongdae station, exit 9) is a complete set of directions.',
    say: 'Say where you are right now, and where your phone is.|저는 지금 집에 있어요. 휴대폰은 책 옆에 있어요.|I’m at home now. My phone is next to the book.',
  },
  {
    id: '7', title: 'Say what you do', ko: '커피를 마셔요', can: 'Turn dictionary verbs into real sentences',
    words: `
가다|to go|v
오다|to come|v
먹다|to eat|v
마시다|to drink|v
보다|to see, watch|v
하다|to do|v
자다|to sleep|v
좋아하다|to like|v
공부하다|to study|v
일하다|to work|v
오늘|today|n
매일|every day|adv
밤|night|n`,
    g: {
      id: 'ayo', name: 'verb + 아요 / 어요', gist: 'the everyday polite present',
      body: ['Drop 다 from the dictionary form to get the stem. If the stem’s last vowel is ㅏ or ㅗ add 아요, otherwise 어요. 하다 always becomes 해요.', 'Vowels that meet, merge: 가 + 아요 → 가요, 오 + 아요 → 와요, 마시 + 어요 → 마셔요.', 'This one form covers “I go”, “I’m going” and even “I’ll go (tomorrow)”. Raise your voice at the end and it’s a question.'],
      ex: `먹어요.|I eat. / I’m eating.\n매일 커피를 마셔요.|I drink coffee every day.\n지금 뭐 해요?|What are you doing now?`,
      watch: 'Learn verbs together with their 요 form. 마시다–마셔요, 보다–봐요. The gym in Practice drills exactly this.',
    },
    s: `
오늘 학교에 {가요}.|I’m going to school today.|가어요,가다요
매일 커피를 {마셔요}.|I drink coffee every day.|마시아요,마셔어요
지금 뭐 {해요}?|What are you doing now?|하요,하아요
저는 매일 한국어를 {공부해요}.|I study Korean every day.|공부하요,공부예요
친구가 지금 {와요}.|My friend is coming now.|오요,오어요
밤에 영화를 {봐요}.|I watch a movie at night.|보어요,보요
동생은 지금 {자요}.|My younger sibling is sleeping now.|자어요,자다요`,
    d: { at: 'Texting with Minji on a weekday evening.', lines: `
민지|알렉스 씨, 지금 뭐 해요?|Alex, what are you doing?
알렉스|밥을 먹어요. 민지 씨는요?|I’m eating. You?
민지|저는 영화를 봐요. 알렉스 씨는 매일 한국어 공부해요?|I’m watching a movie. Do you study Korean every day?
알렉스|네, 매일 공부해요. 한국어를 진짜 좋아해요.|Yes, every day. I really like Korean.
민지|와, 좋아요! 오늘 일해요?|Wow, nice! Are you working today?
알렉스|아니요, 오늘은 집에 있어요. 그리고 자요!|No, I’m at home today. And sleeping!` },
    tip: '밥 먹었어요? (“Have you eaten?”) is a warm way of asking how someone is. 네, 먹었어요 is all you need to answer.',
    say: 'Say three things you do every day.|저는 매일 커피를 마셔요. 일해요. 그리고 한국어를 공부해요.|Every day I drink coffee. I work. And I study Korean.',
  },
  {
    id: '8', title: 'Objects and hobbies', ko: '음악을 들어요', can: 'Talk about what you like doing',
    words: `
음악|music|n
듣다|to listen, hear|v|ㄷ irregular: 들어요
읽다|to read|v
영화|movie|n
드라마|TV drama|n
운동|exercise|n
요리하다|to cook|v
만나다|to meet|v
사다|to buy|v
배우다|to learn|v
음식|food|n
자주|often|adv
주말|weekend|n
보통|usually|adv`,
    g: {
      id: 'object', name: 'object + 을 / 를', gist: 'marking what the action happens to',
      body: ['을 follows a consonant, 를 follows a vowel: 책을 읽어요, 영화를 봐요.', 'Because the particle marks the role, word order can bend. The verb still stays last.', 'In casual talk 을/를 often disappears: 밥 먹어요, 커피 마셔요. Learn it with the particle, then let it go when it feels natural.'],
      ex: `음악을 들어요.|I listen to music.\n친구를 만나요.|I meet a friend.\n뭐를 좋아해요?|What do you like?`,
      watch: '만나다 takes 을/를: 친구를 만나요. You don’t need a word for “with”.',
    },
    s: `
저는 {음악을} 자주 들어요.|I often listen to music.|음악를,음악이
주말에 {친구를} 만나요.|I meet friends on the weekend.|친구을,친구가
{책을} 읽어요.|I read a book.|책를,책이
한국 {드라마를} 좋아해요.|I like Korean dramas.|드라마을,드라마가
저는 한국어를 {배워요}.|I’m learning Korean.|배우요,배우어요
보통 집에서 음악을 {들어요}.|I usually listen to music at home.|듣어요,들요
오늘 {가방을} 사요.|I’m buying a bag today.|가방를,가방가`,
    d: { at: 'Coffee with Jihoon. You’re finding out what you have in common.', lines: `
지훈|알렉스 씨는 주말에 보통 뭐 해요?|What do you usually do on weekends?
알렉스|친구를 만나요. 그리고 드라마를 봐요. 지훈 씨는요?|I meet friends. And I watch dramas. You?
지훈|저는 운동을 해요. 음악도 자주 들어요.|I exercise. I listen to music a lot too.
알렉스|무슨 음악을 좋아해요?|What kind of music do you like?
지훈|케이팝을 좋아해요. 알렉스 씨는 요리해요?|I like K-pop. Do you cook?
알렉스|아니요. 음식을 사요. 매일요!|No. I buy food. Every day!
지훈|하하, 그럼 저한테 요리를 배워요!|Haha, then learn cooking from me!` },
    tip: '-도 (“too”) replaces 은/는, 이/가 and 을/를: 음악도 들어요, not 음악을도.',
    say: 'Tell someone two hobbies and one thing you like.|저는 책을 읽어요. 주말에 운동을 해요. 한국 음식을 좋아해요.|I read books. I exercise on weekends. I like Korean food.',
  },
  {
    id: '9', title: 'Places and actions', ko: '카페에서 만나요', can: 'Say where you’re going and where things happen',
    words: `
학교|school|n
회사|company, office|n
카페|café|n
식당|restaurant|n
시장|market|n
공원|park|n
병원|hospital, clinic|n
도서관|library|n
살다|to live|v
걷다|to walk|v|ㄷ irregular: 걸어요
쉬다|to rest|v
같이|together|adv
혼자|alone|adv
하고|and; with|part`,
    g: {
      id: 'eseo', name: '에 vs 에서', gist: 'where you go or are, vs. where you do it',
      body: ['에 is a point: the destination (학교에 가요) or location (집에 있어요).', '에서 is a stage: the place where an action happens. 카페에서 공부해요, 집에서 쉬어요.', '에서 also means “from”: 미국에서 왔어요, “I came from the U.S.”'],
      ex: `시장에 가요.|I’m going to the market.\n시장에서 과일을 사요.|I buy fruit at the market.\n친구하고 공원에서 걸어요.|I walk in the park with a friend.`,
      watch: 'Test: 가다, 오다, 있다, 없다 → 에. Almost every other verb → 에서. 살다 accepts both.',
    },
    s: `
카페{에서} 공부해요.|I study at a café.|에,를
오늘 병원{에} 가요.|I’m going to the clinic today.|에서,을
저는 서울{에서} 살아요.|I live in Seoul.|을,까지
도서관{에서} 책을 읽어요.|I read books at the library.|에,이
친구{하고} 시장에 가요.|I’m going to the market with a friend.|에서,을
주말에 집에서 {쉬어요}.|I rest at home on weekends.|쉬요,셔요
민지는 지금 회사{에} 있어요.|Minji is at the office now.|에서,를`,
    d: { at: 'Making loose plans for Saturday.', lines: `
민지|알렉스 씨는 어디에서 살아요?|Where do you live, Alex?
알렉스|마포에서 살아요. 공원 근처예요.|I live in Mapo. It’s near a park.
민지|좋아요! 주말에 공원에서 걸어요?|Nice! Do you walk in the park on weekends?
알렉스|네, 혼자 걸어요. 그리고 카페에서 쉬어요.|Yes, I walk alone. Then I rest at a café.
민지|그럼 토요일에 같이 시장에 가요!|Then let’s go to the market together on Saturday!
알렉스|좋아요. 어디에서 만나요?|Great. Where shall we meet?
민지|지하철역에서 만나요.|Let’s meet at the subway station.` },
    tip: '같이 가요 literally says “go together”, but it’s the natural way to say “let’s go together”.',
    say: 'Describe a normal day: two places and what you do in each.|저는 회사에 가요. 회사에서 일해요. 그리고 집에서 쉬어요.|I go to the office. I work there. Then I rest at home.',
  },
  {
    id: '10', title: 'Tell the time', ko: '세 시에 만나요', can: 'Give times and days, and set a meeting',
    words: `
시|o’clock|cnt|Takes native numbers: 한 시, 두 시
분|minute|cnt|Takes Sino numbers: 십 분
반|half|n
몇|how many, what (number)|det
언제|when|adv
오전|a.m., morning|n
오후|p.m., afternoon|n
아침|morning; breakfast|n
저녁|evening; dinner|n
내일|tomorrow|n
월요일|Monday|n
금요일|Friday|n
토요일|Saturday|n
일요일|Sunday|n
부터|from (a time)|part
까지|until|part`,
    g: {
      id: 'time', name: 'time + 에', gist: '“at”, “on” and “in” for time',
      body: ['One particle covers them all: 세 시에, 월요일에, 아침에.', 'A clock mixes two number systems. Hours are native (한, 두, 세 … 열두 시); minutes are Sino-Korean (일 이 삼 사 오 육 칠 팔 구 십). 3:10 is 세 시 십 분.', '오늘, 내일, 어제, 지금 and 언제 never take 에.'],
      ex: `몇 시예요?|What time is it?\n오후 두 시 반에 만나요.|Let’s meet at 2:30 p.m.\n아침부터 저녁까지 일해요.|I work from morning until evening.`,
      watch: 'Practice → Numbers runs endless clock drills. Two minutes a day fixes this for good.',
    },
    s: `
{세 시에} 만나요.|Let’s meet at three.|삼 시에,셋 시에
월요일{에} 학교에 가요.|I go to school on Monday.|에서,을
지금 {몇} 시예요?|What time is it now?|뭐,어디
지금 열 시 {십 분}이에요.|It’s 10:10 now.|열 분,십 시
아침{부터} 저녁까지 일해요.|I work from morning until evening.|까지,보다
토요일 오후 두 시 {반에} 만나요.|Let’s meet on Saturday at 2:30 p.m.|반을,반에서
영화는 {언제} 해요?|When is the movie on?|누구,어디`,
    d: { at: 'Picking a time for the movie.', lines: `
지훈|알렉스 씨, 금요일에 시간 있어요?|Alex, are you free on Friday?
알렉스|금요일은 저녁까지 일해요. 토요일은 있어요.|I work until the evening on Friday. I’m free Saturday.
지훈|그럼 토요일에 같이 영화 봐요!|Then let’s see a movie on Saturday!
알렉스|좋아요! 영화가 몇 시에 있어요?|Great! What time is the movie?
지훈|오후 네 시 반에 있어요.|It’s at 4:30 p.m.
알렉스|그럼 네 시에 역 앞에서 만나요.|Then let’s meet at four in front of the station.
지훈|네, 토요일 네 시요!|Okay, Saturday at four!` },
    tip: 'Repeating the key detail with 요, as in “네 시요!”, is how Koreans confirm. Great when you aren’t sure you heard right.',
    say: 'Say what time it is, and what time you eat dinner.|지금 여덟 시 반이에요. 저는 보통 일곱 시에 저녁을 먹어요.|It’s 8:30 now. I usually eat dinner at seven.',
  },
  {
    id: '11', title: 'Shopping and prices', ko: '이거 얼마예요?', can: 'Ask prices, react to them and pay',
    words: `
얼마|how much|n
원|won|cnt
비싸다|to be expensive|adj
싸다|to be cheap|adj
크다|to be big|adj
작다|to be small|adj
예쁘다|to be pretty|adj
많다|to be many, a lot|adj
옷|clothes|n
신발|shoes|n
카드|card|n
현금|cash|n
너무|too, so|adv
좀|a little; softens a request|adv
천|thousand|num
만|ten thousand|num`,
    g: {
      id: 'adj', name: 'Adjectives are verbs', gist: '비싸다 is “to be expensive”',
      body: ['Korean adjectives conjugate just like verbs: 비싸다 → 비싸요, 작다 → 작아요, 많다 → 많아요. No “to be” is needed.', 'Stems ending in ㅡ lose it: 크다 → 커요, 예쁘다 → 예뻐요, 바쁘다 → 바빠요.', 'Prices use Sino-Korean numbers grouped by 만 (10,000). 15,000 is 만 오천, 23,000 is 이만 삼천.'],
      ex: `이거 얼마예요?|How much is this?\n만 오천 원이에요.|It’s 15,000 won.\n너무 비싸요!|It’s too expensive!`,
      watch: '너무 literally means “too much”, but people say it for “so” in a good way as well: 너무 예뻐요!',
    },
    s: `
이 신발은 {얼마예요}?|How much are these shoes?|몇예요,뭐 원이에요
이 옷은 너무 {비싸요}.|These clothes are too expensive.|비싸예요,비싸이에요
가방이 정말 {예뻐요}.|The bag is really pretty.|예쁘요,예쁘어요
신발이 좀 {커요}.|The shoes are a bit big.|크요,크어요
{만 오천} 원이에요.|It’s 15,000 won.|열다섯 천,십오 백
시장에 사람이 {많아요}.|There are a lot of people at the market.|많어요,많이에요
카드 {있어요}? 현금은 없어요.|Do you have a card? I have no cash.|이에요,아니에요`,
    d: { at: 'Saturday at Gwangjang Market with Minji.', lines: `
알렉스|안녕하세요. 이 가방 얼마예요?|Hello. How much is this bag?
주인|삼만 오천 원이에요. 예뻐요!|35,000 won. It’s pretty!
알렉스|예뻐요. 근데 좀 비싸요.|It is. But it’s a bit expensive.
주인|그럼 삼만 원! 싸요, 싸요.|Then 30,000! That’s cheap, cheap.
민지|좋아요, 알렉스 씨! 가방이 커요. 그리고 예뻐요.|Nice, Alex! It’s big. And it’s pretty.
알렉스|네, 이거 주세요. 카드 돼요?|Okay, I’ll take it. Do you take cards?
주인|아, 현금만 돼요.|Ah, cash only.` },
    tip: 'Haggling is for traditional markets, not shops with price tags. 좀 깎아 주세요, “cut the price a little, please”, said with a smile works.',
    say: 'You’re shopping. Ask a price, react to it, then buy it or not.|이 옷 얼마예요? 와, 너무 비싸요. 저 신발은 얼마예요? 좋아요, 주세요.|How much are these clothes? Wow, too expensive. How much are those shoes? Great, I’ll take them.',
  },
  {
    id: '12', title: 'What happened yesterday', ko: '어제 뭐 했어요?', can: 'Talk about the past',
    words: `
어제|yesterday|n
지난주|last week|n
재미있다|to be fun, interesting|adj
재미없다|to be boring|adj
맛있다|to be delicious|adj
좋다|to be good|adj
바쁘다|to be busy|adj
피곤하다|to be tired|adj
늦게|late|adv
일찍|early|adv
일어나다|to get up|v
전화하다|to phone, call|v
사진|photo|n
찍다|to take (a photo)|v
왜|why|adv`,
    g: {
      id: 'past', name: '-았어요 / 었어요', gist: 'the past tense',
      body: ['Take the 아요/어요 form, drop 요, slip ㅆ underneath and add 어요: 가요 → 갔어요, 먹어요 → 먹었어요, 해요 → 했어요.', 'It works for adjectives too: 좋았어요, 바빴어요, 맛있었어요.', 'For nouns: 이었어요 after a consonant, 였어요 after a vowel. 학생이었어요, 친구였어요.'],
      ex: `어제 친구를 만났어요.|I met a friend yesterday.\n영화가 재미있었어요.|The movie was fun.\n주말에 뭐 했어요?|What did you do on the weekend?`,
      watch: 'If you know the 요 form, you already know the past. Practice them as a pair.',
    },
    s: `
어제 영화를 {봤어요}.|I watched a movie yesterday.|봐요,보았요
어제 뭐 {했어요}?|What did you do yesterday?|해요,하었어요
음식이 정말 {맛있었어요}.|The food was really delicious.|맛있어요,맛있았어요
지난주에 너무 {바빴어요}.|I was so busy last week.|바빠요,바쁘았어요
오늘 일찍 {일어났어요}.|I got up early today.|일어나었어요,일어났요
친구하고 사진을 {찍었어요}.|I took photos with a friend.|찍았어요,찍었요
왜 {전화했어요}?|Why did you call?|전화하았어요,전화예요`,
    d: { at: 'Monday morning. Jihoon asks about your weekend.', lines: `
지훈|알렉스 씨, 주말에 뭐 했어요?|Alex, what did you do on the weekend?
알렉스|민지 씨하고 시장에 갔어요. 정말 재미있었어요.|I went to the market with Minji. It was really fun.
지훈|뭐 샀어요?|What did you buy?
알렉스|가방을 샀어요. 그리고 빈대떡을 먹었어요.|I bought a bag. And we ate bindaetteok.
지훈|맛있었어요?|Was it good?
알렉스|네, 너무 맛있었어요! 사진도 많이 찍었어요. 지훈 씨는요?|Yes, so good! I took lots of photos too. You?
지훈|저는 일요일까지 일했어요. 너무 피곤해요.|I worked through Sunday. I’m so tired.` },
    tip: '수고했어요 (“you worked hard”) is the kind thing to say when someone tells you they’ve been working.',
    say: 'Tell the story of yesterday in three sentences.|어제 일찍 일어났어요. 친구를 만났어요. 그리고 같이 저녁을 먹었어요.|I got up early yesterday. I met a friend. And we had dinner together.',
  },
];
