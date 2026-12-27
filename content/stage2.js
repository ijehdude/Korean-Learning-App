// Stage 2 · Everyday life (A1 → A2)
export default [
  {
    id: '13', title: 'Don’t and can’t', ko: '못 가요', can: 'Turn things down without sounding cold',
    words: `
안|not (choice or fact)|adv
못|can’t, not able to|adv
술|alcohol|n
고기|meat|n
채소|vegetables|n
맵다|to be spicy|adj|ㅂ irregular: 매워요
미안해요|I’m sorry|exp
죄송합니다|I’m very sorry (formal)|exp
괜찮다|to be okay, fine|adj
약속|plans, appointment; promise|n
이번 주|this week|n
다음|next|n
아직|(not) yet, still|adv
별로|not particularly|adv`,
    g: {
      id: 'neg', name: '안 and 못', gist: 'won’t / don’t vs. can’t',
      body: ['Put 안 in front of the verb for plain “not”: 안 가요, 안 매워요. Put 못 there when something stops you: 못 가요, “I can’t make it”.', 'With noun + 하다 verbs, split them: 공부 안 해요, 운동 못 해요. (좋아하다 isn’t split: 안 좋아해요.)', 'There’s a longer version with the same meaning: 가지 않아요, 가지 못해요. It sounds a little softer and more written.'],
      ex: `저는 고기를 안 먹어요.|I don’t eat meat.\n오늘은 못 가요. 미안해요.|I can’t go today. Sorry.\n별로 안 매워요.|It’s not very spicy.`,
      watch: 'Refusing an invitation with 안 가요 sounds like “I don’t want to”. Choose 못 가요.',
    },
    s: `
저는 술을 {안 마셔요}.|I don’t drink alcohol.|마셔 안요,못이 마셔요
미안해요. 오늘은 {못 가요}.|Sorry. I can’t go today.|없 가요,아니 가요
이 음식은 {안 매워요}.|This food isn’t spicy.|안 매어요,매워 안요
어제 공부 {안 했어요}.|I didn’t study yesterday.|아니 했어요,없었어요
아직 저녁을 못 {먹었어요}.|I haven’t been able to eat dinner yet.|먹어었요,먹요
저는 채소를 별로 안 {좋아해요}.|I don’t really like vegetables.|좋아요해,좋아이에요
이번 주는 약속이 {있어요}. 못 만나요.|I have plans this week. I can’t meet.|이에요,해요`,
    d: { at: 'Your coworker Sua invites you to a team dinner.', lines: `
수아|알렉스 씨, 오늘 저녁에 같이 고기 먹어요!|Alex, let’s go eat meat together tonight!
알렉스|미안해요, 오늘은 못 가요. 약속이 있어요.|Sorry, I can’t go today. I have plans.
수아|아, 괜찮아요. 그럼 다음 주는요?|Ah, that’s okay. How about next week?
알렉스|다음 주는 좋아요! 근데 저는 술을 안 마셔요.|Next week is good! But I don’t drink.
수아|괜찮아요. 저도 별로 안 좋아해요. 매운 음식은요?|That’s fine. I don’t like it much either. How about spicy food?
알렉스|매운 음식은 진짜 좋아해요!|I really love spicy food!` },
    tip: 'Koreans rarely say a flat “no” to an invitation. 미안해요 + a reason + “다음에” (next time) keeps the door open.',
    say: 'A friend invites you out tonight. Decline kindly and suggest another time.|미안해요. 오늘은 약속이 있어요. 못 가요. 다음 주는 어때요?|Sorry. I have plans today. I can’t go. How about next week?',
  },
  {
    id: '14', title: 'What you want', ko: '한국에 살고 싶어요', can: 'Say what you want to do and ask others',
    words: `
싶다|to want to (after -고)|adj
여행|travel, trip|n
바다|sea, beach|n
산|mountain|n
제주도|Jeju Island|n
부산|Busan|n
비행기|airplane|n
기차|train|n
맛집|famous good restaurant|n
타다|to ride, take|v
구경하다|to look around, sightsee|v
정말|really, truly|adv
꼭|definitely, without fail|adv
언젠가|someday|adv`,
    g: {
      id: 'gosipda', name: '-고 싶어요', gist: 'want to do',
      body: ['Attach 고 싶어요 to any verb stem. There’s nothing to change: 가고 싶어요, 먹고 싶어요, 배우고 싶어요.', 'It’s for wanting to do something. For wanting a thing, add a verb: 커피 마시고 싶어요 “I want (to drink) coffee.”', 'Past and negative are easy: 가고 싶었어요, 안 가고 싶어요.'],
      ex: `제주도에 가고 싶어요.|I want to go to Jeju.\n뭐 먹고 싶어요?|What do you want to eat?\n한국어를 잘하고 싶어요.|I want to be good at Korean.`,
      watch: 'For someone else’s wishes, use -고 싶어 해요: 민지는 부산에 가고 싶어 해요.',
    },
    s: `
제주도에 {가고} 싶어요.|I want to go to Jeju Island.|가서,가는
뭐 {먹고 싶어요}?|What do you want to eat?|먹어 싶어요,먹 싶어요
바다를 {보고} 싶어요.|I want to see the sea.|봐고,보는
언젠가 한국에서 {살고 싶어요}.|I want to live in Korea someday.|살아 싶어요,사고 싶어요
기차를 {타고} 싶어요.|I want to take the train.|타서,탄
어제 집에서 {쉬고} 싶었어요.|I wanted to rest at home yesterday.|쉬어,쉬는
맛집에 꼭 {가고 싶어요}.|I definitely want to go to a famous restaurant.|가 싶어요,가요 싶어요`,
    d: { at: 'Minji spreads a map of Korea on the table.', lines: `
민지|알렉스 씨, 한국에서 어디에 가고 싶어요?|Alex, where do you want to go in Korea?
알렉스|부산에 가고 싶어요. 바다를 보고 싶어요.|I want to go to Busan. I want to see the sea.
민지|부산 좋아요! 거기 맛집이 많아요. 뭐 먹고 싶어요?|Busan’s great! Lots of good restaurants there. What do you want to eat?
알렉스|생선회를 먹고 싶어요. 그리고 기차도 타고 싶어요.|I want to eat raw fish. And I want to take the train.
민지|저는 제주도에 가고 싶어요. 산을 좋아해요.|I want to go to Jeju. I like mountains.
알렉스|그럼 부산하고 제주도, 다 가요!|Then let’s do Busan and Jeju, both!` },
    tip: '보고 싶어요 literally means “I want to see (you)”. It’s how you say “I miss you”.',
    say: 'Name one place you want to go and two things you want to do there.|저는 부산에 가고 싶어요. 바다를 보고 싶어요. 그리고 맛집에 가고 싶어요.|I want to go to Busan. I want to see the sea. And I want to go to a good restaurant.',
  },
  {
    id: '15', title: 'Plans and predictions', ko: '내일 뭐 할 거예요?', can: 'Talk about the future',
    words: `
계획|plan|n
방학|school vacation|n
휴가|time off, vacation|n
호텔|hotel|n
예약하다|to reserve, book|v
출발하다|to depart|v
도착하다|to arrive|v
준비하다|to prepare|v
빨리|quickly|adv
아마|probably, maybe|adv
비|rain|n
가족|family|n
다음 달|next month|n
올해|this year|n
내년|next year|n`,
    g: {
      id: 'future', name: '-(으)ㄹ 거예요', gist: 'going to, will, probably',
      body: ['After a vowel, slide ㄹ under it: 가다 → 갈 거예요. After a consonant add 을: 먹다 → 먹을 거예요. Stems in ㄹ just add 거예요: 살다 → 살 거예요.', 'With “I” it’s a plan. About other people or things it’s often a guess: 비가 올 거예요, “it’ll probably rain”.', 'For something fixed and near, Koreans happily use the present: 내일 가요.'],
      ex: `내일 친구를 만날 거예요.|I’m going to meet a friend tomorrow.\n아마 괜찮을 거예요.|It’ll probably be fine.\n주말에 뭐 할 거예요?|What are you going to do this weekend?`,
      watch: 'It’s written 거예요 but pronounced 꺼예요.',
    },
    s: `
내일 부산에 {갈 거예요}.|I’m going to go to Busan tomorrow.|가을 거예요,갔을 거예요
다음 달에 뭐 {할 거예요}?|What are you going to do next month?|하을 거예요,했 거예요
호텔을 {예약할 거예요}.|I’m going to book a hotel.|예약하을 거예요,예약해 거예요
기차에서 책을 {읽을 거예요}.|I’m going to read a book on the train.|읽 거예요,일글 거예요
내일은 아마 비가 {올 거예요}.|It’ll probably rain tomorrow.|오을 거예요,왔 거예요
우리 가족은 내년에 한국에 {올} 거예요.|My family is going to come to Korea next year.|오는,와서
저는 올해 한국에서 {살 거예요}.|I’m going to live in Korea this year.|살을 거예요,사을 거예요`,
    d: { at: 'The Busan trip is getting real.', lines: `
민지|알렉스 씨, 휴가에 뭐 할 거예요?|Alex, what are you going to do on your time off?
알렉스|부산에 갈 거예요! 금요일에 출발할 거예요.|I’m going to Busan! I’ll leave on Friday.
민지|기차 탈 거예요?|Are you taking the train?
알렉스|네, 기차를 탈 거예요. 세 시간 걸려요.|Yes, the train. It takes three hours.
민지|호텔은 예약했어요?|Did you book a hotel?
알렉스|아직이요. 오늘 밤에 예약할 거예요.|Not yet. I’m going to book tonight.
민지|빨리 해요! 주말에는 사람이 많을 거예요.|Do it quickly! There’ll be a lot of people on the weekend.` },
    tip: '우리 (“our”) is used where English says “my”: 우리 가족, 우리 집, 우리 엄마. It’s warmer than 제.',
    say: 'Describe your plan for next weekend in three sentences.|다음 주말에 친구를 만날 거예요. 같이 영화를 볼 거예요. 그리고 맛집에 갈 거예요.|I’m going to meet a friend next weekend. We’ll watch a movie. And we’ll go to a good restaurant.',
  },
  {
    id: '16', title: 'Getting around', ko: '지하철로 가요', can: 'Ask how to get somewhere and how long it takes',
    words: `
버스|bus|n
지하철|subway|n
택시|taxi|n
역|station|n
출구|exit|n
어떻게|how|adv
얼마나|how much, how long|adv
걸리다|to take (time)|v
멀다|to be far|adj
가깝다|to be close|adj|ㅂ irregular: 가까워요
갈아타다|to transfer, change (lines)|v
내리다|to get off|v
호선|(subway) line number|cnt
번|number …; … times|cnt
길|road, way|n`,
    g: {
      id: 'ro', name: '-(으)로', gist: 'by, with, toward',
      body: ['After a vowel or ㄹ use 로, otherwise 으로: 버스로, 지하철로, 손으로.', 'Three jobs, one idea of “by way of”. Transport: 택시로 가요. Tool or language: 한국어로 말해요. Direction: 오른쪽으로 가요.', '얼마나 걸려요? asks how long: 서울에서 부산까지 얼마나 걸려요?'],
      ex: `회사에 버스로 가요.|I go to work by bus.\n한국어로 뭐예요?|What is it in Korean?\n여기서 얼마나 걸려요?|How long does it take from here?`,
      watch: 'On foot isn’t 발로. It’s 걸어서: 걸어서 십 분 걸려요.',
    },
    s: `
저는 회사에 {지하철로} 가요.|I go to work by subway.|지하철으로,지하철에서
이거는 {한국어로} 뭐예요?|What is this in Korean?|한국어에,한국어를
역까지 {어떻게} 가요?|How do I get to the station?|얼마나,누구
서울에서 부산까지 {얼마나} 걸려요?|How long does it take from Seoul to Busan?|얼마예요,몇
2호선으로 {갈아타요}.|Transfer to line 2.|갈아가요,내려요에
여기에서 집까지 {멀어요}?|Is it far from here to your house?|머워요,멀아요
3번 출구{로} 나가요.|Go out through exit 3.|으로,를`,
    d: { at: 'Asking a stranger on the platform.', lines: `
알렉스|실례합니다. 서울역에 어떻게 가요?|Excuse me. How do I get to Seoul Station?
행인|4호선으로 갈아타요. 멀지 않아요.|Transfer to line 4. It’s not far.
알렉스|얼마나 걸려요?|How long does it take?
행인|지하철로 이십 분쯤 걸려요.|About twenty minutes by subway.
알렉스|버스는 어때요?|How about the bus?
행인|버스는 길이 막혀요. 지하철이 빨라요.|The bus gets stuck in traffic. The subway is faster.
알렉스|감사합니다! 몇 번 출구로 나가요?|Thank you! Which exit do I take?
행인|1번 출구로 나가요.|Go out through exit 1.` },
    tip: 'Download Naver Map or KakaoMap. Google Maps has limited walking and driving directions in Korea.',
    say: 'Explain how you get to work or school, and how long it takes.|저는 회사에 버스로 가요. 집에서 회사까지 삼십 분 걸려요.|I go to work by bus. It takes thirty minutes from home to the office.',
  },
  {
    id: '17', title: 'Directions and polite requests', ko: '오른쪽으로 가세요', can: 'Follow directions and give them',
    words: `
오른쪽|right side|n
왼쪽|left side|n
쭉|straight ahead|adv
돌다|to turn|v
건너다|to cross|v
횡단보도|crosswalk|n
신호등|traffic light|n
사거리|intersection|n
건물|building|n
층|floor|cnt
들어가다|to go in|v
나가다|to go out|v
조심하다|to be careful|v
계단|stairs|n`,
    g: {
      id: 'seyo', name: '-(으)세요 · -지 마세요', gist: 'please do, please don’t',
      body: ['After a vowel add 세요, after a consonant 으세요: 가세요, 앉으세요, 읽으세요. ㄹ drops: 돌다 → 도세요.', 'The opposite is stem + 지 마세요: 가지 마세요, 걱정하지 마세요 “don’t worry”.', 'As a question it’s respectful present tense: 어디 가세요? “Where are you going?” (polite).'],
      ex: `여기 앉으세요.|Please sit here.\n왼쪽으로 가세요.|Go left.\n걱정하지 마세요.|Don’t worry.`,
      watch: 'Never use -세요 about yourself. 저는 가세요 is wrong; say 저는 가요.',
    },
    s: `
오른쪽으로 {가세요}.|Go to the right.|가으세요,가서요
여기 {앉으세요}.|Please sit here.|앉세요,앉어세요
쭉 {가세요}. 은행이 있어요.|Go straight. There’s a bank.|갈세요,가지 세요
사진을 찍지 {마세요}.|Please don’t take photos.|안 하세요,못 하세요
횡단보도를 {건너세요}.|Cross at the crosswalk.|건너으세요,건넌세요
사거리에서 왼쪽으로 {도세요}.|Turn left at the intersection.|돌으세요,돌세요
계단을 {조심하세요}.|Watch out for the stairs.|조심해세요,조심세요`,
    d: { at: 'Lost in Bukchon with one bar of signal.', lines: `
알렉스|저기요, 길을 잃었어요. 박물관이 어디예요?|Excuse me, I’m lost. Where’s the museum?
할머니|박물관이요? 쭉 가세요. 사거리가 있어요.|The museum? Go straight. There’s an intersection.
알렉스|사거리에서 오른쪽이요?|Right at the intersection?
할머니|아니요, 왼쪽으로 도세요. 그리고 횡단보도를 건너세요.|No, turn left. Then cross at the crosswalk.
알렉스|네, 왼쪽! 멀어요?|Okay, left! Is it far?
할머니|안 멀어요. 걱정하지 마세요. 오 분 걸려요.|It’s not far. Don’t worry. It takes five minutes.
알렉스|감사합니다! 안녕히 계세요.|Thank you! Goodbye.` },
    tip: 'Two goodbyes: 안녕히 가세요 to the person leaving (“go in peace”), 안녕히 계세요 to the person staying.',
    say: 'Direct someone from the nearest station to your home.|역에서 쭉 가세요. 사거리에서 오른쪽으로 도세요. 편의점 옆 건물이에요.|Go straight from the station. Turn right at the intersection. It’s the building next to the convenience store.',
  },
  {
    id: '18', title: 'Asking for help', ko: '도와주세요', can: 'Ask people to do things for you',
    words: `
도와주다|to help (someone)|v
말하다|to speak, say|v
천천히|slowly|adv
다시|again|adv
한번|once; (give it) a try|adv
기다리다|to wait|v
잠깐만요|just a moment|exp
보여 주다|to show|v
가르치다|to teach|v
쓰다|to write; to use|v
번호|number|n
주소|address|n
질문|question|n
이해하다|to understand|v
모르다|to not know|v|르 irregular: 몰라요`,
    g: {
      id: 'juseyo', name: '-아/어 주세요', gist: 'please do it for me',
      body: ['Take the 아/어 form (the 요 form without 요) and add 주세요: 말해 주세요, 기다려 주세요, 써 주세요.', '주다 is “to give”, so you’re asking for the action as a favor. That’s why it’s gentler than -(으)세요, which is closer to an instruction.', 'Softer still: 좀. 천천히 좀 말해 주세요.'],
      ex: `다시 한번 말해 주세요.|Please say that once more.\n여기에 써 주세요.|Please write it here.\n잠깐만 기다려 주세요.|Please wait a moment.`,
      watch: 'Offering to do it for them? Use -아/어 줄게요: 제가 해 줄게요, “I’ll do it for you.”',
    },
    s: `
천천히 {말해} 주세요.|Please speak slowly.|말하,말하고
다시 한번 {말해 주세요}.|Please say that again.|말하세 주세요,말해 해요
여기에 주소를 {써} 주세요.|Please write the address here.|쓰,쓰고
잠깐만 {기다려 주세요}.|Please wait a moment.|기다리 주세요,기다린 주세요
메뉴를 {보여} 주세요.|Please show me the menu.|보,봐서
저 좀 {도와주세요}.|Please help me.|도우주세요,돕주세요
한국어를 {가르쳐} 주세요.|Please teach me Korean.|가르치,가르쳐서`,
    d: { at: 'On the phone with a delivery driver.', lines: `
기사|여보세요? 주소가 어디예요?|Hello? What’s the address?
알렉스|죄송합니다. 잘 이해 못 했어요. 천천히 말해 주세요.|Sorry. I didn’t quite understand. Please speak slowly.
기사|아, 네. 집 주소요. 주소를 말해 주세요.|Oh, okay. Your home address. Please tell me the address.
알렉스|아, 주소! 잠깐만 기다려 주세요. 마포구…|Ah, the address! Just a moment, please. Mapo-gu…
기사|네, 네. 몇 층이에요?|Yes, okay. Which floor?
알렉스|삼 층이에요. 문 앞에 놓아 주세요.|Third floor. Please leave it in front of the door.
기사|네, 알겠습니다.|Okay, got it.` },
    tip: 'Three sentences that keep any conversation in Korean: 천천히 말해 주세요. 다시 한번 말해 주세요. ○○이/가 무슨 뜻이에요? (“What does ○○ mean?”)',
    say: 'You didn’t catch what someone said. Ask them to repeat it, slowly, and to write it down.|죄송합니다. 다시 한번 천천히 말해 주세요. 그리고 여기에 써 주세요.|Sorry. Please say it again slowly. And please write it here.',
  },
  {
    id: '19', title: 'First this, then that', ko: '밥을 먹고 커피를 마셔요', can: 'Link actions and descriptions into longer sentences',
    words: `
씻다|to wash|v
샤워하다|to shower|v
입다|to wear, put on|v
청소하다|to clean|v
빨래|laundry|n
끝나다|to end, finish|v
시작하다|to start|v
돌아오다|to come back|v
친절하다|to be kind|adj
조용하다|to be quiet|adj
깨끗하다|to be clean|adj
똑똑하다|to be smart|adj
방|room|n
먼저|first|adv`,
    g: {
      id: 'go', name: '-고', gist: 'and / and then',
      body: ['Drop it onto any stem: 먹고, 가고, 좋고. Only the last verb carries tense and politeness.', 'With actions it means “and then”: 씻고 자요. With descriptions it simply adds: 방이 크고 깨끗해요.', '그리고 starts a new sentence; -고 joins them. Moving from 그리고 to -고 is one of the quickest ways to sound more fluent.'],
      ex: `아침을 먹고 회사에 가요.|I eat breakfast and go to work.\n이 방은 크고 깨끗해요.|This room is big and clean.\n숙제를 하고 잤어요.|I did my homework and went to bed.`,
      watch: 'Don’t put the past in the middle: 먹고 갔어요, not 먹었고 갔어요, for a simple sequence.',
    },
    s: `
밥을 {먹고} 커피를 마셔요.|I eat and then drink coffee.|먹어고,먹는
이 방은 {크고} 깨끗해요.|This room is big and clean.|커고,큰고
민지는 친절하고 {똑똑해요}.|Minji is kind and smart.|똑똑이에요,똑똑하요
보통 {씻고} 자요.|I usually wash up and go to sleep.|씻어서고,씻지
일이 {끝나고} 친구를 만났어요.|Work finished and I met a friend.|끝나는고,끝나면서고
먼저 {청소하고} 쉴 거예요.|I’m going to clean first and then rest.|청소해고,청소고
옷을 {입고} 나갔어요.|I got dressed and went out.|입어고,입은`,
    d: { at: 'Jihoon can’t believe your morning routine.', lines: `
지훈|알렉스 씨는 보통 몇 시에 일어나요?|What time do you usually get up?
알렉스|여섯 시에 일어나요. 운동하고 샤워해요.|I get up at six. I exercise and shower.
지훈|여섯 시요? 그리고 뭐 해요?|Six? And then?
알렉스|아침을 먹고 한국어를 공부해요.|I eat breakfast and study Korean.
지훈|와, 대단해요. 저는 열 시에 일어나요. 커피만 마시고 바로 나가요.|Wow, amazing. I get up at ten. I just drink coffee and head straight out.
알렉스|그럼 청소는 언제 해요?|Then when do you clean?
지훈|음… 제 방은 작고 조용해요. 깨끗하지 않아요!|Um… my room is small and quiet. Not clean!` },
    tip: 'In Korea you wash before bed and shoes always come off at the door. 신발을 벗으세요 means “please take off your shoes”.',
    say: 'Describe your morning in one long sentence using -고 at least twice.|저는 보통 샤워하고 아침을 먹고 회사에 가요.|I usually shower, eat breakfast and go to work.',
  },
  {
    id: '20', title: 'Weather and “but”', ko: '춥지만 좋아요', can: 'Chat about the weather and contrast two ideas',
    words: `
날씨|weather|n
덥다|to be hot (weather)|adj|ㅂ irregular: 더워요
춥다|to be cold (weather)|adj|ㅂ irregular: 추워요
따뜻하다|to be warm|adj
시원하다|to be cool, refreshing|adj
눈|snow; eye|n
바람|wind|n
봄|spring|n
여름|summer|n
가을|autumn|n
겨울|winter|n
어렵다|to be difficult|adj|ㅂ irregular: 어려워요
쉽다|to be easy|adj|ㅂ irregular: 쉬워요
하지만|but, however|conj
불다|to blow|v`,
    g: {
      id: 'jiman', name: '-지만 and ㅂ irregulars', gist: '“but”, plus verbs that swap ㅂ for 우',
      body: ['Stem + 지만 = “…, but”: 비싸지만 맛있어요. It accepts the past too: 추웠지만 재미있었어요.', 'Many ㅂ stems change ㅂ to 우 before a vowel: 덥다 → 더워요, 춥다 → 추워요, 어렵다 → 어려워요, 맵다 → 매워요. Before a consonant nothing happens: 덥지만, 춥고.', 'Exceptions that stay regular: 입다, 잡다, 좁다 → 입어요, 잡아요, 좁아요.'],
      ex: `한국어는 어렵지만 재미있어요.|Korean is hard but fun.\n오늘은 너무 더워요.|It’s so hot today.\n비가 왔지만 갔어요.|It rained, but I went.`,
      watch: '덥다/춥다 are for air temperature. For a hot drink or cold water use 뜨겁다/차갑다.',
    },
    s: `
한국어는 {어렵지만} 재미있어요.|Korean is difficult but fun.|어려워지만,어렵은만
오늘은 너무 {더워요}.|It’s so hot today.|덥어요,더우요
겨울은 {춥고} 눈이 와요.|Winter is cold and it snows.|추워고,추우고
비싸지만 {맛있어요}.|It’s expensive but delicious.|맛있지만요,맛이에요
비가 {왔지만} 재미있었어요.|It rained, but it was fun.|와지만,오었지만
봄은 {따뜻하고} 바람이 불어요.|Spring is warm and windy.|따뜻해고,따뜻이고
이 책은 {쉬워요}.|This book is easy.|쉽어요,쉬어요`,
    d: { at: 'First snow of the year.', lines: `
민지|알렉스 씨, 밖에 눈이 와요!|Alex, it’s snowing outside!
알렉스|와, 예뻐요! 하지만 너무 추워요.|Wow, it’s pretty! But it’s so cold.
민지|미국 날씨는 어때요?|What’s the weather like in the U.S.?
알렉스|우리 동네는 겨울에도 따뜻해요. 눈이 안 와요.|My town is warm even in winter. It doesn’t snow.
민지|진짜요? 저는 여름보다 겨울을 더 좋아해요.|Really? I like winter better than summer.
알렉스|저는 가을이 좋아요. 시원하고 하늘이 예뻐요.|I like autumn. It’s cool and the sky is pretty.
민지|맞아요. 겨울은 춥지만 붕어빵이 있어요!|True. Winter is cold, but there’s bungeoppang!` },
    tip: 'First snow (첫눈) is romantic in Korea: couples try to meet, and people make wishes.',
    say: 'Describe today’s weather and compare it with a season you like.|오늘은 춥지만 시원해요. 저는 봄을 좋아해요. 따뜻하고 예뻐요.|It’s cold but refreshing today. I like spring. It’s warm and pretty.',
  },
  {
    id: '21', title: 'Giving reasons', ko: '바빠서 못 갔어요', can: 'Explain why',
    words: `
그래서|so, therefore|conj
아프다|to hurt, be sick|adj
감기|a cold|n
머리|head; hair|n
배|stomach; boat; pear|n
배고프다|to be hungry|adj
목마르다|to be thirsty|adj
늦다|to be late|v
일|work; matter|n
시험|exam|n
숙제|homework|n
졸리다|to be sleepy|adj
걱정하다|to worry|v
기분|mood, feeling|n
때문에|because of (noun)|part`,
    g: {
      id: 'aseo', name: '-아서 / 어서', gist: 'so, because; and then',
      body: ['Take the 아/어 form and add 서: 바빠서, 먹어서, 해서. The reason always comes first: 바빠서 못 갔어요, “I was busy, so I couldn’t go.”', 'Never put past tense before 서: 아파서 쉬었어요, not 아팠어서. The last verb sets the time.', 'It also chains tightly linked actions: 친구를 만나서 영화를 봤어요, “I met a friend and (with them) saw a movie.”'],
      ex: `배고파서 빵을 먹었어요.|I was hungry, so I ate some bread.\n늦어서 죄송합니다.|I’m sorry I’m late.\n감기 때문에 못 갔어요.|I couldn’t go because of a cold.`,
      watch: '-아서 can’t lead into a command or suggestion. For “it’s cold, so wear a coat” you’ll need -(으)니까, lesson 39.',
    },
    s: `
{바빠서} 못 갔어요.|I was busy, so I couldn’t go.|바쁘서,바빴어서
{늦어서} 죄송합니다.|I’m sorry I’m late.|늦서,늦었어서
머리가 {아파서} 쉬었어요.|My head hurt, so I rested.|아프서,아팠서
{배고파서} 라면을 먹었어요.|I was hungry, so I ate ramyeon.|배고프어서,배고팠서
감기 {때문에} 회사에 못 갔어요.|I couldn’t go to work because of a cold.|에서,까지
친구를 {만나서} 커피를 마셨어요.|I met a friend and we had coffee.|만났서,만난서
시험이 {있어서} 오늘 바빠요.|I have an exam, so I’m busy today.|있서,이어서`,
    d: { at: 'You missed Korean class. Minji checks in.', lines: `
민지|알렉스 씨, 어제 왜 안 왔어요?|Alex, why didn’t you come yesterday?
알렉스|미안해요. 아파서 못 갔어요.|Sorry. I was sick, so I couldn’t go.
민지|아이고, 지금은 괜찮아요?|Oh no, are you okay now?
알렉스|네, 푹 자서 괜찮아요. 근데 좀 배고파요.|Yes, I slept well, so I’m fine. But I’m a bit hungry.
민지|그럼 죽을 먹어요. 제가 사 줄게요!|Then have some porridge. I’ll buy it for you!
알렉스|정말요? 고마워요. 기분이 좋아서 이제 안 아파요!|Really? Thanks. I’m so happy I’m not sick anymore!` },
    tip: '죽 (rice porridge) is what Koreans eat when they’re ill. Bringing someone 죽 says “get well soon”.',
    say: 'Explain why you didn’t do something you planned to do.|어제 너무 피곤해서 운동을 못 했어요. 그래서 오늘 할 거예요.|I was too tired yesterday, so I couldn’t exercise. So I’ll do it today.',
  },
  {
    id: '22', title: 'Family and respect', ko: '할머니께서 계세요', can: 'Talk about family, with the respect Korean expects',
    words: `
우리|we; our, my|pron
부모님|parents|n
어머니|mother|n
아버지|father|n
엄마|mom|n
아빠|dad|n
할머니|grandmother|n
할아버지|grandfather|n
형|older brother (of a man)|n
누나|older sister (of a man)|n
아이|child|n
계시다|to be, stay (honorific)|v
드시다|to eat, drink (honorific)|v
주무시다|to sleep (honorific)|v
연세|age (honorific)|n
살|years old|cnt`,
    g: {
      id: 'honorific', name: '-(으)시-', gist: 'raising the person you’re talking about',
      body: ['Add 시 (으시 after a consonant) between stem and ending when the subject deserves respect: 가다 → 가시다 → 가세요, 가셨어요.', 'A few everyday verbs have their own respectful twins: 먹다 → 드시다, 자다 → 주무시다, 있다 → 계시다.', 'Politeness (요) is about who you’re talking to. Respect (시) is about who you’re talking about. 할머니가 가셨어 is casual to your friend yet respectful to Grandma.'],
      ex: `할머니는 집에 계세요.|Grandmother is at home.\n아버지는 회사원이세요.|My father is an office worker.\n식사하셨어요?|Have you eaten? (respectful)`,
      watch: 'Never use 시 for yourself. 저는 가셨어요 makes people laugh.',
    },
    s: `
할머니는 집에 {계세요}.|Grandmother is at home.|있세요,이세요
아버지는 회사에 {가셨어요}.|Father went to work.|가시었요,가셔어요
어머니는 {선생님이세요}.|My mother is a teacher.|선생님세요,선생님계세요
할아버지, 많이 {드세요}.|Please eat a lot, Grandfather.|먹세요,드시요
부모님은 지금 {주무세요}.|My parents are sleeping now.|자으세요,주무요
동생은 스무 {살}이에요.|My younger sibling is twenty years old.|시,명
할머니는 연세가 {많으세요}.|Grandmother is advanced in years.|많세요,많아세요`,
    d: { at: 'Dinner at Minji’s family home. Best behavior.', lines: `
민지|엄마, 아빠, 제 친구 알렉스 씨예요.|Mom, Dad, this is my friend Alex.
알렉스|안녕하세요. 처음 뵙겠습니다.|Hello. Pleased to meet you.
어머니|어서 와요. 많이 드세요!|Welcome. Please eat a lot!
알렉스|감사합니다. 잘 먹겠습니다. 할머니는 안 계세요?|Thank you. I’ll enjoy the meal. Is Grandmother not here?
민지|할머니는 방에서 주무세요.|Grandma is sleeping in her room.
아버지|알렉스 씨 부모님은 미국에 계세요?|Are your parents in the U.S., Alex?
알렉스|네, 어머니는 의사세요. 아버지는 요리를 좋아하세요.|Yes, my mother is a doctor. My father likes cooking.` },
    tip: 'Before eating say 잘 먹겠습니다, afterwards 잘 먹었습니다. Wait for the oldest person to lift their spoon first.',
    say: 'Describe two family members and what they do, respectfully.|우리 어머니는 선생님이세요. 아버지는 매일 운동하세요.|My mother is a teacher. My father exercises every day.',
  },
  {
    id: '23', title: 'Making plans together', ko: '같이 갈까요?', can: 'Suggest, agree and settle the details',
    words: `
영화관|movie theater|n
표|ticket|n
콘서트|concert|n
생일|birthday|n
파티|party|n
선물|gift|n
초대하다|to invite|v
정하다|to decide, settle|v
어때요|how about…? how is it?|exp
생각|thought, idea|n
모두|all, everyone|adv
이따가|a little later (today)|adv
바로|right away|adv
비밀|secret|n`,
    g: {
      id: 'kkayo', name: '-(으)ㄹ까요?', gist: 'shall we…? / I wonder if…',
      body: ['After a vowel slide in ㄹ, after a consonant add 을: 갈까요?, 먹을까요? It’s an open, friendly suggestion.', 'To agree, just use the 요 form: 네, 가요! or 좋아요, 그래요. The textbook -(으)ㅂ시다 (갑시다) exists, but it can sound bossy outside work.', 'About other things it means “I wonder”: 비가 올까요? “Do you think it’ll rain?”'],
      ex: `같이 점심 먹을까요?|Shall we have lunch together?\n몇 시에 만날까요?|What time shall we meet?\n표가 있을까요?|I wonder if there are tickets.`,
      watch: '제가 할까요? means “Shall I do it?” A useful offer.',
    },
    s: `
같이 영화 {볼까요}?|Shall we watch a movie together?|보을까요,봐까요
몇 시에 {만날까요}?|What time shall we meet?|만나을까요,만났까요
점심에 뭐 {먹을까요}?|What shall we eat for lunch?|먹까요,먹일까요
표가 아직 {있을까요}?|I wonder if there are still tickets.|있까요,있일까요
생일 선물은 뭐가 {좋을까요}?|What would be a good birthday gift?|좋까요,좋아까요
제가 {예약할까요}?|Shall I make the reservation?|예약하을까요,예약까요
토요일은 {어때요}?|How about Saturday?|어떠요,어떻어요`,
    d: { at: 'Minji’s birthday is coming. You and Jihoon plot.', lines: `
지훈|다음 주가 민지 씨 생일이에요. 뭐 할까요?|Minji’s birthday is next week. What shall we do?
알렉스|파티 어때요? 우리 집에서 할까요?|How about a party? Shall we do it at my place?
지훈|좋아요! 선물은 뭐가 좋을까요?|Great! What would be a good gift?
알렉스|민지 씨는 책을 좋아해요. 책 어때요?|Minji likes books. How about a book?
지훈|좋은 생각이에요. 케이크는 제가 만들까요?|Good idea. Shall I make the cake?
알렉스|네! 지훈 씨 케이크는 진짜 맛있어요. 몇 시에 만날까요?|Yes! Your cakes are so good. What time shall we meet?
지훈|여섯 시요. 민지 씨한테는 비밀이에요!|Six. It’s a secret from Minji!` },
    tip: 'The birthday food is 미역국, seaweed soup. “미역국 먹었어요?” is a birthday greeting.',
    say: 'Suggest an outing: what, when and where.|토요일에 같이 콘서트 갈까요? 여섯 시에 역 앞에서 만날까요?|Shall we go to a concert on Saturday? Shall we meet at six in front of the station?',
  },
  {
    id: '24', title: 'What you can do', ko: '한국어 할 수 있어요', can: 'Talk about abilities and possibilities',
    words: `
잘|well|adv
잘하다|to be good at|v
못하다|to be bad at, unable to do|v
조금|a little|adv
수영하다|to swim|v
운전하다|to drive|v
노래|song|n
부르다|to sing; to call|v|르 irregular: 불러요
춤|dance|n
피아노|piano|n
치다|to play (piano, tennis); to hit|v
자전거|bicycle|n
외국어|foreign language|n
연습하다|to practice|v
처음|first time; at first|n`,
    g: {
      id: 'can', name: '-(으)ㄹ 수 있다 / 없다', gist: 'can and cannot',
      body: ['Literally “the way to do it exists / doesn’t exist”: 갈 수 있어요, 먹을 수 있어요, 갈 수 없어요.', 'It covers ability (수영할 수 있어요) and possibility (내일 만날 수 있어요?).', 'For “can’t”, 못 is shorter and more common in speech: 수영 못 해요. For skill level, use 잘하다 and 못하다.'],
      ex: `영어 할 수 있어요?|Can you speak English?\n매운 음식을 먹을 수 있어요.|I can eat spicy food.\n내일은 갈 수 없어요.|I can’t go tomorrow.`,
      watch: 'Asked “한국어 잘해요?” Koreans expect modesty: 조금 할 수 있어요, “I can speak a little.”',
    },
    s: `
한국어를 조금 {할 수} 있어요.|I can speak a little Korean.|하을 수,하고
매운 음식을 {먹을 수 있어요}?|Can you eat spicy food?|먹 수 있어요,먹을 수 이에요
저는 {수영할 수} 없어요.|I can’t swim.|수영하을 수,수영해 수
내일 {만날 수} 있어요?|Can we meet tomorrow?|만나을 수,만난 수
자전거를 {탈 수} 있어요.|I can ride a bicycle.|타을 수,탄 수
노래를 잘 {불러요}.|(She) sings well.|부르요,부러요
피아노를 {칠} 수 있어요?|Can you play the piano?|치을,친`,
    d: { at: 'Karaoke after the birthday dinner.', lines: `
지훈|알렉스 씨, 노래 잘해요?|Alex, are you good at singing?
알렉스|아니요, 잘 못해요. 그래도 한국 노래를 조금 부를 수 있어요.|No, not really. But I can sing a few Korean songs.
민지|진짜요? 한번 불러 주세요!|Really? Sing one for us!
알렉스|부끄러워요. 민지 씨는 춤을 잘 춰요?|I’m shy. Minji, are you good at dancing?
민지|춤은 못 추지만 피아노는 칠 수 있어요.|I can’t dance, but I can play the piano.
지훈|저는 다 할 수 있어요! 마이크 주세요!|I can do everything! Give me the mic!
알렉스|하하, 그럼 지훈 씨가 먼저 부르세요.|Haha, then you go first, Jihoon.` },
    tip: '노래방 (noraebang) are private singing rooms by the hour. Coin versions, 코인 노래방, cost a few hundred won per song.',
    say: 'Name two things you can do and one you can’t.|저는 운전할 수 있어요. 요리도 조금 할 수 있어요. 하지만 수영은 못 해요.|I can drive. I can cook a little too. But I can’t swim.',
  },
];
