// Stage 4 · Real conversation (A2 → B1)
export default [
  {
    id: '37', title: 'React like a Korean', ko: '진짜 맛있네요!', can: 'Respond naturally, so people keep talking to you',
    words: `
맞다|to be right, correct|v
그렇다|to be so, like that|adj|ㅎ irregular: 그래요
그렇군요|I see, is that so|exp
대박|wow, awesome (slang)|intj
어머|oh my!|intj
부럽다|to be envious|adj|ㅂ irregular: 부러워요
놀라다|to be surprised|v
멋있다|to be cool, stylish|adj
귀엽다|to be cute|adj|ㅂ irregular: 귀여워요
다행이다|what a relief|exp
아쉽다|to be a shame, regrettable|adj|ㅂ irregular: 아쉬워요
설마|no way, surely not|adv
역시|as expected|adv
그러게요|right? I know!|exp`,
    g: {
      id: 'react', name: '-네요 · -지요/죠 · -군요', gist: 'oh! · right? · I see',
      body: ['-네요 marks something you’ve just noticed: 비싸네요! “Oh, that’s expensive!” Perfect for first bites, first impressions and compliments.', '-지요, nearly always shortened to -죠, checks what you both know: 맛있죠? “Good, right?”', '-군요 (casual -구나) is realizing or taking in information: 그렇군요, “Ah, I see.” After a present-tense verb it’s -는군요.'],
      ex: `한국어를 정말 잘하시네요!|Wow, your Korean is really good!\n오늘 춥죠?|It’s cold today, isn’t it?\n아, 그렇군요.|Ah, I see.`,
      watch: 'Listening in Korean is noisy. Drop in 네, 아 진짜요?, 그렇군요, 맞아요 every few seconds. Silence reads as confusion.',
    },
    s: `
이 케이크 진짜 {맛있네요}!|Wow, this cake is really good!|맛있어네요,맛이네요
오늘 너무 {춥죠}?|It’s so cold today, isn’t it?|추워죠,추죠
아, 그렇{군요}.|Ah, I see.|는군요,까요
한국어를 정말 {잘하시네요}!|Wow, your Korean is really good!|잘하세네요,잘해네요
두 사람은 친구{죠}?|You two are friends, right?|하죠,거든
아이가 너무 {귀엽네요}.|Oh, the child is so cute.|귀여워네요,귀여네요
표가 있어서 {다행이네요}.|What a relief there are tickets.|다행네요,다행하네요`,
    d: { at: 'Sua’s housewarming. New apartment on the 20th floor.', lines: `
알렉스|와, 집이 정말 넓네요!|Wow, your place is really spacious!
수아|그렇죠? 저도 처음에 보고 놀랐어요.|Isn’t it? I was surprised too when I first saw it.
민지|어머, 한강도 보이네요. 진짜 부러워요.|Oh my, you can see the Han River too. I’m so jealous.
수아|근데 회사에서 좀 멀어요. 한 시간 걸려요.|But it’s a bit far from the office. It takes an hour.
알렉스|아, 그렇군요. 아쉽네요.|Ah, I see. That’s a shame.
수아|그러게요. 그래도 밤에 보면 정말 멋있어요.|I know. Still, it’s stunning at night.
민지|역시 서울은 야경이죠!|Seoul is all about the night view, after all!` },
    tip: 'Housewarming (집들이) gifts are toilet paper and laundry detergent: may your luck unroll smoothly and bubble up.',
    say: 'A friend shows you their new puppy, then says it cries all night. React to both.|와, 너무 귀엽네요! 아, 그렇군요. 피곤하죠? 그래도 정말 부러워요.|Wow, so cute! Ah, I see. You’re tired, right? Still, I’m really jealous.',
  },
  {
    id: '38', title: 'Set the scene', ko: '배고픈데 뭐 먹을까요?', can: 'Use -는데, the glue of spoken Korean',
    words: `
근데|but, by the way|conj
사실|fact; actually|n
문제|problem|n
부탁|favor, request|n
부탁하다|to ask a favor|v
혹시|by any chance|adv
고장 나다|to break down|exp
수리하다|to repair|v
주말마다|every weekend|exp
관심|interest|n
딱|exactly, just right|adv
바꾸다|to change, swap|v
배달|delivery|n
시키다|to order (food)|v`,
    g: {
      id: 'neunde', name: '-는데 · -(으)ㄴ데', gist: 'here’s the situation…',
      body: ['It lays down background before your point: 배고픈데 뭐 먹을까요? “I’m hungry, so what shall we eat?” Depending on context it reads as “and”, “but” or “so”.', 'Verbs, 있다/없다 and past tense take -는데: 가는데, 있는데, 갔는데. Adjectives take -(으)ㄴ데: 비싼데, 좋은데. Nouns take -인데.', 'Ending on it, -는데요, leaves something politely unsaid: 지금 없는데요… “They’re not here right now (so…).”'],
      ex: `비가 오는데 우산이 없어요.|It’s raining and I don’t have an umbrella.\n한국 친구가 있는데 정말 재미있어요.|I have a Korean friend who’s really fun.\n이거 예쁜데 좀 비싸요.|This is pretty, but a bit expensive.`,
      watch: 'Open requests with it: 부탁이 있는데요… “I have a favor to ask…” Going straight to the request can sound abrupt.',
    },
    s: `
{배고픈데} 뭐 먹을까요?|I’m hungry, so what shall we eat?|배고프는데,배고파데
비가 {오는데} 우산이 없어요.|It’s raining and I don’t have an umbrella.|온은데,와는데
이 옷은 {예쁜데} 좀 비싸요.|These clothes are pretty but a bit expensive.|예쁘는데,예뻐데
부탁이 {있는데요}.|I have a favor to ask…|있은데요,있어데요
어제 영화를 {봤는데} 재미없었어요.|I saw a movie yesterday, but it was boring.|본는데,봤은데
저는 {회사원인데} 요즘 휴가예요.|I’m an office worker, but I’m on vacation these days.|회사원는데,회사원데
노트북이 고장 {났는데} 어떻게 해요?|My laptop broke. What should I do?|나았는데,낫는데`,
    d: { at: 'Your laptop dies the night before a presentation.', lines: `
알렉스|지훈아, 부탁이 있는데 시간 돼?|Jihoon, I have a favor to ask. Do you have time?
지훈|응, 괜찮은데 왜?|Yeah, I’m fine. Why?
알렉스|노트북이 고장 났는데 내일 발표가 있어.|My laptop broke, and I have a presentation tomorrow.
지훈|아이고. 내 노트북이 있는데 좀 느려. 괜찮아?|Oh no. I’ve got my laptop, but it’s a bit slow. Is that okay?
알렉스|당연하지! 정말 고마워. 근데 지금 가도 돼?|Of course! Thank you so much. But can I come now?
지훈|응, 와. 배고픈데 치킨 시킬까?|Yeah, come. I’m hungry. Shall we order chicken?
알렉스|좋지! 치킨은 내가 살게.|Sounds great! The chicken’s on me.` },
    tip: 'Delivery (배달) reaches parks, beaches and riverbanks. Han River Park even has marked delivery zones.',
    say: 'Ask a coworker for a favor. Set the scene first with -는데.|저기, 부탁이 있는데요. 내일 회의가 있는데 제가 좀 늦을 것 같아요. 먼저 시작해 줄 수 있어요?|Um, I have a favor to ask. There’s a meeting tomorrow and I think I’ll be a bit late. Could you start first?',
  },
  {
    id: '39', title: 'Better reasons', ko: '추우니까 안에 들어가요', can: 'Give reasons for suggestions, and formal reasons',
    words: `
위험하다|to be dangerous|adj
미끄럽다|to be slippery|adj|ㅂ irregular: 미끄러워요
나중에|later|adv
코트|coat|n
이쪽|this way, this side|pron
서두르다|to hurry|v|르 irregular: 서둘러요
결정|decision|n
환경|environment|n
교통|traffic, transportation|n
경제|economy|n
비교하다|to compare|v
편리하다|to be convenient|adj
불편하다|to be inconvenient, uncomfortable|adj
취소하다|to cancel|v
미루다|to postpone|v`,
    g: {
      id: 'nikka', name: '-(으)니까 · -기 때문에', gist: 'since… · because (formal)',
      body: ['-(으)니까 gives a reason the listener can act on, so it’s the one to use before commands and suggestions: 추우니까 들어가요, “It’s cold, let’s go in.”', '-아서 can’t do that. ❌ 추워서 들어가세요. ✅ 추우니까 들어가세요.', '-기 때문에 is explicit and a little formal: 교통이 편리하기 때문에… Good for essays, interviews and the TOPIK exam.'],
      ex: `시간이 없으니까 택시 타요.|We don’t have time, so let’s take a taxi.\n위험하니까 만지지 마세요.|It’s dangerous, so don’t touch it.\n비가 왔기 때문에 취소했어요.|Because it rained, we cancelled.`,
      watch: 'Don’t use -니까 to apologize. 늦었으니까 죄송해요 sounds like it’s their fault. Use 늦어서 죄송합니다.',
    },
    s: `
{추우니까} 안에 들어가요.|It’s cold, so let’s go inside.|추워서니,춥으니까
시간이 {없으니까} 택시를 타요.|We have no time, so let’s take a taxi.|없니까,없어서니까
{위험하니까} 만지지 마세요.|It’s dangerous, so don’t touch it.|위험해서,위험하으니까
길이 {미끄러우니까} 조심하세요.|The road is slippery, so be careful.|미끄럽으니까,미끄러워서
교통이 편리하기 {때문에} 여기에서 살아요.|I live here because transportation is convenient.|위해서,덕분에
비가 {왔기} 때문에 취소했어요.|Because it rained, we cancelled.|와서,오는
지금 {바쁘니까} 나중에 전화할게요.|I’m busy now, so I’ll call later.|바빠니까,바쁘는니까`,
    d: { at: 'Hiking day. The forecast changed its mind.', lines: `
지훈|비가 올 것 같으니까 등산은 다음에 갈까?|It looks like rain, so shall we go hiking another time?
알렉스|그래. 길이 미끄러우니까 위험할 거야.|Yeah. The trail will be slippery, so it’d be dangerous.
민지|그럼 추우니까 카페에 가자. 이쪽에 좋은 데가 있어.|Then it’s cold, so let’s go to a café. There’s a good place this way.
알렉스|좋아. 근데 주말이니까 사람이 많을 것 같아.|Good. But it’s the weekend, so I think it’ll be crowded.
지훈|그러니까 서두르자!|That’s why we should hurry!
민지|뛰지 마! 미끄러우니까 조심해.|Don’t run! It’s slippery, so be careful.` },
    tip: '그러니까! alone means “Exactly!” or “That’s what I’m saying!” One of the most useful words in casual Korean.',
    say: 'Suggest changing a plan and give the reason with -(으)니까.|내일 눈이 올 것 같으니까 약속을 미룰까요? 길이 미끄러우니까 위험해요.|It looks like it’ll snow tomorrow, so shall we postpone? The roads are slippery, so it’s dangerous.',
  },
  {
    id: '40', title: 'Promises and decisions', ko: '제가 할게요', can: 'Volunteer, promise and announce decisions',
    words: `
결심하다|to resolve, make up one’s mind|v
지키다|to keep (a promise), protect|v
맡다|to take charge of|v
돕다|to help|v|ㅂ irregular: 도와요
설거지|dishwashing|n
쓰레기|trash|n
버리다|to throw away|v
나누다|to divide, share|v
포기하다|to give up|v
다이어트|diet|n
믿다|to believe, trust|v
걱정|worry|n
노력하다|to make an effort|v
이번|this time|n`,
    g: {
      id: 'promise', name: '-(으)ㄹ게요 · -기로 하다', gist: 'I’ll do it · decided to',
      body: ['-(으)ㄹ게요 is a promise or offer that takes the listener into account: 제가 할게요, “I’ll do it (for you / if that’s okay).” Only for “I/we”.', 'Compare: 갈 거예요 states my plan. 갈게요 responds to you: “Okay, I’ll head off then.”', '-기로 했어요 reports a decision or agreement: 같이 살기로 했어요, “We’ve decided to live together.”'],
      ex: `제가 도와줄게요.|I’ll help you.\n먼저 갈게요.|I’ll get going.\n내년에 결혼하기로 했어요.|We’ve decided to get married next year.`,
      watch: 'Written 할게요, pronounced 할께요. For asking what someone wants, use -(으)ㄹ래요?: 뭐 마실래요?',
    },
    s: `
설거지는 제가 {할게요}.|I’ll do the dishes.|하을게요,한게요
내일 꼭 {연락할게요}.|I’ll definitely contact you tomorrow.|연락하께요,연락한게요
담배를 {끊기로} 했어요.|I’ve decided to quit smoking.|끊으로,끊어기로
주말에 부산에 {가기로} 했어요.|We decided to go to Busan on the weekend.|가려기로,가서로
약속을 꼭 {지킬게요}.|I’ll definitely keep my promise.|지키을게요,지켜게요
시간이 늦어서 먼저 {갈게요}.|It’s late, so I’ll get going.|갈거요,가게요
뭐 {마실래요}?|What would you like to drink?|마시래요,마셔래요`,
    d: { at: 'You and Jihoon become roommates and split the chores.', lines: `
지훈|드디어 같이 살게 됐네! 집안일을 나누자.|We’re finally living together! Let’s split the housework.
알렉스|좋아. 요리는 네가 할래?|Great. Do you want to do the cooking?
지훈|당연하지. 요리는 내가 맡을게.|Of course. I’ll take charge of cooking.
알렉스|그럼 설거지는 내가 할게. 쓰레기도 내가 버릴게.|Then I’ll do the dishes. I’ll take out the trash too.
지훈|진짜? 약속 지켜야 돼!|Really? You have to keep your promise!
알렉스|걱정하지 마. 나 이번 달부터 다이어트도 하기로 했어.|Don’t worry. I’ve decided to go on a diet from this month too.
지훈|내 요리 먹으면서 다이어트? 포기해!|A diet, while eating my cooking? Give up!` },
    tip: 'Leaving a gathering? 먼저 갈게요 with friends, 먼저 들어가 보겠습니다 at work.',
    say: 'Make a promise to a friend and announce one decision.|이번에는 안 늦을게요. 그리고 저 매일 한국어로 일기를 쓰기로 했어요.|I won’t be late this time. And I’ve decided to write a diary in Korean every day.',
  },
  {
    id: '41', title: 'Have you ever…?', ko: '길을 잃은 적이 있어요', can: 'Tell stories about things that happened to you',
    words: `
경험|experience|n
길을 잃다|to get lost|exp
잃다|to lose|v
잃어버리다|to lose (an object)|v
실수하다|to make a mistake|v
창피하다|to be embarrassed|adj
당황하다|to be flustered|v
도둑|thief|n
연예인|celebrity|n
우연히|by chance|adv
넘어지다|to fall over|v
혼나다|to get scolded|v
거짓말|lie|n
그런데|but, and then|conj
결국|in the end|adv`,
    g: {
      id: 'jeok', name: '-(으)ㄴ 적이 있다 / 없다', gist: 'have ever / have never',
      body: ['Past modifier + 적이 있어요: 간 적이 있어요, “I have been.” 적 is “an occasion when”.', 'Combine it with -아/어 보다 for trying things: 먹어 본 적이 있어요.', 'To tell the story, move from this to -았는데: 길을 잃은 적이 있는데… “There was this time I got lost, and…”'],
      ex: `연예인을 본 적이 있어요?|Have you ever seen a celebrity?\n지갑을 잃어버린 적이 있어요.|I’ve lost my wallet before.\n거짓말한 적이 없어요.|I’ve never lied.`,
      watch: 'Not for things you do routinely. “I’ve had lunch” is 점심 먹었어요, not 먹은 적이 있어요.',
    },
    s: `
길을 {잃은 적이} 있어요.|I’ve gotten lost before.|잃는 적이,잃어 적이
연예인을 {본 적이} 있어요?|Have you ever seen a celebrity?|보는 적이,봐 적이
한 번도 한국에 {간 적이} 없어요.|I’ve never been to Korea.|갈 적이,가는 적이
한국어로 {실수한} 적이 많아요.|I’ve made many mistakes in Korean.|실수하는,실수할
지갑을 잃어버린 {적이} 있어요?|Have you ever lost your wallet?|때가,후가
너무 {창피해서} 울었어요.|I was so embarrassed I cried.|창피하서,창피한서
우연히 친구를 {만났는데} 정말 반가웠어요.|I ran into a friend by chance and was so glad.|만난는데,만나데`,
    d: { at: 'Late-night confessions.', lines: `
민지|한국어로 실수한 적이 있어?|Have you ever made a mistake in Korean?
알렉스|많지! 한번은 선생님한테 “너 몇 살이야?” 했어.|Lots! Once I said “how old are you?” to a teacher, in casual speech.
민지|하하하! 진짜? 혼났어?|Hahaha! Really? Did you get scolded?
알렉스|아니, 선생님이 웃었는데 나는 너무 창피했어.|No, the teacher laughed, but I was so embarrassed.
민지|나는 영국에서 길을 잃은 적이 있어. 휴대폰도 잃어버렸어.|I got lost in England once. I lost my phone too.
알렉스|와, 많이 당황했겠다. 그래서 어떻게 했어?|Wow, you must have panicked. So what did you do?
민지|결국 친절한 할머니가 도와주셨어.|In the end a kind grandmother helped me.` },
    tip: '-겠다 / -겠어요 about someone else shows empathy: 힘들었겠다, “that must have been hard”; 좋겠다, “lucky you”.',
    say: 'Tell a tiny story: something embarrassing or surprising that happened to you.|서울에서 길을 잃은 적이 있어요. 휴대폰도 꺼졌는데 친절한 사람이 도와줬어요.|I’ve gotten lost in Seoul before. My phone died too, but a kind person helped me.',
  },
  {
    id: '42', title: 'At the same time', ko: '음악을 들으면서 공부해요', can: 'Describe doing two things at once, and long stretches of time',
    words: `
동안|during, for (a period)|n
라디오|radio|n
산책하다|to take a walk|v
통화하다|to talk on the phone|v
졸다|to doze off|v
뉴스|news|n
꺼내다|to take out|v
켜다|to turn on|v
끄다|to turn off|v
불|light; fire|n
계속|continuously, keep …ing|adv
방해하다|to disturb|v
집중하다|to concentrate|v
스트레스를 풀다|to relieve stress|exp`,
    g: {
      id: 'myeonseo', name: '-(으)면서 · -는 동안', gist: 'while doing · during',
      body: ['-(으)면서: the same person does both, and the main action comes second. 음악을 들으면서 공부해요 = “I study while listening to music.”', '-는 동안: two stretches of time, possibly different people. 제가 요리하는 동안 친구가 청소했어요.', 'Nouns take 동안 directly: 한 시간 동안, 방학 동안.'],
      ex: `커피를 마시면서 이야기해요.|Let’s talk over coffee.\n기다리는 동안 책을 읽었어요.|I read a book while waiting.\n삼 년 동안 한국에 살았어요.|I lived in Korea for three years.`,
      watch: 'Two different people? -(으)면서 can’t do it. Switch to -는 동안.',
    },
    s: `
음악을 {들으면서} 공부해요.|I study while listening to music.|듣으면서,들어면서
커피를 {마시면서} 이야기했어요.|We talked while drinking coffee.|마셔면서,마시으면서
{기다리는} 동안 책을 읽었어요.|I read a book while waiting.|기다린,기다려
한 시간 {동안} 운동했어요.|I exercised for an hour.|때,면서
{운전하면서} 전화하면 안 돼요.|You mustn’t phone while driving.|운전해면서,운전으면서
민지가 자는 동안 저는 {청소했어요}.|While Minji was sleeping, I cleaned.|청소하면서,청소하는
밥을 {먹으면서} 뉴스를 봐요.|I watch the news while eating.|먹면서,먹어면서`,
    d: { at: 'How do Koreans learn languages? You investigate.', lines: `
알렉스|수아 씨는 영어 공부를 어떻게 해요?|Sua, how do you study English?
수아|출근하면서 라디오를 들어요. 집에서는 드라마를 보면서 따라 말해요.|I listen to the radio on my way to work. At home I watch dramas and repeat along.
알렉스|따라 말하면 좋아요?|Is repeating along good?
수아|네, 육 개월 동안 매일 했는데 발음이 좋아졌어요.|Yes, I did it every day for six months and my pronunciation got better.
알렉스|저도 설거지하면서 해야겠어요.|I should do it while I wash dishes.
수아|좋은 생각이에요! 처음에는 천천히 하세요.|Good idea! Go slowly at first.
알렉스|네, 자막을 보면서 시작할게요.|Okay, I’ll start while watching the subtitles.` },
    tip: 'What Sua describes is shadowing, one of the best-supported ways to improve rhythm and speed. This app has it: Practice → Shadowing.',
    say: 'Describe two things you usually do at the same time, and one thing you did for a long time.|저는 보통 음악을 들으면서 요리해요. 어제는 두 시간 동안 드라마를 봤어요.|I usually cook while listening to music. Yesterday I watched dramas for two hours.',
  },
  {
    id: '43', title: 'She said that…', ko: '민지가 바쁘다고 했어요', can: 'Report what other people say',
    words: `
말|speech, words|n
소식|news (of someone)|n
소문|rumor|n
듣기|listening|n
합격하다|to pass (an exam)|v
떨어지다|to fail (exam); to fall|v
이직하다|to change jobs|v
헤어지다|to break up; to part|v
사이|relationship; between|n
부르다|to be full (stomach)|adj|배가 불러요
놀랍다|to be surprising|adj|ㅂ irregular: 놀라워요
확실하다|to be certain|adj
알려 주다|to let (someone) know|exp
전하다|to pass on, convey|v`,
    g: {
      id: 'quote', name: '-다고 하다 · -(이)라고 하다', gist: 'says that…',
      body: ['Put the statement in plain style and add 고 하다. Verbs: 간다고 했어요, 먹는다고 했어요. Adjectives: 바쁘다고 했어요. Past: 갔다고 했어요. Future: 갈 거라고 했어요.', 'Nouns take -(이)라고: 학생이라고 했어요. It’s also how you say names: 저는 알렉스라고 합니다.', 'In conversation it shrinks: -대요, -(이)래요. 바쁘대요 = “I hear (they’re) busy.”'],
      ex: `민지가 내일 온다고 했어요.|Minji said she’s coming tomorrow.\n그 식당이 맛있대요.|I hear that restaurant is good.\n이건 한국어로 뭐라고 해요?|What do you call this in Korean?`,
      watch: '-대요 is hearsay; -네요 is what you saw yourself. 맛있대요 “they say it’s good” vs. 맛있네요 “oh, it’s good!”',
    },
    s: `
민지가 {바쁘다고} 했어요.|Minji said she’s busy.|바쁜다고,바빠고
지훈이가 내일 {온다고} 했어요.|Jihoon said he’s coming tomorrow.|오다고,와다고
그 사람은 {학생이라고} 했어요.|That person said they’re a student.|학생다고,학생라고
수아 씨가 시험에 {합격했다고} 해요.|They say Sua passed the exam.|합격했는다고,합격했라고
이건 한국어로 뭐{라고} 해요?|What do you call this in Korean?|다고,자고
그 식당이 정말 {맛있대요}.|I hear that restaurant is really good.|맛있다요,맛있래요
비가 올 {거라고} 했어요.|They said it would rain.|거다고,거이고`,
    d: { at: 'Office gossip over lunch.', lines: `
수아|알렉스 씨, 소식 들었어요? 민수 씨가 이직한대요!|Alex, did you hear the news? Minsu is changing jobs!
알렉스|정말요? 누가 그랬어요?|Really? Who said that?
수아|민수 씨가 직접 말했어요. 다음 달에 떠난다고 했어요.|Minsu said it directly. They said they’re leaving next month.
알렉스|와, 몰랐어요. 어디로 간대요?|Wow, I didn’t know. Where do they say they’re going?
수아|부산에 있는 회사래요. 고향이 부산이라고 했어요.|A company in Busan, I hear. They said their hometown is Busan.
알렉스|그렇군요. 아쉽지만 좋은 소식이네요.|I see. It’s a shame, but it’s good news.
수아|네. 그래서 금요일에 다 같이 저녁 먹재요.|Yes. So they suggest we all have dinner on Friday.` },
    tip: '카더라 (“so they say”) is Korean slang for unverified rumor. 카더라 통신 is the “rumor news agency”.',
    say: 'Pass on two things a friend told you recently.|민지가 요즘 바쁘다고 했어요. 그리고 다음 달에 이사한대요.|Minji said she’s busy these days. And I hear she’s moving next month.',
  },
  {
    id: '44', title: 'He asked, she told me', ko: '빨리 오라고 했어요', can: 'Report questions, requests and suggestions',
    words: `
묻다|to ask|v|ㄷ irregular: 물어요
물어보다|to ask (and see)|v
대답하다|to answer|v
설명하다|to explain|v
상사|boss, superior|n
팀장님|team leader|n
이메일|email|n
보고서|report|n
회식|company dinner|n
참석하다|to attend|v
거절하다|to refuse|v
조언|advice|n
직접|directly, in person|adv
끝내다|to finish (something)|v`,
    g: {
      id: 'quote2', name: '-냐고 · -(으)라고 · -자고 하다', gist: 'asked if · told to · suggested',
      body: ['Questions → 냐고: 어디 가냐고 물었어요, “They asked where I was going.”', 'Commands → (으)라고: 빨리 오라고 했어요, “They told me to come quickly.” Negative: 가지 말라고 했어요.', 'Suggestions → 자고: 같이 먹자고 했어요. And if someone asks for something for themselves: 달라고 했어요, “They asked me to give (it to) them.”'],
      ex: `몇 살이냐고 물어봤어요.|They asked how old I was.\n의사가 쉬라고 했어요.|The doctor told me to rest.\n친구가 영화 보자고 했어요.|A friend suggested we see a movie.`,
      watch: 'With these four endings (다고, 냐고, 라고, 자고) you can retell any conversation. That’s a real B1 milestone.',
    },
    s: `
팀장님이 빨리 {오라고} 했어요.|The team leader told me to come quickly.|오자고,와라고
친구가 같이 {먹자고} 했어요.|A friend suggested we eat together.|먹라고,먹어자고
어디에 {가냐고} 물어봤어요.|They asked where I was going.|가자고,가라고
의사가 푹 {쉬라고} 했어요.|The doctor told me to rest well.|쉬자고,쉬어라고
담배를 피우지 {말라고} 했어요.|They told me not to smoke.|말자고,않으라고
한국 음식을 {좋아하냐고} 물었어요.|They asked if I liked Korean food.|좋아하라고,좋아하자고
팀장님이 보고서를 {끝내라고} 하셨어요.|The team leader told me to finish the report.|끝내자고,끝내으라고`,
    d: { at: 'A confusing morning at work.', lines: `
수아|알렉스 씨, 팀장님이 찾으셨어요. 회의실로 오라고 하셨어요.|Alex, the team leader was looking for you. They told you to come to the meeting room.
알렉스|저요? 왜 오라고 하셨어요?|Me? Why?
수아|보고서를 언제 끝내냐고 물어보셨어요.|They asked when you’d finish the report.
알렉스|어제 이메일로 보냈는데… 못 받으셨대요?|I sent it by email yesterday… Did they say they didn’t get it?
수아|네, 다시 보내 달라고 하셨어요.|Right, they asked you to send it again.
알렉스|알겠어요. 고마워요! 아, 점심은요?|Got it. Thanks! Oh, and lunch?
수아|팀장님이 다 같이 먹자고 하셨어요. 오늘은 팀장님이 사신대요!|The team leader suggested we all eat together. And it’s their treat!` },
    tip: 'Titles replace names at work: 팀장님, 과장님, 대표님. When unsure, 선생님 is a safe respectful address for adults you don’t know.',
    say: 'Retell a short exchange: someone asked you something and told you to do something.|선생님이 매일 공부하냐고 물어보셨어요. 그리고 드라마를 많이 보라고 하셨어요.|The teacher asked if I study every day. And told me to watch lots of dramas.',
  },
  {
    id: '45', title: 'I don’t know whether…', ko: '어디 있는지 알아요?', can: 'Ask politely and talk about what you do and don’t know',
    words: `
알다|to know|v
방법|method, way|n
사용하다|to use|v
기계|machine|n
버튼|button|n
누르다|to press|v|르 irregular: 눌러요
확인하다|to check, confirm|v
비밀번호|password|n
자세히|in detail|adv
정확하다|to be accurate|adj
어느|which|det
생기다|to come into being; to look (a certain way)|v
상관없다|to not matter|adj
고민하다|to agonize, think hard over|v`,
    g: {
      id: 'neunji', name: '-는지 / -(으)ㄴ지 알다 · 모르다', gist: 'know whether, where, how…',
      body: ['Turn any question into part of a bigger sentence. Verbs: 어디에 가는지 알아요? Adjectives: 얼마나 비싼지 몰라요. Nouns: 누구인지, usually said 누군지.', 'For something uncertain in the future use -(으)ㄹ지: 갈지 안 갈지 모르겠어요, “I don’t know whether I’ll go or not.”', 'It’s also the polite way to ask: 화장실이 어디에 있는지 아세요? is gentler than 화장실이 어디예요?'],
      ex: `어떻게 하는지 가르쳐 주세요.|Please teach me how to do it.\n몇 시에 시작하는지 아세요?|Do you know what time it starts?\n뭘 먹을지 고민하고 있어요.|I’m deciding what to eat.`,
      watch: '할 줄 알다 is different. It means to know how to (have the skill): 운전할 줄 알아요.',
    },
    s: `
화장실이 어디에 {있는지} 아세요?|Do you know where the bathroom is?|있은지,있어지
어떻게 {하는지} 몰라요.|I don’t know how to do it.|한는지,해지
그 사람이 {누구인지} 알아요?|Do you know who that person is?|누구는지,누구하는지
몇 시에 {시작하는지} 확인해 주세요.|Please check what time it starts.|시작할은지,시작해지
내일 {갈지} 안 갈지 모르겠어요.|I don’t know whether I’ll go tomorrow or not.|가을지,가지
이 기계를 {사용할} 줄 알아요?|Do you know how to use this machine?|사용하는지,사용해
얼마나 {비싼지} 몰라요.|You have no idea how expensive it is.|비싸는지,비싸지는`,
    d: { at: 'The self-order kiosk is winning.', lines: `
알렉스|저기요, 이 기계 어떻게 사용하는지 아세요?|Excuse me, do you know how to use this machine?
손님|네, 먼저 메뉴를 누르세요. 뭐 드실 거예요?|Yes, first press the menu. What are you having?
알렉스|뭘 먹을지 아직 모르겠어요. 뭐가 맛있는지 아세요?|I don’t know what to eat yet. Do you know what’s good?
손님|여기는 비빔냉면이 유명해요.|This place is famous for bibim-naengmyeon.
알렉스|얼마나 매운지 궁금해요.|I wonder how spicy it is.
손님|조금 매워요. 여기 “안 맵게” 버튼을 누르면 돼요.|A little spicy. You can press the “not spicy” button here.
알렉스|아, 이제 알겠어요. 정말 감사합니다!|Ah, now I get it. Thank you so much!` },
    tip: 'Kiosks (키오스크) are everywhere. Look for 포장 (takeout), 매장 (eat in), 결제 (pay). Most have an English button.',
    say: 'Politely ask a stranger two things using -는지 아세요?|저기요, 지하철역이 어디에 있는지 아세요? 그리고 막차가 몇 시에 있는지 아세요?|Excuse me, do you know where the subway station is? And do you know when the last train is?',
  },
  {
    id: '46', title: 'You know, the thing is…', ko: '맛있잖아요!', can: 'Explain, justify and tell stories the way natives do',
    words: `
성격|personality|n
솔직히|honestly|adv
솔직하다|to be honest, frank|adj
활발하다|to be lively, outgoing|adj
내성적이다|to be introverted|exp
친하다|to be close (friends)|adj
싸우다|to fight, argue|v
화가 나다|to get angry|exp
화|anger|n
오해하다|to misunderstand|v
화해하다|to make up, reconcile|v
답답하다|to be frustrating, stuffy|adj
게다가|on top of that|adv
당연하다|to be natural, obvious|adj`,
    g: {
      id: 'explain', name: '-잖아요 · -거든요 · -더라고요', gist: 'as you know · you see · I found that',
      body: ['-잖아요: we both know this. 오늘 일요일이잖아요! “It’s Sunday, remember?”', '-거든요: you don’t know this yet, and it explains things. 못 가요. 내일 시험이 있거든요. “I can’t go. I have an exam tomorrow, you see.”', '-더라고요: something I noticed first-hand and am now telling you. 그 식당 가 봤는데 맛있더라고요. “I tried that place and it was really good.”'],
      ex: `제가 말했잖아요.|I told you so.\n오늘 좀 피곤해요. 어제 못 잤거든요.|I’m tired today. I couldn’t sleep last night, you see.\n생각보다 어렵더라고요.|I found it harder than I expected.`,
      watch: 'Said flatly, -잖아요 can sound irritated (“as I’ve said…”). Keep your tone light.',
    },
    s: `
오늘 {일요일이잖아요}!|It’s Sunday, remember?|일요일거든이요,일요일하잖아요
못 가요. 내일 시험이 {있거든요}.|I can’t go. I have an exam tomorrow, you see.|있더라고,있어거든요
그 식당에 가 봤는데 정말 {맛있더라고요}.|I tried that restaurant and it was really good.|맛있어더라고요,맛있는더라고요
제가 {말했잖아요}.|I told you so.|말하았잖아요,말해았어요
지훈이는 성격이 {활발하잖아요}.|Jihoon is outgoing, as you know.|활발해잖아요,활발이잖아요
생각보다 {어렵더라고요}.|I found it harder than I expected.|어려워더라고요,어려더라고요
우리는 정말 {친하거든요}.|We’re really close, you see.|친해거든요,친한거든요`,
    d: { at: 'You and Jihoon had a fight about the dishes. Minji mediates.', lines: `
민지|지훈이하고 싸웠다고 들었는데 괜찮아?|I heard you fought with Jihoon. Are you okay?
알렉스|응. 내가 설거지를 안 했거든. 화가 많이 났더라고.|Yeah. I didn’t do the dishes, you see. He was really angry.
민지|네가 하기로 했잖아!|You said you’d do them!
알렉스|알아. 근데 요즘 회사 일이 많잖아. 솔직히 좀 답답했어.|I know. But you know I’ve had a lot of work. Honestly, I was frustrated.
민지|그럼 솔직하게 말해. 지훈이는 금방 화해하는 성격이거든.|Then tell him honestly. Jihoon’s the type to make up quickly.
알렉스|맞아. 치킨 사 가면 되겠지?|True. If I bring chicken, that’ll do it, right?
민지|당연하지! 치킨은 언제나 답이잖아.|Of course! Chicken is always the answer.` },
    tip: '정 (jeong) is the deep attachment that builds through shared time, meals and even arguments. 정이 들다 means it has set in.',
    say: 'Recommend something you discovered recently and explain why you know.|그 카페 한번 가 보세요. 지난주에 가 봤는데 커피가 정말 맛있더라고요. 제가 커피를 좋아하거든요.|Try that café. I went last week and the coffee was really good. I like coffee, you see.',
  },
  {
    id: '47', title: 'Formal Korean', ko: '잘 부탁드립니다', can: 'Handle interviews, presentations and announcements',
    words: `
면접|job interview|n
지원하다|to apply|v
경력|work experience, career|n
발표|presentation|n
자기소개|self-introduction|n
장점|strong point|n
단점|weak point|n
담당하다|to be in charge of|v
기회|opportunity|n
최선을 다하다|to do one’s best|exp
말씀|words (honorific)|n
말씀드리다|to tell (humble)|v
드리다|to give (humble)|v
저희|we, our (humble)|pron
여러분|everyone, you all|pron`,
    g: {
      id: 'formal', name: '-ㅂ니다 / 습니다', gist: 'the formal style',
      body: ['After a vowel, ㅂ니다: 갑니다, 합니다. After a consonant, 습니다: 먹습니다, 좋습니다. Past: 했습니다. “Will / I shall”: 하겠습니다. Nouns: 입니다.', 'Questions swap 다 for 까: 합니까? 입니까? 좋습니까?', 'You’ll hear it on the news, in announcements, interviews, presentations and the military. In real meetings people mix it with 요, so you don’t need to be formal in every sentence.'],
      ex: `저는 알렉스라고 합니다.|My name is Alex.\n최선을 다하겠습니다.|I will do my best.\n잘 부탁드립니다.|I look forward to working with you.`,
      watch: 'Humble words lower you instead of raising them: 저희 for 우리, 드리다 for 주다, 말씀드리다 for 말하다.',
    },
    s: `
저는 알렉스라고 {합니다}.|My name is Alex.|하습니다,해니다
최선을 {다하겠습니다}.|I will do my best.|다하습니다,다해겠습니다
삼 년 동안 {일했습니다}.|I worked for three years.|일하았습니다,일합었니다
제 장점은 성격이 {좋은} 것입니다.|My strong point is my good personality.|좋는,좋아
이 회사에 {지원하고} 싶습니다.|I would like to apply to this company.|지원해,지원하는
질문이 {있습니까}?|Do you have any questions?|있읍니까,있어니까
저희 팀에서 디자인을 {담당합니다}.|I’m in charge of design on our team.|담당습니다,담당하습니다`,
    d: { at: 'The interview for the permanent position.', lines: `
면접관|자기소개를 해 주시겠습니까?|Would you please introduce yourself?
알렉스|안녕하십니까. 저는 알렉스라고 합니다. 이 회사에서 일 년 동안 일했습니다.|Good morning. My name is Alex. I have worked at this company for one year.
면접관|장점이 무엇입니까?|What is your strong point?
알렉스|제 장점은 포기하지 않는 것입니다. 한국어도 매일 공부하고 있습니다.|My strong point is that I don’t give up. I also study Korean every day.
면접관|단점은요?|And your weak point?
알렉스|실수를 할 때 너무 걱정합니다. 하지만 노력하고 있습니다.|I worry too much when I make mistakes. But I’m working on it.
면접관|좋습니다. 마지막으로 하고 싶은 말씀이 있습니까?|Good. Is there anything you’d like to say in closing?
알렉스|기회를 주시면 최선을 다하겠습니다. 감사합니다.|If you give me the opportunity, I will do my best. Thank you.` },
    tip: 'Hand over and receive things with two hands: business cards, drinks, payment. It says respect without a word.',
    say: 'Give a formal 30-second introduction: name, experience, strong point.|안녕하십니까. 저는 알렉스라고 합니다. 삼 년 동안 디자인을 담당했습니다. 제 장점은 성격이 활발한 것입니다. 잘 부탁드립니다.|Good morning. My name is Alex. I was in charge of design for three years. My strong point is my outgoing personality. I look forward to working with you.',
  },
  {
    id: '48', title: 'Say it all', ko: '공부할수록 재미있어요', can: 'Put complex thoughts together and keep growing without a course',
    words: `
갈수록|as time goes on|adv
느끼다|to feel|v
표현|expression|n
자연스럽다|to be natural|adj|ㅂ irregular: 자연스러워요
완벽하다|to be perfect|adj
부족하다|to be lacking|adj
성장하다|to grow|v
용기|courage|n
도전하다|to take on a challenge|v
의미|meaning|n
소중하다|to be precious|adj
추억|memory (fond)|n
앞으로|from now on|adv
하마터면|nearly, almost (disaster)|adv
눈치|social awareness, tact|n`,
    g: {
      id: 'finale', name: '-(으)ㄹ수록 · -느라고 · -(으)ㄹ 뻔했다', gist: 'the more… · busy doing · nearly did',
      body: ['-(으)ㄹ수록: “the more…”. 들을수록 좋아요, “The more I listen, the better it is.” Often doubled: 하면 할수록.', '-느라고: something took your time and there was a cost. 공부하느라고 못 잤어요, “I was up studying, so I didn’t sleep.”', '-(으)ㄹ 뻔했다: it almost happened. 넘어질 뻔했어요, “I nearly fell.” Often with 하마터면.'],
      ex: `한국어는 공부할수록 재미있어요.|The more I study Korean, the more fun it is.\n일하느라고 전화를 못 받았어요.|I was working, so I couldn’t answer.\n버스를 놓칠 뻔했어요.|I nearly missed the bus.`,
      watch: 'From here, growth comes from volume: read, listen and talk about what you love. Paste lyrics or articles into Read → Your own text and keep mining.',
    },
    s: `
한국어는 {공부할수록} 재미있어요.|The more I study Korean, the more fun it is.|공부하을수록,공부해수록
{일하느라고} 전화를 못 받았어요.|I was busy working, so I couldn’t answer the phone.|일해느라고,일한느라고
하마터면 {넘어질} 뻔했어요.|I nearly fell over.|넘어지는,넘어진
이 노래는 {들을수록} 좋아요.|The more I listen to this song, the better it gets.|듣을수록,들어수록
버스를 {놓칠} 뻔했어요.|I nearly missed the bus.|놓친,놓치을
시험을 {준비하느라고} 바빴어요.|I was busy preparing for the exam.|준비해느라고,준비느라고
앞으로 더 많이 {도전할} 거예요.|From now on I’m going to take on more challenges.|도전하을,도전해`,
    d: { at: 'One year in Seoul. Same café, same table.', lines: `
민지|알렉스, 벌써 일 년이 됐네! 기억나? 여기서 처음 만났잖아.|Alex, it’s been a year already! Remember? This is where we first met.
알렉스|당연하지. 그때는 “저는 알렉스예요”밖에 못 했는데.|Of course. Back then all I could say was “I’m Alex.”
지훈|지금은 농담도 하고 싸움도 하잖아. 하하.|Now you make jokes, and you even argue. Haha.
알렉스|한국어는 공부할수록 어렵지만, 할수록 재미있더라고.|The more I study Korean the harder it gets, but the more I do it, the more fun it is.
민지|처음에 포기할 뻔했잖아. 왜 계속했어?|You almost gave up at first. Why did you keep going?
알렉스|너희하고 이야기하고 싶었거든. 완벽하지 않아도 괜찮더라고.|Because I wanted to talk with you two. I found out it’s okay not to be perfect.
지훈|야, 눈물 날 뻔했다! 자, 우리 우정을 위하여!|Hey, I nearly cried! Come on, to our friendship!
모두|위하여!|Cheers!` },
    tip: '눈치 is reading the room. 눈치가 빠르다 (“quick nunchi”) is high praise. Fluency is half words, half 눈치.',
    say: 'Look back: why you started, what almost stopped you, what you’ll do next.|한국 친구하고 이야기하고 싶어서 한국어를 시작했어요. 너무 어려워서 포기할 뻔했어요. 하지만 할수록 재미있더라고요. 앞으로도 계속할 거예요.|I started Korean because I wanted to talk with Korean friends. It was so hard I nearly gave up. But the more I did, the more fun it was. I’m going to keep going.',
  },
];
