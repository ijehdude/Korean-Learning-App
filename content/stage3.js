// Stage 3 · Telling your story (A2)
export default [
  {
    id: '25', title: 'Things you’ve tried', ko: '김치 먹어 봤어요?', can: 'Ask about experiences and suggest trying something',
    words: `
한복|hanbok, traditional dress|n
찜질방|Korean sauna|n
전통|tradition|n
문화|culture|n
맛|taste|n
냄새|smell|n
이상하다|to be strange|adj
신기하다|to be amazing, fascinating|adj
무섭다|to be scary; to be scared|adj|ㅂ irregular: 무서워요
특별하다|to be special|adj
생각보다|than (I) expected|adv
한 번도|not even once (+ negative)|adv
추천하다|to recommend|v
등산|hiking|n`,
    g: {
      id: 'aboda', name: '-아/어 보다', gist: 'try it and see',
      body: ['보다 (“to see”) after the 아/어 form means trying something out. 먹어 보세요 = “try it”, 입어 봐도 돼요? = “may I try it on?”', 'In the past it asks about experience: 먹어 봤어요? “Have you (ever) tried it?”', 'For “never”, add 한 번도 and a negative: 한 번도 안 가 봤어요.'],
      ex: `한복을 입어 봤어요.|I’ve tried wearing a hanbok.\n이거 한번 먹어 보세요.|Try this.\n부산에 가 봤어요?|Have you been to Busan?`,
      watch: 'Not with 보다 itself: “have you seen it?” is 봤어요?, not 봐 봤어요?',
    },
    s: `
김치를 {먹어 봤어요}?|Have you tried kimchi?|먹고 봤어요,먹 봤어요
한복을 {입어} 보고 싶어요.|I want to try on a hanbok.|입고,입은
이거 한번 {먹어 보세요}.|Try this.|먹으 보세요,먹고 보세요
제주도에 한 번도 안 {가 봤어요}.|I’ve never been to Jeju, not even once.|가서 봤어요,간 봤어요
찜질방은 생각보다 {재미있었어요}.|The sauna was more fun than I expected.|재미이었어요,재미있었요
이 음악을 {들어} 보세요.|Try listening to this music.|듣어,듣고
냄새는 {이상하지만} 맛있어요.|It smells strange but it’s tasty.|이상해지만,이상이지만`,
    d: { at: 'Jihoon has a challenge for you: hongeo, fermented skate.', lines: `
지훈|알렉스 씨, 홍어 먹어 봤어요?|Alex, have you tried hongeo?
알렉스|아니요, 한 번도 안 먹어 봤어요. 냄새가 이상해요!|No, never. It smells strange!
지훈|한번 먹어 보세요. 특별한 맛이에요.|Give it a try. It’s a special taste.
알렉스|음… 와, 무서워요. 코가 아파요!|Mm… wow, that’s scary. My nose hurts!
지훈|하하하! 찜질방은 가 봤어요?|Hahaha! Have you been to a jjimjilbang?
알렉스|네, 지난주에 가 봤어요. 생각보다 좋았어요.|Yes, I went last week. It was better than I expected.
지훈|그럼 다음에는 등산을 추천해요!|Then next I recommend hiking!` },
    tip: 'Seoul has mountains inside the city limits. After a hike, 파전 and 막걸리 are practically mandatory.',
    say: 'Tell a friend about one Korean thing you’ve tried and one you haven’t.|김치찌개는 먹어 봤어요. 정말 맛있었어요. 한복은 아직 안 입어 봤어요.|I’ve tried kimchi stew. It was really good. I haven’t tried a hanbok yet.',
  },
  {
    id: '26', title: 'Describing with verbs', ko: '제가 좋아하는 음식', can: 'Say “the movie I saw” and “people who live here”',
    words: `
장소|place|n
여자|woman|n
남자|man|n
키|height|n
안경|glasses|n
머리카락|hair (strand)|n
길다|to be long|adj
짧다|to be short (length)|adj
유명하다|to be famous|adj
새|new|det
사귀다|to make (friends); to date|v
모자를 쓰다|to wear a hat|exp
이야기|story, talk|n
모자|hat|n
끼다|to wear (glasses, ring)|v`,
    g: {
      id: 'modifier', name: '-는 · -(으)ㄴ · -(으)ㄹ + noun', gist: 'the clause that comes before the noun',
      body: ['English puts the description after: “the food that I like”. Korean puts it in front: 제가 좋아하는 음식.', 'Verbs: -는 now (먹는 빵), -(으)ㄴ past (먹은 빵), -(으)ㄹ future (먹을 빵). Adjectives: -(으)ㄴ (예쁜 옷, 작은 방).', '있다/없다 and words made from them take -는: 재미있는 영화, 맛없는 음식.'],
      ex: `어제 본 영화가 재미있었어요.|The movie I saw yesterday was fun.\n안경을 낀 사람이 제 형이에요.|The person wearing glasses is my brother.\n내일 만날 친구가 있어요.|I have a friend to meet tomorrow.`,
      watch: 'Listen for the noun: everything before it is one big adjective. This is the single biggest key to understanding long sentences.',
    },
    s: `
제가 {좋아하는} 음식은 김밥이에요.|The food I like is gimbap.|좋아한,좋은하는
어제 {본} 영화가 정말 재미있었어요.|The movie I saw yesterday was really fun.|보는,볼
{유명한} 식당에 가고 싶어요.|I want to go to a famous restaurant.|유명하는,유명해
서울에 {사는} 친구가 있어요.|I have a friend who lives in Seoul.|살는,살은
{맛있는} 커피를 마시고 싶어요.|I want to drink some delicious coffee.|맛있은,맛있어
내일 {입을} 옷을 샀어요.|I bought the clothes I’m going to wear tomorrow.|입는을,입은
머리가 {긴} 여자가 제 누나예요.|The woman with long hair is my older sister.|길은,길는`,
    d: { at: 'Minji shows you photos from university.', lines: `
알렉스|이 사진에 있는 사람들은 누구예요?|Who are the people in this photo?
민지|대학교 친구들이에요. 여기 모자를 쓴 사람이 저예요.|College friends. The one wearing the hat is me.
알렉스|진짜요? 안경을 낀 남자는요?|Really? And the man with glasses?
민지|부산에 사는 친구예요. 지금은 유명한 요리사예요.|A friend who lives in Busan. They’re a famous chef now.
알렉스|와! 머리가 긴 여자는 가수예요?|Wow! Is the woman with long hair a singer?
민지|네, 알렉스 씨가 자주 듣는 노래 있죠? 그 노래를 부른 사람이에요!|Yes. You know that song you often listen to? That’s the person who sang it!
알렉스|말도 안 돼요!|No way!` },
    tip: 'Korean has different verbs for “wear”: 옷을 입다, 신발을 신다, 모자를 쓰다, 안경을 끼다 (or 쓰다).',
    say: 'Describe a person you know using two “-는/-(으)ㄴ” phrases.|제 친구는 머리가 짧은 사람이에요. 부산에 사는 의사예요.|My friend is someone with short hair. They’re a doctor who lives in Busan.',
  },
  {
    id: '27', title: 'Right now', ko: '지금 가고 있어요', can: 'Say what’s in progress and handle phone calls',
    words: `
여보세요|hello (on the phone)|exp
전화|phone call|n
문자|text message|n
보내다|to send|v
받다|to receive|v
끊다|to hang up; to quit|v
회의|meeting|n
찾다|to look for, find|v
일어서다|to stand up|v
울다|to cry|v
웃다|to laugh, smile|v
거의|almost|adv
곧|soon|adv
막히다|to be blocked, jammed (traffic)|v
다 왔어요|I’m almost there|exp`,
    g: {
      id: 'goitda', name: '-고 있다', gist: 'be …ing right now',
      body: ['Stem + 고 있어요 stresses that something is in progress: 먹고 있어요, 기다리고 있어요.', 'The plain present (먹어요) can mean the same. Use -고 있어요 when “at this very moment” matters, or for something ongoing in your life: 한국어를 배우고 있어요.', 'With an elder, 있다 becomes 계시다: 할머니가 주무시고 계세요.'],
      ex: `지금 뭐 하고 있어요?|What are you doing right now?\n버스를 기다리고 있었어요.|I was waiting for the bus.\n요즘 요리를 배우고 있어요.|I’m learning to cook these days.`,
      watch: '알다 and 살다 often take it where English doesn’t: 알고 있어요 “I know (that)”.',
    },
    s: `
지금 {가고 있어요}.|I’m on my way now.|가서 있어요,가는 있어요
친구를 {기다리고} 있어요.|I’m waiting for a friend.|기다려,기다리는
뭐 {찾고} 있어요?|What are you looking for?|찾아,찾은
요즘 한국어를 {배우고} 있어요.|I’m learning Korean these days.|배워,배우서
전화했을 때 {자고 있었어요}.|I was sleeping when you called.|자서 있었어요,잤고 있어요
아이가 {울고} 있어요.|The child is crying.|울어,우고
길이 {막히고} 있어요.|Traffic is backing up.|막혀,막은`,
    d: { at: 'You’re late. Minji calls.', lines: `
민지|여보세요? 알렉스 씨, 지금 어디예요?|Hello? Alex, where are you?
알렉스|미안해요, 지금 가고 있어요! 길이 너무 막혀요.|Sorry, I’m on my way! The traffic’s terrible.
민지|버스 타고 있어요?|Are you on the bus?
알렉스|네. 거의 다 왔어요. 민지 씨는 뭐 하고 있어요?|Yes. I’m almost there. What are you doing?
민지|카페에서 커피 마시고 있어요. 천천히 오세요.|I’m having coffee at the café. Take your time.
알렉스|고마워요. 도착하면 문자 보낼게요.|Thanks. I’ll text when I arrive.
민지|네, 이따 봐요. 끊을게요.|Okay, see you soon. I’ll hang up now.` },
    tip: 'Koreans on the phone rarely say “bye”. You’ll hear 네, 네, 들어가세요, or 끊을게요, “I’ll hang up”.',
    say: 'Someone calls. Say what you’re doing and when you’ll arrive.|여보세요? 지금 버스 타고 있어요. 십 분 후에 도착할 거예요.|Hello? I’m on the bus. I’ll arrive in ten minutes.',
  },
  {
    id: '28', title: 'Have to', ko: '일찍 일어나야 해요', can: 'Talk about duties, deadlines and errands',
    words: `
은행|bank|n
우체국|post office|n
서류|documents, paperwork|n
여권|passport|n
필요하다|to be needed|adj
중요하다|to be important|adj
단어|word|n
내다|to pay; to hand in|v
잊어버리다|to forget|v
외우다|to memorize|v
반드시|without fail, surely|adv
벌써|already|adv
늦어도|at the latest|adv
신분증|ID card|n
외국인|foreigner|n`,
    g: {
      id: 'must', name: '-아야 / 어야 해요', gist: 'have to, must',
      body: ['아/어 form + 야 해요: 가야 해요, 먹어야 해요, 공부해야 해요. (되다 works as well: 가야 돼요. It’s more common in speech.)', 'Past: 가야 했어요, “I had to go”.', 'For “don’t have to”, use 안 -아도 돼요: 안 가도 돼요. Not 안 가야 해요, which means “must not go”.'],
      ex: `내일 일찍 일어나야 해요.|I have to get up early tomorrow.\n여권이 있어야 해요.|You need to have a passport.\n지금 가야 돼요.|I have to go now.`,
      watch: '저 가야 돼요 is the natural way to excuse yourself from almost anything.',
    },
    s: `
내일 일찍 {일어나야 해요}.|I have to get up early tomorrow.|일어나고 해요,일어나서 해요
은행에 {가야} 해요.|I have to go to the bank.|가,가는
단어를 {외워야} 해요.|I have to memorize the words.|외우야,외워서
신분증이 {있어야} 돼요.|You need to have ID.|있야,있고
약을 {먹어야 했어요}.|I had to take medicine.|먹었야 해요,먹고 했어요
이 서류를 언제까지 {내야} 해요?|By when do I have to submit this document?|내고,내어서
벌써 열한 시예요. 집에 {가야 돼요}.|It’s already eleven. I have to go home.|가 돼요,가야 있어요`,
    d: { at: 'Immigration office, window 7.', lines: `
직원|안녕하세요. 외국인 등록증 만들러 오셨어요?|Hello. Are you here for a foreign resident card?
알렉스|네. 뭐가 필요해요?|Yes. What do I need?
직원|여권하고 사진이 있어야 해요. 이 서류도 쓰셔야 해요.|You need a passport and a photo. You also have to fill in this form.
알렉스|사진은 없어요. 오늘 꼭 내야 해요?|I don’t have a photo. Do I have to submit it today?
직원|아니요, 늦어도 금요일까지 내시면 돼요.|No, you can submit it by Friday at the latest.
알렉스|돈도 내야 해요?|Do I have to pay as well?
직원|네, 삼만 오천 원이에요. 잊어버리지 마세요!|Yes, it’s 35,000 won. Don’t forget!` },
    tip: '약을 먹다: in Korean you “eat” medicine. You also “eat” age: 나이를 먹다.',
    say: 'List two things you have to do this week.|이번 주에 은행에 가야 해요. 그리고 금요일까지 서류를 내야 해요.|I have to go to the bank this week. And I have to submit documents by Friday.',
  },
  {
    id: '29', title: 'May I?', ko: '사진 찍어도 돼요?', can: 'Ask permission and understand rules',
    words: `
앉다|to sit|v
되다|to be okay; to become|v
담배|cigarette|n
피우다|to smoke|v
주차하다|to park|v
박물관|museum|n
만지다|to touch|v
열다|to open|v
닫다|to close|v
창문|window|n
문|door|n
놓다|to put, place|v
시끄럽다|to be noisy|adj|ㅂ irregular: 시끄러워요
떠들다|to make noise, chatter|v
물론|of course|adv`,
    g: {
      id: 'may', name: '-아도 돼요 · -(으)면 안 돼요', gist: 'it’s okay to · you may not',
      body: ['아/어 form + 도 돼요 = “it’s okay even if I…”: 앉아도 돼요? “May I sit?”', 'To forbid, use -(으)면 안 돼요: 여기서 사진 찍으면 안 돼요, “you can’t take photos here”.', 'Answers: 네, 돼요 / 그럼요 / 아니요, 안 돼요.'],
      ex: `여기 앉아도 돼요?|May I sit here?\n창문을 열어도 돼요?|May I open the window?\n담배를 피우면 안 돼요.|You may not smoke.`,
      watch: '되어요 contracts to 돼요. In dictionary-form combinations it’s 되: 되고, 되면.',
    },
    s: `
사진 {찍어도 돼요}?|May I take a photo?|찍고 돼요,찍으도 돼요
여기 {앉아도} 돼요?|May I sit here?|앉도,앉으면
박물관에서 {떠들면} 안 돼요.|You mustn’t make noise in the museum.|떠들어서,떠들고
창문을 {열어도 돼요}?|Is it okay to open the window?|열도 돼요,열으도 돼요
여기에 {주차하면} 안 돼요.|You can’t park here.|주차하고,주차해서
이거 한번 {입어 봐도} 돼요?|May I try this on?|입고 봐도,입어 보고
안 {가도} 돼요.|You don’t have to go.|가고,가서`,
    d: { at: 'At the National Museum.', lines: `
알렉스|저기요, 여기서 사진 찍어도 돼요?|Excuse me, may I take photos here?
직원|네, 찍어도 돼요. 하지만 만지면 안 돼요.|Yes, you may. But you can’t touch.
알렉스|네, 알겠습니다. 커피를 마셔도 돼요?|Okay, understood. May I drink coffee?
직원|아니요, 안에서 마시면 안 돼요. 저기 카페에서 드세요.|No, you can’t drink inside. Please have it at the café over there.
알렉스|그럼 여기 의자에 앉아도 돼요?|Then may I sit on this chair?
직원|그 의자는 조선 시대 의자예요!|That chair is from the Joseon dynasty!
알렉스|앗, 죄송합니다!|Oh! I’m so sorry!` },
    tip: 'On the subway, pink seats are for pregnant women and the end seats for the elderly. Koreans leave them empty even in rush hour.',
    say: 'You’re a guest in someone’s home. Ask permission for two things.|물 좀 마셔도 돼요? 그리고 창문을 열어도 돼요?|May I drink some water? And may I open the window?',
  },
  {
    id: '30', title: 'If', ko: '시간이 있으면 같이 가요', can: 'Set conditions and talk about what might happen',
    words: `
날|day|n
맑다|to be clear, sunny|adj
흐리다|to be cloudy|adj
꽃|flower|n
벌다|to earn|v
복권|lottery ticket|n
당첨되다|to win (a draw)|v
꿈|dream|n
세계|world|n
부자|rich person|n
행복하다|to be happy|adj
열심히|hard, diligently|adv
만약|if (emphasis)|adv
궁금하다|to be curious|adj
연락하다|to contact|v`,
    g: {
      id: 'if', name: '-(으)면', gist: 'if, when(ever)',
      body: ['After a vowel or ㄹ use 면, after a consonant 으면: 가면, 만들면, 먹으면. ㅂ and ㄷ irregulars change: 더우면, 들으면.', 'Korean doesn’t separate “if” and “whenever”: 봄이 되면 꽃이 펴요, “When spring comes, flowers bloom.”', '-(으)면 돼요 means “all you have to do is…”: 여기서 내리면 돼요. -(으)면 좋겠어요 means “I hope…”: 비가 안 오면 좋겠어요.'],
      ex: `시간이 있으면 같이 가요.|If you have time, let’s go together.\n질문이 있으면 물어보세요.|If you have questions, ask.\n날씨가 좋으면 좋겠어요.|I hope the weather is nice.`,
      watch: '-(으)면 돼요 answers most “how do I…?” questions. Listen for it everywhere.',
    },
    s: `
시간이 {있으면} 같이 가요.|If you have time, let’s go together.|있면,있어면
{더우면} 창문을 여세요.|If it’s hot, open the window.|덥으면,더워면
궁금한 것이 {있으면} 연락하세요.|If you’re curious about anything, get in touch.|있고,있어서
날씨가 {맑으면} 등산을 할 거예요.|If the weather is clear, I’m going hiking.|맑면,말으면
매일 {연습하면} 잘할 수 있어요.|If you practice every day, you can be good at it.|연습해면,연습하으면
부자가 {되면} 뭐 하고 싶어요?|If you became rich, what would you want to do?|돼면,되으면
여기에서 {내리면} 돼요.|You just need to get off here.|내려면,내리고`,
    d: { at: 'Jihoon bought lottery tickets.', lines: `
지훈|복권을 샀어요. 당첨되면 뭐 할까요?|I bought a lottery ticket. What should I do if I win?
알렉스|저라면 세계 여행을 할 거예요. 지훈 씨는요?|If it were me, I’d travel the world. You?
지훈|부자가 되면 제 식당을 열고 싶어요.|If I get rich, I want to open my own restaurant.
알렉스|와, 좋은 꿈이에요! 식당을 열면 매일 갈게요.|Wow, great dream! If you open one, I’ll come every day.
지훈|돈이 없어도 열심히 하면 할 수 있을까요?|Even without money, can I do it if I work hard?
알렉스|그럼요! 열심히 하면 될 거예요.|Of course! If you work hard, it’ll happen.
지훈|고마워요. 당첨되면 저녁 살게요!|Thanks. If I win, dinner’s on me!` },
    tip: 'If you dream of pigs in Korea, buy a lottery ticket. 돼지꿈 (“pig dream”) means money is coming.',
    say: 'Finish this in Korean two ways: “If I have a lot of money…” and “If the weather is good tomorrow…”|돈이 많으면 세계 여행을 하고 싶어요. 내일 날씨가 좋으면 공원에 갈 거예요.|If I had a lot of money, I’d want to travel the world. If the weather’s good tomorrow, I’ll go to the park.',
  },
  {
    id: '31', title: 'Comparing', ko: '이게 더 좋아요', can: 'Compare, choose and give a favorite',
    words: `
보다|than|part
제일|the most, number one|adv
가장|the most (written)|adv
훨씬|by far, much more|adv
비슷하다|to be similar|adj
다르다|to be different|adj|르 irregular: 달라요
같다|to be the same|adj
빠르다|to be fast|adj|르 irregular: 빨라요
느리다|to be slow|adj
높다|to be high|adj
낮다|to be low|adj
색|color|n
물건|thing, item|n
둘 다|both|exp
중에서|among, out of|exp`,
    g: {
      id: 'compare', name: '보다 더 · 제일', gist: 'more than · the most',
      body: ['보다 follows the thing you’re comparing against: 버스보다 지하철이 빨라요, “The subway is faster than the bus.” Order doesn’t matter because 보다 marks the loser.', '더 (“more”) is optional but common. 훨씬 더 is “much more”.', 'For “the most” put 제일 or 가장 in front: 제일 맛있어요. 중에서 sets the group: 과일 중에서 뭐가 제일 좋아요?'],
      ex: `커피보다 차를 더 좋아해요.|I like tea more than coffee.\n이게 제일 싸요.|This one’s the cheapest.\n둘 중에서 뭐가 더 좋아요?|Which of the two is better?`,
      watch: '이게 = 이것이, 그게 = 그것이, 뭐가 = 무엇이. You’ll hear the short forms all day.',
    },
    s: `
버스{보다} 지하철이 빨라요.|The subway is faster than the bus.|까지,에서
이게 {제일} 싸요.|This is the cheapest.|보다,훨씬
저는 여름보다 겨울을 {더} 좋아해요.|I like winter more than summer.|제일,가장
서울이 부산보다 {훨씬 더} 커요.|Seoul is much bigger than Busan.|제일 더,중에서
이 두 개는 색이 {달라요}.|These two are different colors.|다르요,다라요
한국 음식 {중에서} 뭐가 제일 맛있어요?|Out of Korean dishes, which is the tastiest?|보다,마다
비행기가 기차보다 {빨라요}.|Planes are faster than trains.|빠르요,빠라요`,
    d: { at: 'Shopping for a new phone.', lines: `
직원|이 두 개 중에서 어느 게 더 마음에 드세요?|Which of these two do you like better?
알렉스|음, 이게 더 예쁘지만 저게 더 싸요.|Hmm, this one’s prettier but that one’s cheaper.
민지|저게 이거보다 훨씬 빨라요.|That one’s much faster than this one.
알렉스|진짜요? 카메라는요?|Really? What about the camera?
직원|카메라는 비슷해요. 색만 달라요.|The cameras are similar. Only the color is different.
알렉스|그럼 뭐가 제일 인기가 많아요?|Then which is the most popular?
직원|이 까만색이 제일 인기가 많아요.|The black one is the most popular.` },
    tip: '마음에 들다, “to enter one’s heart”, is how you say you like something you’re choosing: 마음에 들어요!',
    say: 'Compare two cities you know. Which do you like more and why?|부산보다 서울이 더 커요. 하지만 저는 바다가 있어서 부산을 더 좋아해요.|Seoul is bigger than Busan. But I like Busan more because it has the sea.',
  },
  {
    id: '32', title: 'Purpose and intention', ko: '한국어를 배우러 왔어요', can: 'Say why you came and what you intend to do',
    words: `
유학|studying abroad|n
취직하다|to get a job|v
결혼하다|to get married|v
이사하다|to move (house)|v
퇴근하다|to leave work|v
빌리다|to borrow|v
돌려주다|to give back|v
점심|lunch|n
간식|snack|n
환전하다|to exchange money|v
이유|reason|n
목표|goal|n
위해서|for, for the sake of|exp
원래|originally|adv
놀다|to play, hang out|v`,
    g: {
      id: 'purpose', name: '-(으)러 · -(으)려고', gist: 'go in order to · intending to',
      body: ['-(으)러 only pairs with movement verbs (가다, 오다, 다니다): 밥 먹으러 가요, “I’m going to eat.”', '-(으)려고 works with any verb and stresses intention: 한국 회사에 취직하려고 한국어를 배워요.', '-(으)려고 해요 means “I’m planning to”: 내년에 이사하려고 해요.'],
      ex: `점심 먹으러 갈까요?|Shall we go get lunch?\n책을 빌리러 도서관에 갔어요.|I went to the library to borrow a book.\n주말에 쉬려고 해요.|I’m planning to rest this weekend.`,
      watch: 'Speech often adds ㄹ (먹을려고). You’ll hear it, but write 먹으려고.',
    },
    s: `
한국어를 {배우러} 한국에 왔어요.|I came to Korea to learn Korean.|배워러,배우면
점심 {먹으러} 갈까요?|Shall we go eat lunch?|먹러,먹어러
책을 {빌리러} 도서관에 가요.|I’m going to the library to borrow books.|빌려러,빌리려
내년에 {이사하려고} 해요.|I’m planning to move next year.|이사해려고,이사하러
친구한테 {주려고} 선물을 샀어요.|I bought a gift to give to a friend.|주러,줘려고
주말에 우리 집에 {놀러} 오세요.|Come over to my place this weekend.|놀으러,노러
살을 {빼려고} 운동해요.|I exercise to lose weight.|빼려면,빼으려고`,
    d: { at: 'Coffee break with Sua from work.', lines: `
수아|알렉스 씨는 왜 한국에 왔어요?|Why did you come to Korea, Alex?
알렉스|한국어를 배우러 왔어요. 원래 일 년만 있으려고 했어요.|I came to learn Korean. I originally meant to stay just a year.
수아|지금은요?|And now?
알렉스|지금은 더 있으려고 해요. 한국에서 계속 일하고 싶어요.|Now I’m planning to stay longer. I want to keep working in Korea.
수아|좋네요! 저는 내년에 유학을 가려고 해요.|That’s great! I’m planning to study abroad next year.
알렉스|정말요? 뭐 공부하러 가요?|Really? What are you going to study?
수아|디자인이요. 그래서 매일 영어를 공부하고 있어요. 좀 도와주세요!|Design. So I’m studying English every day. Help me out!` },
    tip: '놀러 오세요, “come over to play”, is said by adults too. It just means hang out.',
    say: 'Say why you’re learning Korean and what you intend to do with it.|한국 친구하고 이야기하려고 한국어를 배워요. 내년에 한국에 여행 가려고 해요.|I’m learning Korean to talk with Korean friends. I’m planning to travel to Korea next year.',
  },
  {
    id: '33', title: 'At the doctor', ko: '감기에 걸린 것 같아요', can: 'Describe symptoms and say what you think',
    words: `
열|fever; heat|n
기침|cough|n
콧물|runny nose|n
목|throat; neck|n
허리|lower back, waist|n
다리|leg|n
약|medicine|n
약국|pharmacy|n
주사|injection|n
걸리다|to catch (a cold)|v
낫다|to get better, heal|v|ㅅ irregular: 나아요
다치다|to get hurt|v
심하다|to be severe|adj
며칠|a few days; how many days|n
나다|to come out, occur (fever, sweat)|v`,
    g: {
      id: 'seem', name: '-(으)ㄴ/는/(으)ㄹ 것 같아요', gist: 'I think, it seems',
      body: ['Noun-modifying form + 것 같아요. Verbs: 오는 것 같아요 (seems to be coming), 온 것 같아요 (seems to have come), 올 것 같아요 (looks like it’ll come). Adjectives: 좋은 것 같아요.', 'With nouns: 감기인 것 같아요, “I think it’s a cold”.', 'It’s how Koreans soften nearly any opinion. 맛있는 것 같아요 is gentler than a flat 맛있어요.'],
      ex: `비가 올 것 같아요.|It looks like it’s going to rain.\n감기에 걸린 것 같아요.|I think I’ve caught a cold.\n좀 비싼 것 같아요.|I think it’s a bit expensive.`,
      watch: 'In fast speech 것 같아요 becomes 거 같아요.',
    },
    s: `
감기에 {걸린} 것 같아요.|I think I’ve caught a cold.|걸려,걸리고
비가 {올} 것 같아요.|It looks like it’s going to rain.|와서,오면
좀 {비싼} 것 같아요.|I think it’s a bit expensive.|비싸는,비싸서
열이 {나고} 목이 아파요.|I have a fever and my throat hurts.|나아고,나는
약을 먹으면 {나을} 거예요.|You’ll get better if you take medicine.|낫을,나를
수아 씨는 지금 {바쁜} 것 같아요.|Sua seems to be busy now.|바쁘는,바빠
기침이 {심해요}. 병원에 가야 해요.|The cough is bad. You have to see a doctor.|심하요,심이에요`,
    d: { at: 'A neighborhood clinic. No appointment needed.', lines: `
의사|어디가 아프세요?|Where does it hurt?
알렉스|목이 아프고 기침이 나요. 감기에 걸린 것 같아요.|My throat hurts and I have a cough. I think I’ve caught a cold.
의사|언제부터 아팠어요?|Since when?
알렉스|삼 일 전부터요. 어제부터 열도 나요.|Since three days ago. I’ve had a fever since yesterday too.
의사|음, 심한 감기인 것 같아요. 주사를 맞고 약을 드세요.|Hmm, it looks like a bad cold. Get an injection and take medicine.
알렉스|주사요? 꼭 맞아야 해요?|An injection? Do I have to?
의사|네, 맞으면 빨리 나을 거예요. 며칠 푹 쉬세요.|Yes, you’ll recover faster. Rest well for a few days.` },
    tip: 'Clinics take walk-ins, and a pharmacy is usually downstairs. In an emergency dial 119 for an ambulance, 112 for police.',
    say: 'Describe a cold to a doctor: three symptoms and since when.|어제부터 목이 아파요. 열도 나고 콧물도 나요. 감기에 걸린 것 같아요.|My throat has hurt since yesterday. I have a fever and a runny nose too. I think I’ve caught a cold.',
  },
  {
    id: '34', title: 'Before, after, when', ko: '자기 전에 책을 읽어요', can: 'Put events in order',
    words: `
전|before; ago|n
후|after|n
때|time, when|n
어리다|to be young|adj
어렸을 때|when (I) was little|exp
졸업하다|to graduate|v
대학교|university|n
태어나다|to be born|v
자라다|to grow up|v
심심하다|to be bored|adj
닦다|to wipe, brush|v
떠나다|to leave|v
고향|hometown|n
기억하다|to remember|v
그때|at that time|n`,
    g: {
      id: 'when', name: '-기 전에 · -(으)ㄴ 후에 · -(으)ㄹ 때', gist: 'before · after · when',
      body: ['-기 전에 = before doing: 자기 전에. -(으)ㄴ 후에 = after doing: 먹은 후에 (다음에 also works). Nouns drop in directly: 식사 전에, 수업 후에.', '-(으)ㄹ 때 = when, at the time of: 갈 때, 먹을 때. For something completed use -았을 때: 어렸을 때, “when I was young”.', '전에 and 후에 also count time: 삼 년 전에, “three years ago”; 한 시간 후에, “in an hour”.'],
      ex: `자기 전에 이를 닦아요.|I brush my teeth before bed.\n졸업한 후에 취직했어요.|I got a job after graduating.\n피곤할 때 커피를 마셔요.|I drink coffee when I’m tired.`,
      watch: 'In -기 전에 the verb never takes past tense, even about the past: 오기 전에 전화했어요.',
    },
    s: `
{자기} 전에 책을 읽어요.|I read before going to sleep.|잔,잘
밥을 {먹은} 후에 약을 드세요.|Take the medicine after eating.|먹기,먹을
{어렸을} 때 부산에 살았어요.|I lived in Busan when I was little.|어린,어려서
심심할 {때} 뭐 해요?|What do you do when you’re bored?|전에,후에
{졸업한} 후에 한국에 왔어요.|I came to Korea after graduating.|졸업하기,졸업할
삼 년 {전에} 태어났어요.|(The child) was born three years ago.|때,부터에
한국에 {오기} 전에 한국어를 배웠어요.|I learned Korean before coming to Korea.|온,올`,
    d: { at: 'Minji asks about your childhood.', lines: `
민지|알렉스 씨는 어디에서 태어났어요?|Where were you born, Alex?
알렉스|시카고에서 태어났어요. 어렸을 때 바다 근처로 이사했어요.|I was born in Chicago. When I was little, we moved near the sea.
민지|한국에 오기 전에는 뭐 했어요?|What did you do before coming to Korea?
알렉스|대학교를 졸업한 후에 작은 회사에서 일했어요.|After graduating from university I worked at a small company.
민지|고향이 그리울 때도 있어요?|Are there times you miss home?
알렉스|네, 비가 올 때 가족 생각이 나요.|Yes, when it rains I think of my family.
민지|그럴 때는 저한테 전화하세요.|Call me at times like that.` },
    tip: '그립다 is a deep word for missing a place or time. For missing a person, 보고 싶다 is more usual.',
    say: 'Tell your life story in four sentences: born, grew up, studied, now.|저는 런던에서 태어났어요. 어렸을 때 동생하고 자주 놀았어요. 졸업한 후에 취직했어요. 지금은 한국어를 배우고 있어요.|I was born in London. When I was little I often played with my sibling. I got a job after graduating. Now I’m learning Korean.',
  },
  {
    id: '35', title: 'Things change', ko: '날씨가 추워졌어요', can: 'Describe changes in yourself and the world',
    words: `
점점|gradually, more and more|adv
갑자기|suddenly|adv
요즘|these days|n
생활|life, daily living|n
습관|habit|n
건강|health|n
건강하다|to be healthy|adj
익숙하다|to be familiar, used to|adj
외롭다|to be lonely|adj|ㅂ irregular: 외로워요
변하다|to change|v
늘다|to increase, improve|v
줄다|to decrease|v
살이 찌다|to gain weight|exp
실력|skill, ability|n
덕분에|thanks to|exp`,
    g: {
      id: 'change', name: '-아/어지다 · -게 되다', gist: 'become · end up …ing',
      body: ['Adjective + 아/어지다 = become more so: 추워졌어요, 좋아졌어요, 예뻐졌어요.', 'Verb + 게 되다 = it came about that, usually through circumstances rather than your own choice: 한국에서 살게 됐어요, “I ended up living in Korea.”', 'Koreans like -게 됐어요 for good news about themselves. It sounds modest: 합격하게 됐어요.'],
      ex: `한국어가 재미있어졌어요.|Korean has become fun.\n날씨가 점점 더워져요.|It’s getting hotter and hotter.\n김치를 좋아하게 됐어요.|I’ve come to like kimchi.`,
      watch: '-아/어지다 is for adjectives, -게 되다 mainly for verbs. 좋아지다 “get better, grow to like”, 좋아하게 되다 “come to like”.',
    },
    s: `
날씨가 {추워졌어요}.|It’s gotten cold.|춥어졌어요,추운졌어요
한국 음식을 {좋아하게} 됐어요.|I’ve come to like Korean food.|좋아해,좋아한
요즘 점점 {바빠져요}.|I’m getting busier and busier these days.|바쁘져요,바쁘아져요
한국에서 {살게 됐어요}.|I ended up living in Korea.|사게 됐어요,살아 됐어요
운동을 해서 {건강해졌어요}.|I exercised, so I’ve become healthier.|건강하졌어요,건강졌어요
한국 생활에 {익숙해졌어요}.|I’ve gotten used to life in Korea.|익숙하졌어요,익숙됐어요
한국어 실력이 많이 {늘었어요}.|Your Korean has improved a lot.|늘렀어요,늘었요`,
    d: { at: 'Six months in Seoul. A checkup with Jihoon.', lines: `
지훈|알렉스 씨, 한국어 실력이 진짜 많이 늘었어요!|Alex, your Korean has really improved!
알렉스|고마워요. 지훈 씨 덕분에 많이 좋아졌어요.|Thanks. It’s gotten a lot better thanks to you.
지훈|한국 생활은 어때요? 익숙해졌어요?|How’s life in Korea? Have you gotten used to it?
알렉스|네. 처음에는 외로웠지만 이제 괜찮아졌어요.|Yes. I was lonely at first, but it’s okay now.
지훈|매운 음식도 잘 먹게 됐죠?|And you can eat spicy food now, right?
알렉스|네! 이제 김치가 없으면 밥을 못 먹어요.|Yes! Now I can’t eat a meal without kimchi.
지훈|하하, 한국 사람 다 됐네요!|Haha, you’ve become a real Korean!` },
    tip: '한국 사람 다 됐네요! is high praise. Expect it the first time you say 시원하다 about a boiling-hot soup.',
    say: 'Say how you or your life has changed in the last year.|작년보다 바빠졌어요. 하지만 한국 드라마를 좋아하게 됐어요. 한국어 실력도 늘었어요.|I’ve gotten busier than last year. But I’ve come to like Korean dramas. My Korean has improved too.',
  },
  {
    id: '36', title: 'Casual speech', ko: '우리 말 놓을까?', can: 'Switch to 반말 with friends, and know when not to',
    words: `
나|I, me (casual)|pron
너|you (casual)|pron
내|my (casual)|det
네|your (casual, said 니)|det
응|yeah|intj
아니|no (casual)|intj
야|hey!|intj
반말|casual speech|n
존댓말|polite speech|n
말을 놓다|to drop formalities|exp
나이|age|n
동갑|same age|n
편하다|to be comfortable|adj
미안|sorry (casual)|exp
고마워|thanks (casual)|exp
뭐 해|what are you up to? (casual)|exp`,
    g: {
      id: 'casual', name: '반말', gist: 'friends-only Korean',
      body: ['Take the 요 form and drop 요: 가요 → 가, 먹었어요 → 먹었어, 뭐 해요? → 뭐 해? For nouns, 이에요/예요 → 이야/야: 학생이야, 친구야.', '저 → 나, 제 → 내, 네 → 응, 아니요 → 아니. “Let’s” is -자: 가자! Commands are simply the 아/어 form: 이거 봐!', 'Use it with close friends, children and people who’ve agreed to it. With everyone else keep 요 until someone suggests 말 놓을까요?'],
      ex: `지금 뭐 해?|What are you doing?\n나는 집에 있어.|I’m at home.\n우리 같이 가자!|Let’s go together!`,
      watch: '네가 (“you” + subject) is pronounced 니가 so it isn’t confused with 내가 (“I”).',
    },
    s: `
{나는} 지금 집에 있어.|I’m at home now.|저는요,제가요
너 지금 뭐 {해}?|What are you doing now?|하,하다요
우리 같이 {가자}!|Let’s go together!|가야,갈자
이거 내 {친구야}.|This is my friend.|친구이야,친구해
{응}, 나도 좋아.|Yeah, I like it too.|네요,저
어제 영화 {봤어}?|Did you see a movie yesterday?|봤아,보어
배고파. 밥 {먹자}!|I’m hungry. Let’s eat!|먹아,먹을자`,
    d: { at: 'You and Jihoon discover you’re the same age.', lines: `
지훈|알렉스 씨는 몇 살이에요?|How old are you, Alex?
알렉스|스물여덟 살이에요. 지훈 씨는요?|Twenty-eight. And you?
지훈|어? 저도요! 우리 동갑이에요. 말 놓을까요?|Oh? Me too! We’re the same age. Shall we drop the formalities?
알렉스|좋아요! 아니… 좋아!|Sure! I mean… sure!
지훈|하하, 그래. 너 지금 배고파?|Haha, right. Are you hungry?
알렉스|응, 배고파. 나는 치킨 먹고 싶어.|Yeah, I’m hungry. I want fried chicken.
지훈|좋아, 가자! 오늘은 내가 살게.|Great, let’s go! It’s on me today.
알렉스|진짜? 고마워, 친구야!|Really? Thanks, my friend!` },
    tip: 'Same-year friends are 동갑 or 친구. In Korea, “friend” in the strict sense means someone your own age.',
    say: 'Text a close friend: what you’re doing, and invite them out. All in 반말.|야, 지금 뭐 해? 나는 카페에 있어. 심심해. 같이 저녁 먹자!|Hey, what are you up to? I’m at a café. I’m bored. Let’s get dinner!',
  },
];
