// All study content. To add a unit: add an entry to UNITS with the same shape.
// Word lines:  汉字|pinyin|meaning|category|same-meaning group (optional)
// Sentence lines: 汉字|pinyin|meaning
// Sounds live in audio-*.json, keyed by the Chinese text itself.
const UNITS=[
{n:1,title:"Greetings",zh:"问候",place:"Teahouse",parts:[
 {id:"1a",title:"How characters work",blurb:"Pictures, sound clues and building words",
 words:`普通话|Pǔtōnghuà|Standard Mandarin|char
字|zì|character|char
词|cí|word|char
木|mù|tree / wood|char
林|lín|woods|char
森|sēn|forest|char
山|shān|mountain|char
日|rì|sun / day|char|hao
月|yuè|moon / month|char
明|míng|bright|char
上|shàng|up / above|char
下|xià|down / below|char
女|nǚ|female|char
马|mǎ|horse|char
学|xué|to study / learn|char|study
生|shēng|life / birth|char
老|lǎo|old|char
电|diàn|electricity|char
话|huà|speech / words|char
脑|nǎo|brain|char
火|huǒ|fire|char
车|chē|vehicle|char
电话|diànhuà|telephone|thing|phone
电脑|diànnǎo|computer|thing
火车|huǒchē|train|thing`,
 sents:``,
 notes:[
  {t:"A character is not always a word",b:"字 is one written square. 词 is a word, and most modern words use two squares or more.",f:["电|electricity","话|speech","电话|telephone"]},
  {t:"Same first square, new word",b:"Knowing 电 (electricity) helps you guess the whole family.",f:["电|electricity","脑|brain","电脑|computer"]},
  {t:"Fire + vehicle",f:["火|fire","车|vehicle","火车|train"]},
  {t:"Meaning clue + sound clue",b:"女 (female) hints at the meaning, 马 (mǎ) hints at the sound. This type is called 形声, and most characters work this way.",f:["女|female","马|horse","妈|mother"]},
  {t:"More trees, more forest",b:"木 is one tree, 林 is two, 森 is three.",f:["木|tree","林|woods","森|forest"]}],
 six:[["象形","xiàngxíng","Pictogram","a drawing of the thing: 日 月 木 山"],["指事","zhǐshì","Ideogram","a symbol that points to an idea: 上 下"],["会意","huìyì","Compound","meanings added together: 日 + 月 = 明, 木 + 木 = 林"],["形声","xíngshēng","Phono-semantic","meaning clue + sound clue: 妈"],["转注","zhuǎnzhù","Transfer","related characters with extended meanings"],["假借","jiǎjiè","Loan","borrowed for its sound"]],
 scripts:[["甲骨文","Oracle bone","carved on bones and turtle shells"],["金文","Bronze","on ritual vessels"],["篆书","Seal","standardised in the Qin dynasty"],["隶书","Clerical","simplified for official writing"],["楷书","Regular","the standard square shape"]],
 tones:1},
 {id:"1b",title:"Saying hello",blurb:"Hello, good morning, how are you",
 words:`你好|nǐ hǎo|hello|greet
早上好|zǎoshang hǎo|good morning|greet|morning
早安|zǎo'ān|good morning (short, polite)|greet|morning
早|zǎo|morning! (casual)|greet|morning
下午好|xiàwǔ hǎo|good afternoon|greet
晚上好|wǎnshang hǎo|good evening|greet
你好吗|nǐ hǎo ma|how are you?|greet
我很好|wǒ hěn hǎo|I am very well|greet
你呢|nǐ ne|and you?|greet
谢谢|xièxie|thank you|greet
你|nǐ|you|pron|you
我|wǒ|I / me|pron
好|hǎo|good|gram
很|hěn|very|gram
也|yě|also / too|gram
吗|ma|(makes a yes/no question)|gram`,
 sents:`你好吗？|Nǐ hǎo ma?|How are you?
我很好，谢谢。你呢？|Wǒ hěn hǎo, xièxie. Nǐ ne?|I am very well, thank you. And you?
我也很好。|Wǒ yě hěn hǎo.|I am also very well.`,
 notes:[
  {t:"Time of day + 好",b:"Put the time word first, then 好.",f:["早上|morning","好|good","早上好|good morning"]},
  {t:"Add 吗 to ask",b:"Any statement plus 吗 becomes a yes/no question.",f:["你好|hello","吗|?","你好吗|how are you?"]},
  {t:"也 goes before the describing word",b:"我也很好 means I am also very well. Never put 也 at the end."},
  {t:"你好 sounds like ní hǎo",b:"Two dipping tones in a row: the first one rises. The writing stays nǐ hǎo."}]},
 {id:"1c",title:"Names and goodbyes",blurb:"My name is, nice to meet you, see you",
 words:`叫|jiào|to be called|verb
名字|míngzi|name|thing
什么|shénme|what|qw
你叫什么名字|nǐ jiào shénme míngzi|what is your name?|greet
很高兴认识你|hěn gāoxìng rènshi nǐ|nice to meet you|greet
高兴|gāoxìng|glad / happy|gram
认识|rènshi|to know (a person)|verb
不客气|bú kèqi|you're welcome|greet
再见|zàijiàn|goodbye|greet
明天见|míngtiān jiàn|see you tomorrow|greet
下次见|xià cì jiàn|see you next time|greet`,
 sents:`你叫什么名字？|Nǐ jiào shénme míngzi?|What is your name?
我叫 Anna。你呢？|Wǒ jiào Anna. Nǐ ne?|My name is Anna. And you?
我叫 Daniel。很高兴认识你。|Wǒ jiào Daniel. Hěn gāoxìng rènshi nǐ.|My name is Daniel. Nice to meet you.
我也很高兴认识你。|Wǒ yě hěn gāoxìng rènshi nǐ.|Nice to meet you too.
我是学生。|Wǒ shì xuésheng.|I am a student.`,
 notes:[
  {t:"我叫 or 我是",b:"我叫 + your name. 我是 + what you are, such as 学生."},
  {t:"The question word sits where the answer goes",b:"你叫什么名字 is literally “you are called what name?”"},
  {t:"谢谢, then 不客气",b:"Thank you, then you're welcome. 不 (not) + 客气 (polite): no need to be so polite."},
  {t:"Time + 见",b:"明天见 see you tomorrow. 下次见 see you next time. 再见 see you again."}]},
 {id:"1d",title:"In the classroom",blurb:"Please listen, say it again, I don't understand",
 words:`老师|lǎoshī|teacher|job
同学|tóngxué|classmate|people
学生|xuésheng|student|job
老师好|lǎoshī hǎo|hello, teacher|greet
请|qǐng|please|class
请听|qǐng tīng|please listen|class
请说|qǐng shuō|please speak|class
请读|qǐng dú|please read|class
请写|qǐng xiě|please write|class
请看|qǐng kàn|please look|class
请重复|qǐng chóngfù|please repeat|class|repeat
再说一次|zài shuō yí cì|say it again|class|repeat
可以吗|kěyǐ ma|is it okay? / may I?|class
我明白了|wǒ míngbái le|I understand|class
我不明白|wǒ bù míngbái|I don't understand|class
我不知道|wǒ bù zhīdào|I don't know|class
不好意思|bù hǎoyìsi|excuse me / sorry|greet`,
 sents:`老师好！|Lǎoshī hǎo!|Hello, teacher!
老师，请再说一次。|Lǎoshī, qǐng zài shuō yí cì.|Teacher, please say it again.
老师，我不明白。|Lǎoshī, wǒ bù míngbái.|Teacher, I don't understand.`,
 notes:[
  {t:"请 + action",b:"Spot 请 first, then read the action: 听 listen, 说 speak, 读 read, 写 write, 看 look."},
  {t:"Look for 讠 (speech)",b:"请, 说, 读, 话, 谢 and 谁 all carry 讠 on the left. They are all about talking."},
  {t:"听 has a mouth, 看 has an eye",b:"听 (listen) starts with 口. 看 (look) has 目, an eye, at the bottom."}]}]},
{n:2,title:"Meeting people",zh:"认识人",place:"Courtyard",parts:[
 {id:"2a",title:"My family and friends",blurb:"This is my mother, do you have a brother",
 words:`家|jiā|family / home|fam|home
家人|jiārén|family members|fam|home
爸爸|bàba|father / dad|fam
妈妈|māma|mother / mum|fam
哥哥|gēge|older brother|fam
弟弟|dìdi|younger brother|fam
姐姐|jiějie|older sister|fam
妹妹|mèimei|younger sister|fam
丈夫|zhàngfu|husband|fam
妻子|qīzi|wife|fam
儿子|érzi|son|fam
女儿|nǚ'ér|daughter|fam
朋友|péngyou|friend|people|friend
好朋友|hǎo péngyou|good friend|people|friend
大学同学|dàxué tóngxué|university classmate|people
室友|shìyǒu|roommate|people
这|zhè|this|gram
是|shì|to be (is / am / are)|verb
的|de|(shows belonging, like 's)|gram
我的|wǒ de|my / mine|pron
他|tā|he / him|pron
她|tā|she / her|pron
有|yǒu|to have|verb
没有|méiyǒu|do not have|verb
人|rén|person / people|people
个|gè|(general counting word)|gram|mw`,
 sents:`这是我的妈妈。|Zhè shì wǒ de māma.|This is my mother.
这是我的爸爸。|Zhè shì wǒ de bàba.|This is my father.
这是我的哥哥。|Zhè shì wǒ de gēge.|This is my older brother.
这是我的姐姐。|Zhè shì wǒ de jiějie.|This is my older sister.
这是我的妹妹。|Zhè shì wǒ de mèimei.|This is my younger sister.
这是我的朋友，他叫 David。|Zhè shì wǒ de péngyou, tā jiào David.|This is my friend. His name is David.
这是我的朋友，她叫 Amy。|Zhè shì wǒ de péngyou, tā jiào Amy.|This is my friend. Her name is Amy.
你家有几个人？|Nǐ jiā yǒu jǐ ge rén?|How many people are in your family?
我家有五个人。|Wǒ jiā yǒu wǔ ge rén.|There are five people in my family.
这是谁？|Zhè shì shéi?|Who is this?
你有哥哥吗？|Nǐ yǒu gēge ma?|Do you have an older brother?
有，我有一个哥哥。|Yǒu, wǒ yǒu yí ge gēge.|Yes, I have an older brother.
你有姐姐吗？|Nǐ yǒu jiějie ma?|Do you have an older sister?
她是我的好朋友。|Tā shì wǒ de hǎo péngyou.|She is my good friend.
她是我的室友。|Tā shì wǒ de shìyǒu.|She is my roommate.
他是我的同学。|Tā shì wǒ de tóngxué.|He is my classmate.`,
 notes:[
  {t:"Older or younger, always",b:"Mandarin has no plain word for “brother” or “sister”. Older: 哥哥 and 姐姐. Younger: 弟弟 and 妹妹."},
  {t:"他 and 她 sound the same",b:"Both are tā. 亻 on the left means person: he. 女 on the left means female: she. You can only tell them apart in writing."},
  {t:"Look for 女",b:"妈 姐 妹 妻 她 all have 女 (female) on the left or at the bottom."},
  {t:"我 + 的 = my",b:"The person, then 的, then the thing or person: 我的朋友 my friend.",f:["我|I","的|'s","我的|my"]}]},
 {id:"2b",title:"Questions",blurb:"Who, where, how many, when, why",
 words:`谁|shéi|who|qw
谁的|shéi de|whose|qw
哪|nǎ|which|qw
哪里|nǎlǐ|where|qw|where
哪儿|nǎr|where (northern)|qw|where
哪国人|nǎ guó rén|which nationality|qw
几|jǐ|how many (small number)|qw|howmany
多少|duōshao|how many / how much|qw|howmany
多大|duō dà|how old (adults)|qw|howold
几岁|jǐ suì|how old (children)|qw|howold
怎么|zěnme|how|qw
为什么|wèishénme|why|qw
什么时候|shénme shíhou|when|qw
因为|yīnwèi|because|gram
喜欢|xǐhuan|to like|verb
书|shū|book|thing
手机|shǒujī|mobile phone|thing|phone
学校|xuéxiào|school|place
中文|Zhōngwén|Chinese language|thing
有趣|yǒuqù|interesting|gram
坐巴士|zuò bāshì|take the bus|act
去|qù|to go|verb
坐|zuò|to sit / take (a bus)|verb
做|zuò|to do|verb
您|nín|you (polite)|pron|you
国|guó|country|place
岁|suì|years old|gram
马来西亚人|Mǎláixīyà rén|Malaysian|nation
中国人|Zhōngguó rén|Chinese person|nation
日本人|Rìběn rén|Japanese person|nation
韩国人|Hánguó rén|Korean person|nation
不是|bú shì|is not / no|gram`,
 sents:`他是谁？|Tā shì shéi?|Who is he?
他是我的朋友。|Tā shì wǒ de péngyou.|He is my friend.
这是谁的书？|Zhè shì shéi de shū?|Whose book is this?
这是我的手机。|Zhè shì wǒ de shǒujī.|This is my phone.
你是哪国人？|Nǐ shì nǎ guó rén?|Which country are you from?
我是马来西亚人。|Wǒ shì Mǎláixīyà rén.|I am Malaysian.
他是中国人。|Tā shì Zhōngguó rén.|He is Chinese.
你在哪里？|Nǐ zài nǎlǐ?|Where are you?
我在学校。|Wǒ zài xuéxiào.|I am at school.
你有几个兄弟姐妹？|Nǐ yǒu jǐ ge xiōngdì jiěmèi?|How many siblings do you have?
你们班有多少学生？|Nǐmen bān yǒu duōshao xuésheng?|How many students are in your class?
你多大？|Nǐ duō dà?|How old are you?
我二十岁。|Wǒ èrshí suì.|I am 20 years old.
你怎么去学校？|Nǐ zěnme qù xuéxiào?|How do you go to school?
我坐巴士去学校。|Wǒ zuò bāshì qù xuéxiào.|I go to school by bus.
你为什么学中文？|Nǐ wèishénme xué Zhōngwén?|Why are you learning Chinese?
因为我喜欢中文。|Yīnwèi wǒ xǐhuan Zhōngwén.|Because I like Chinese.
因为中文很有趣。|Yīnwèi Zhōngwén hěn yǒuqù.|Because Chinese is interesting.
你什么时候上中文课？|Nǐ shénme shíhou shàng Zhōngwén kè?|When do you have Chinese class?
我星期一上中文课。|Wǒ xīngqīyī shàng Zhōngwén kè.|I have Chinese class on Monday.
你是学生吗？|Nǐ shì xuésheng ma?|Are you a student?
不是，我不是学生。|Bú shì, wǒ bú shì xuésheng.|No, I am not a student.`,
 notes:[
  {t:"Swap the answer for the question word",b:"他是我的朋友 becomes 他是谁. Nothing else moves."},
  {t:"吗 or a question word, not both",b:"吗 asks yes or no. 什么, 谁, 哪 and 几 ask for information, so no 吗."},
  {t:"几 or 多少",b:"几 is for small numbers, usually under 10, and takes a counting word: 几个人. 多少 is for bigger or unknown amounts."},
  {t:"多大 or 几岁",b:"Ask adults 你多大. Ask young children 你几岁."},
  {t:"Country + 人",b:"The country, then 人 (person), gives the nationality.",f:["中国|China","人|person","中国人|Chinese person"]},
  {t:"什么 hides inside two others",b:"什么 what, 为什么 why, 什么时候 when. Read to the end before you answer."}]},
 {id:"2c",title:"Jobs",blurb:"Doctor, nurse, driver, engineer",
 words:`工作|gōngzuò|work / job|act|job
医生|yīshēng|doctor|job
护士|hùshi|nurse|job
律师|lǜshī|lawyer|job
工程师|gōngchéngshī|engineer|job
警察|jǐngchá|police officer|job
商人|shāngrén|businessperson|job
经理|jīnglǐ|manager|job
司机|sījī|driver|job
会计|kuàijì|accountant|job
社会工作者|shèhuì gōngzuòzhě|social worker|job`,
 sents:`你做什么工作？|Nǐ zuò shénme gōngzuò?|What work do you do?
我是老师。|Wǒ shì lǎoshī.|I am a teacher.
他是老师吗？|Tā shì lǎoshī ma?|Is he a teacher?
她是医生。|Tā shì yīshēng.|She is a doctor.`,
 notes:[
  {t:"师 means an expert",b:"老师 teacher, 律师 lawyer, 工程师 engineer. All three end in 师."},
  {t:"医生 or 学生",b:"Both end in 生. 医 is medicine, 学 is study."},
  {t:"会计 is kuàijì",b:"会 is usually huì, but in accountant it is kuài. Listen for the k."},
  {t:"Ask with 做什么工作",b:"To ask someone's job say 你做什么工作. Your slides mark 你是什么 as wrong for this."}]}]},
{n:3,title:"Numbers, dates and time",zh:"数字、日期、时间",place:"Clock tower",parts:[
 {id:"3a",title:"Numbers",blurb:"0 to 9,999, and when 2 is 两",
 words:`零|líng|0 (zero)|num
一|yī|1 (one)|num
二|èr|2 (counting)|num|two
三|sān|3 (three)|num
四|sì|4 (four)|num
五|wǔ|5 (five)|num
六|liù|6 (six)|num
七|qī|7 (seven)|num
八|bā|8 (eight)|num
九|jiǔ|9 (nine)|num
十|shí|10 (ten)|num
两|liǎng|2 (of something)|num|two
百|bǎi|hundred|num
千|qiān|thousand|num
万|wàn|ten thousand|num
两杯奶茶|liǎng bēi nǎichá|two cups of milk tea|thing`,
 sents:``,
 notes:[
  {t:"11 to 99 is simple maths",b:"十五 is 10 + 5. 五十 is 5 × 10. 二十三 is 2 × 10 + 3.",f:["二十|20","三|3","二十三|23"]},
  {t:"二 for counting, 两 for things",b:"二 in counting, phone numbers and dates. 两 before a counting word or a time: 两点, 两个, 两杯. For 200, both 二百 and 两百 are fine."},
  {t:"Say the zero in the middle, once",b:"105 is 一百零五. 5,002 is 五千零二, with one 零 for two zeros. 380 is 三百八十, with no 零 at the end."}],
 toy:"num"},
 {id:"3b",title:"Days and dates",blurb:"Monday, March, today, my birthday",
 words:`年|nián|year|date
号|hào|day of the month (spoken)|date|hao
星期|xīngqī|week|date
星期一|xīngqī yī|Monday|day
星期二|xīngqī èr|Tuesday|day
星期三|xīngqī sān|Wednesday|day
星期四|xīngqī sì|Thursday|day
星期五|xīngqī wǔ|Friday|day
星期六|xīngqī liù|Saturday|day
星期天|xīngqī tiān|Sunday (spoken)|day|sun
星期日|xīngqī rì|Sunday (formal)|day|sun
星期几|xīngqī jǐ|what day of the week?|qw
今天|jīntiān|today|date
明天|míngtiān|tomorrow|date
昨天|zuótiān|yesterday|date
这个星期|zhège xīngqī|this week|date
下个星期|xià ge xīngqī|next week|date
上个星期|shàng ge xīngqī|last week|date
周末|zhōumò|weekend|date
生日|shēngrì|birthday|date
日期|rìqī|date|date
几月几号|jǐ yuè jǐ hào|what month, what day?|qw
一月|yī yuè|January|month
二月|èr yuè|February|month
三月|sān yuè|March|month
四月|sì yuè|April|month
五月|wǔ yuè|May|month
六月|liù yuè|June|month
七月|qī yuè|July|month
八月|bā yuè|August|month
九月|jiǔ yuè|September|month
十月|shí yuè|October|month
十一月|shíyī yuè|November|month
十二月|shí'èr yuè|December|month`,
 sents:`今天星期几？|Jīntiān xīngqī jǐ?|What day is it today?
今天星期五。|Jīntiān xīngqī wǔ.|Today is Friday.
今天是几月几号？|Jīntiān shì jǐ yuè jǐ hào?|What is today's date?
今天是十月二十三号。|Jīntiān shì shí yuè èrshísān hào.|Today is 23 October.
你的生日是几月几号？|Nǐ de shēngrì shì jǐ yuè jǐ hào?|When is your birthday?
我的生日是五月十五号。|Wǒ de shēngrì shì wǔ yuè shíwǔ hào.|My birthday is 15 May.
二零二六年|èr líng èr liù nián|the year 2026
一九九八年|yī jiǔ jiǔ bā nián|the year 1998`,
 notes:[
  {t:"Big to small",b:"Year, month, day, then weekday: 年 → 月 → 号 → 星期. The opposite of how we write it in English."},
  {t:"Weekdays are numbered",b:"星期 + 一 to 六. Sunday is 星期天 (spoken) or 星期日 (formal). Never 星期七."},
  {t:"Month = number + 月",b:"三月 is March. Read the number and count."},
  {t:"Years go digit by digit",b:"2026 is 二零二六年."},
  {t:"上 last, 这 this, 下 next",b:"上个星期 last week, 这个星期 this week, 下个星期 next week. 上 also means up and 下 down."}],
 toy:"cal"},
 {id:"3c",title:"Telling the time",blurb:"3 o'clock, half past, a quarter",
 words:`现在|xiànzài|now|time
现在几点|xiànzài jǐ diǎn|what time is it now?|qw
点|diǎn|o'clock|time
分|fēn|minute|time
半|bàn|half (past)|time
刻|kè|quarter (15 minutes)|time
早上|zǎoshang|morning (early)|time|am
上午|shàngwǔ|morning (before noon)|time|am
中午|zhōngwǔ|noon|time
下午|xiàwǔ|afternoon|time
晚上|wǎnshang|evening / night|time`,
 sents:`现在几点？|Xiànzài jǐ diǎn?|What time is it now?
现在三点。|Xiànzài sān diǎn.|It is 3:00 now.
上午八点|shàngwǔ bā diǎn|8:00 in the morning
中午十二点|zhōngwǔ shí'èr diǎn|12:00 noon
下午两点半|xiàwǔ liǎng diǎn bàn|2:30 in the afternoon
晚上九点|wǎnshang jiǔ diǎn|9:00 in the evening`,
 notes:[
  {t:"Hour + 点, minutes + 分",b:"三点十分 is 3:10. 七点半 is 7:30. 四点一刻 is 4:15, the same as 四点十五分."},
  {t:"2 o'clock is 两点",b:"Always 两点, never 二点."},
  {t:"Part of the day comes first",b:"下午两点, not 两点下午."},
  {t:"The five parts of the day",b:"早上 6 to 9, 上午 9 to 12, 中午 12 to 1, 下午 1 to 6, 晚上 from 6. These are the ranges on your slides."}],
 toy:"clock"},
 {id:"3d",title:"Schedules",blurb:"Class at 8, free on Saturday",
 words:`课|kè|class / course|sched|class
上课|shàngkè|to have class|sched|class
下课|xiàkè|to finish class|sched
开始|kāishǐ|to start|sched
结束|jiéshù|to end / finish|sched
时间|shíjiān|time|sched
有空|yǒu kòng|to be free|sched
忙|máng|busy|sched
可以|kěyǐ|can / okay|gram`,
 sents:`你几点上课？|Nǐ jǐ diǎn shàngkè?|What time do you have class?
我八点上课。|Wǒ bā diǎn shàngkè.|I have class at 8:00.
你星期几上课？|Nǐ xīngqī jǐ shàngkè?|What day do you have class?
我星期三上课。|Wǒ xīngqī sān shàngkè.|I have class on Wednesday.
你的课几点开始？|Nǐ de kè jǐ diǎn kāishǐ?|What time does your class start?
我的课八点开始。|Wǒ de kè bā diǎn kāishǐ.|My class starts at 8:00.
你什么时候有空？|Nǐ shénme shíhou yǒu kòng?|When are you free?
我星期六有空。|Wǒ xīngqī liù yǒu kòng.|I am free on Saturday.
我星期六下午有空。|Wǒ xīngqī liù xiàwǔ yǒu kòng.|I am free on Saturday afternoon.
我晚上有空。|Wǒ wǎnshang yǒu kòng.|I am free in the evening.
下午三点可以吗？|Xiàwǔ sān diǎn kěyǐ ma?|Is 3:00 p.m. okay?`,
 notes:[
  {t:"Who, when, action",b:"我 + 八点 + 上课. The time always sits before the action."},
  {t:"上课 starts, 下课 ends",b:"上 for going up to class, 下 for coming out of it."},
  {t:"有空 or 忙",b:"有空 is free, literally “have space”. 忙 is busy."}]}]},
{n:4,title:"Family and daily life",zh:"家庭与日常",place:"Home",parts:[
 {id:"4a",title:"The whole family",blurb:"Grandparents, siblings, how many of us",
 words:`爷爷|yéye|grandfather (father's side)|fam|gf
奶奶|nǎinai|grandmother (father's side)|fam|gm
外公|wàigōng|grandfather (mother's side)|fam|gf
外婆|wàipó|grandmother (mother's side)|fam|gm
兄弟|xiōngdì|brothers|fam|sib
姐妹|jiěmèi|sisters|fam|sib
兄弟姐妹|xiōngdì jiěmèi|siblings|fam|sib
亲戚|qīnqi|relatives|fam
那|nà|that|gram
口|kǒu|(counting word for family)|gram|mw
和|hé|and (between nouns)|gram`,
 sents:`这是我的爸爸。|Zhè shì wǒ de bàba.|This is my father.
那是我的妈妈。|Nà shì wǒ de māma.|That is my mother.
那是谁？|Nà shì shéi?|Who is that?
那是我的哥哥。|Nà shì wǒ de gēge.|That is my older brother.
你家有几口人？|Nǐ jiā yǒu jǐ kǒu rén?|How many people are in your family?
我家有四口人。|Wǒ jiā yǒu sì kǒu rén.|There are four people in my family.
我家有五口人。|Wǒ jiā yǒu wǔ kǒu rén.|There are five people in my family.
我有一个哥哥。|Wǒ yǒu yí ge gēge.|I have an older brother.
我有两个弟弟。|Wǒ yǒu liǎng ge dìdi.|I have two younger brothers.
我没有妹妹。|Wǒ méiyǒu mèimei.|I do not have a younger sister.
我有一个弟弟和一个妹妹。|Wǒ yǒu yí ge dìdi hé yí ge mèimei.|I have a younger brother and a younger sister.
你的爸爸做什么工作？|Nǐ de bàba zuò shénme gōngzuò?|What does your father do?
我的爸爸是老师。|Wǒ de bàba shì lǎoshī.|My father is a teacher.`,
 notes:[
  {t:"Father's side or mother's side",b:"爷爷 and 奶奶 are your father's parents. 外公 and 外婆 are your mother's. 外 means outside, so 外 = mother's side."},
  {t:"个 or 口",b:"Unit 2 asks 你家有几个人, Unit 4 asks 你家有几口人. Both mean how many people are in your family. 个 counts people in general. 口 (mouth) is the special one for family members."},
  {t:"没有, never 不有",b:"To say you don't have something, use 没有. 我没有弟弟."},
  {t:"这 near, 那 far",b:"这是 this is. 那是 that is."},
  {t:"和 joins nouns only",b:"爸爸和妈妈 is right. Don't use 和 to join two sentences."},
  {t:"的 can drop for close family",b:"我妈妈 and 我的妈妈 are both right. Your notes suggest keeping 的 while you're learning."}],
 toy:"tree"},
 {id:"4b",title:"My day",blurb:"Wake up, eat, study, sleep",
 words:`起床|qǐchuáng|to get up|act
刷牙|shuāyá|to brush teeth|act
洗脸|xǐliǎn|to wash your face|act
洗澡|xǐzǎo|to shower / bathe|act
穿衣服|chuān yīfu|to get dressed|act
吃早餐|chī zǎocān|to eat breakfast|act
吃午餐|chī wǔcān|to eat lunch|act
吃晚餐|chī wǎncān|to eat dinner|act
吃饭|chīfàn|to eat a meal|act
喝水|hē shuǐ|to drink water|act
回家|huí jiā|to go home|act
休息|xiūxi|to rest|act
睡觉|shuìjiào|to go to sleep|act
学习|xuéxí|to study|act|study
做作业|zuò zuòyè|to do homework|act
看书|kàn shū|to read a book|act
看电视|kàn diànshì|to watch TV|act
看电影|kàn diànyǐng|to watch a movie|act
聊天|liáotiān|to chat|act
买东西|mǎi dōngxi|to go shopping|act
去公园|qù gōngyuán|to go to the park|act
旅行|lǚxíng|to travel|act
每天|měitiān|every day|time
在|zài|at / in|gram
一起|yìqǐ|together|gram`,
 sents:`我早上七点起床。|Wǒ zǎoshang qī diǎn qǐchuáng.|I get up at 7:00 a.m.
我下午一点吃午餐。|Wǒ xiàwǔ yī diǎn chī wǔcān.|I eat lunch at 1:00 p.m.
我晚上十点睡觉。|Wǒ wǎnshang shí diǎn shuìjiào.|I go to sleep at 10:00 p.m.
我每天学习。|Wǒ měitiān xuéxí.|I study every day.
我爸爸每天工作。|Wǒ bàba měitiān gōngzuò.|My father works every day.
我在家。|Wǒ zài jiā.|I am at home.
我爸爸在工作。|Wǒ bàba zài gōngzuò.|My father is working.
我和妈妈一起吃饭。|Wǒ hé māma yìqǐ chīfàn.|My mother and I eat together.
我和朋友一起看电影。|Wǒ hé péngyou yìqǐ kàn diànyǐng.|My friend and I watch a movie together.
你每天几点起床？|Nǐ měitiān jǐ diǎn qǐchuáng?|What time do you get up every day?
我每天七点起床。|Wǒ měitiān qī diǎn qǐchuáng.|I get up at 7:00 every day.
你几点回家？|Nǐ jǐ diǎn huí jiā?|What time do you go home?
我下午五点回家。|Wǒ xiàwǔ wǔ diǎn huí jiā.|I go home at 5:00 p.m.`,
 notes:[
  {t:"Who, when, action",b:"我 + 早上七点 + 起床. English puts the time last; Mandarin puts it before the action."},
  {t:"吃 + meal",b:"早 early, 午 noon, 晚 late: 早餐 breakfast, 午餐 lunch, 晚餐 dinner."},
  {t:"看 does three jobs",b:"看书 read, 看电视 watch TV, 看电影 watch a movie. 视 is TV, 影 (shadow) is movie."},
  {t:"氵 means water",b:"洗脸, 洗澡: the three drops on the left of 洗 tell you water is involved."},
  {t:"和 … 一起",b:"我和妈妈一起吃饭. Person A 和 person B 一起 action."},
  {t:"在 has two uses",b:"在 + place: 我在家, I am at home. 在 + action: 我爸爸在工作, he is working right now."}],
 toy:"day"}]}
];

// Memory tricks for the look of a word (tricks, not history).
const HINT={
"木":"A trunk with branches and roots","山":"Three peaks","日":"The sun as a box with a line","月":"A moon with two lines","上":"The mark is above the line","下":"The mark is below the line","明":"日 sun + 月 moon = bright","林":"Two trees","森":"Three trees","火":"A flame with two sparks","马":"Mā without the 女","车":"A cart seen from above",
"你好":"你 you + 好 good","早":"日 sun just over 十","早上好":"Starts with 早, the rising sun","早安":"早 morning + 安 peace","下午好":"下 after + 午 noon","晚上好":"晚 has 日 on the left, the sun going away","你好吗":"你好 + 吗, the question ending","谢谢":"The same square twice, with 讠 speech","你":"亻 person on the left","我":"Busy square with a long slash","好":"女 + 子, woman and child","很":"彳 on the left","也":"One hook, no left part","吗":"口 mouth + 马 = a spoken question",
"叫":"口 mouth: calling out","名字":"名 has 口 below, 字 has a roof","什么":"Two simple squares, 么 ends it","高兴":"高 looks like a tall tower","认识":"Both squares have 讠","不客气":"Starts with 不 not","再见":"再 again + 见 see","明天见":"明天 tomorrow + 见 see","下次见":"下 next + 次 time + 见 see",
"老师":"师 is the ending for experts","同学":"同 same + 学 study","学生":"学 study + 生 person","请":"讠 speech + 青","请听":"听 has 口 on the left","请说":"说 has 讠 on the left","请读":"读 has 讠, with 卖 on the right","请写":"写 has a lid on top","请看":"看 has an eye 目 below","请重复":"Two dense squares after 请","再说一次":"再 again + 说 say + 一次 once","可以吗":"可以 can + 吗 ?","我明白了":"Ends in 了, no 不","我不明白":"Has 不 not","我不知道":"不 not + 知道 know","不好意思":"不好 at the start, four squares",
"家":"A roof on top","家人":"家 home + 人 people","爸爸":"父 father on top","妈妈":"女 female + 马 mǎ for the sound","哥哥":"可 stacked twice","弟弟":"Two dots on top, like little horns","姐姐":"女 + 且","妹妹":"女 + 未","丈夫":"Two simple squares, 夫 is a man","妻子":"妻 has 女 below","儿子":"儿 two legs + 子","女儿":"女 female + 儿 child","朋友":"朋 is two moons side by side","室友":"室 has a roof: room + friend","这":"The path 辶 wraps under","是":"日 on top","的":"白 on the left","他":"亻 person: he","她":"女 female: she","有":"月 below","没有":"没 has 氵, then 有","人":"Two legs walking","个":"A person 人 over one line",
"谁":"讠 speech on the left","谁的":"谁 who + 的 's","哪":"口 + 那: the mouth asks which","哪里":"哪 which + 里 inside","哪国人":"哪 which + 国 country + 人 person","几":"Like a small table","多少":"多 many + 少 few","多大":"多 how + 大 big","几岁":"几 how many + 岁 years","怎么":"怎 has 心 heart below","为什么":"为 for + 什么 what","什么时候":"什么 what + 时候 time","因为":"因 is a box with 大 inside","喜欢":"喜 is tall and full","书":"One flowing shape with a dot, top right","手机":"手 hand + 机 machine","学校":"学 study + 校, which has 木","中文":"中 middle + 文 writing","坐巴士":"坐: two people 人 sitting on 土","国":"A box border with 玉 inside","岁":"山 on top","马来西亚人":"Starts with 马, five squares","中国人":"中国 middle country","日本人":"日 sun first","韩国人":"韩 is the dense one","不是":"不 not + 是",
"工作":"工 looks like a steel beam","医生":"医 is a box with an arrow in it","护士":"护 has a hand 扌","律师":"律 has 彳, then 师","工程师":"工 beam … 师 expert","警察":"The densest pair","商人":"商 business + 人 person","经理":"经 has 纟 silk","司机":"司 + 机 machine","会计":"会 + 计, which has 讠","社会工作者":"Five squares with 工作 inside",
"零":"雨 rain on top","一":"One line","二":"Two lines","三":"Three lines","四":"A window with curtains","五":"Someone sitting on a stool","六":"A stick figure jumping","七":"An upside-down 7","八":"An open door","九":"A person bowing low","十":"A plus sign","两":"Two small people in a doorway","百":"一 over 白","千":"十 with a cap","万":"Three strokes, like a flying flag",
"号":"口 on top","星期":"星 star: 日 over 生","今天":"今 has a roof shape 人","明天":"明 bright: sun and moon","昨天":"昨 also has 日, with 乍","周末":"末 looks like a tree with a long top","生日":"生 birth + 日 day",
"点":"Four dots below: 灬","分":"八 over 刀, a knife that splits","半":"A line cut down the middle","刻":"刂 knife on the right","早上":"早 early","上午":"上 before + 午 noon","中午":"中 middle + 午 noon","下午":"下 after + 午 noon","晚上":"晚 late","现在":"现 has 见",
"上课":"上 + 课","下课":"下 + 课","开始":"开 looks like an open gate","结束":"束 is a tied-up bundle","时间":"间 is a door 门 with 日","有空":"有 have + 空 empty space","忙":"忄 heart on the left","可以":"可 has a mouth inside",
"爷爷":"父 father on top","奶奶":"女 + 乃","外公":"外 outside + 公","外婆":"外 outside + 婆 (女 below)","亲戚":"亲 stands tall, 戚 is dense","那":"No mouth 口, so it's that, not which","口":"An open mouth","和":"禾 + 口","兄弟":"兄 is a mouth on legs","姐妹":"Both have 女",
"起床":"起 has 走 walk; 床 is a bed under a roof","刷牙":"牙 tooth","洗脸":"洗 water + 脸 face","洗澡":"Both have 氵 water","穿衣服":"衣 clothes","吃早餐":"早 early","吃午餐":"午 noon","吃晚餐":"晚 late","吃饭":"吃 has 口 mouth, 饭 is the meal","喝水":"水 water at the end","回家":"回 a box in a box, then 家","休息":"休: a person 亻 leaning on a tree 木","睡觉":"睡 has an eye 目","学习":"学 + 习","做作业":"Ends in 业","看书":"看 + 书 book","看电视":"视 at the end","看电影":"影 at the end, with three slashes","聊天":"聊 has an ear 耳","买东西":"东 east + 西 west = things","去公园":"园 is a boxed garden","旅行":"行 go","每天":"每 every + 天 day","在":"土 earth at the bottom right","一起":"一 one + 起",
"星期天":"天 sky ends it","星期日":"日 sun ends it: Sun-day","有趣":"有 + 趣","去":"土 on top","坐":"Two people 人 sitting on 土","做":"亻 person on the left, busy doing","您":"你 with a heart 心 under it"
};

// Written questions. q, options (first is right), why, u = unit. {w:[..]} words it tests.
const MCQ=[
[1,"Which mark turns a statement into a yes/no question?",["吗","呢","也","的"],"吗 goes at the very end: 你好 → 你好吗？"],
[1,"What is Pinyin?",["Roman letters that show how Mandarin sounds","The oldest form of Chinese writing","A set of simplified characters","A Chinese dialect"],"Pinyin spells the sound with Roman letters and tone marks."],
[1,"How many basic tones does Mandarin have, not counting the light neutral one?",["4","2","6","8"],"High, rising, falling-rising, falling: mā má mǎ mà."],
[1,"Which one is the 3rd tone (falls, then rises)?",["mǎ","mā","má","mà"],"The mark ˇ draws the shape: down, then up."],
[1,"Which one is the 1st tone (high and level)?",["mā","má","mǎ","mà"],"The flat mark ¯ is the flat tone."],
[1,"Which one is the 4th tone (falling)?",["mà","mā","má","mǎ"],"The mark ` drops, and so does the voice."],
[1,"妈 is built from 女 and 马. What does 马 give?",["A clue to the sound","A clue to the meaning","The tone mark","Nothing"],"女 (female) is the meaning clue. 马 mǎ is the sound clue."],
[1,"木 → 林 → 森 means…",["tree → woods → forest","sun → moon → bright","fire → car → train","up → middle → down"],"One tree, two trees, three trees."],
[1,"Which characters are pictograms, drawn from the thing itself?",["山 and 木","上 and 下","妈 and 请","明 and 林"],"山 is three peaks, 木 is a tree. 上 and 下 point to an idea instead."],
[1,"上 and 下 belong to which type?",["指事, symbols that point to an idea","象形, drawings of a thing","形声, meaning plus sound","假借, borrowed for sound"],"They show an idea (up, down), not an object."],
[1,"Which is the oldest form of Chinese writing?",["甲骨文 oracle bone script","楷书 regular script","隶书 clerical script","篆书 seal script"],"甲骨文 was carved on bones and turtle shells in the Shang period."],
[1,"Which script was standardised in the Qin dynasty?",["篆书 seal script","甲骨文 oracle bone script","金文 bronze inscriptions","楷书 regular script"],"Order: 甲骨文, 金文, 篆书 (Qin), 隶书, 楷书."],
[1,"In the traditional story, who created Chinese characters?",["Cāngjié 仓颉","Confucius","Li Bai","The Qin emperor"],"It's a legend. Scholars say writing developed slowly over generations."],
[1,"电 (electricity) + 话 (speech) = ?",["telephone","computer","train","television"],"电话. Compare 电脑, electric brain, computer."],
[1,"Someone says 谢谢. You answer…",["不客气","再见","你好吗","我很好"],"谢谢 thank you → 不客气 you're welcome."],
[1,"It's 8 p.m. and you meet your lecturer. You say…",["晚上好","早上好","下午好","早安"],"晚上 is evening."],
[1,"You didn't catch what the teacher said. You say…",["请再说一次","我明白了","不客气","很高兴认识你"],"再 again + 说 say + 一次 once."],
[1,"Which sentence means “I am also very well”?",["我也很好。","我很好也。","也我很好。","我很也好。"],"也 sits after the subject and before 很好."],
[1,"我叫 ___ 。 What goes in the gap?",["your name","your job","your age","your country"],"我叫 + name. For your job use 我是."],
[1,"In 你好, how does the first word really sound?",["ní (rising)","nǐ (dipping)","nì (falling)","nī (flat)"],"Two 3rd tones together: the first becomes a 2nd tone."],
[2,"这是我___朋友。 Fill the gap.",["的","吗","有","几"],"我 + 的 = my."],
[2,"Which one is “she”?",["她","他","你","我"],"She has 女 (female) on the left."],
[2,"“Do you have an older sister?” is…",["你有姐姐吗？","你有妹妹吗？","你是姐姐吗？","你有姐姐什么？"],"有 have, 姐姐 older sister, 吗 at the end."],
[2,"Answer 你有哥哥吗？ with “No, I don't.”",["没有。","不是。","不有。","是。"],"The question uses 有, so “no” is 没有."],
[2,"他是___？ 他是我的朋友。",["谁","哪","几","吗"],"The answer is a person, so ask with 谁, who."],
[2,"你是哪国人？ Which answer fits?",["我是马来西亚人。","我是学生。","我二十岁。","我在学校。"],"哪国人 asks for your nationality."],
[2,"你做什么工作？ Which answer fits?",["我是工程师。","我是中国人。","我家有五个人。","我叫 Ali。"],"It asks about your job."],
[2,"Which question is best for asking an adult's age?",["你多大？","你几岁？","你几个？","你多少人？"],"多大 for adults. 几岁 mostly for children under 10."],
[2,"你们班有___学生？ (a big class)",["多少","几","什么","哪"],"多少 for bigger or unknown numbers. 几 for small ones."],
[2,"你家有___个人？",["几","吗","谁","哪里"],"A family is a small number: 几 + 个 + 人."],
[2,"Make a question from 你是学生。",["你是学生吗？","吗你是学生？","你是吗学生？","你吗是学生？"],"Just add 吗 to the end."],
[2,"你怎么去学校？ asks…",["how you go to school","why you go to school","when you go to school","where your school is"],"怎么 is how."],
[2,"___我喜欢中文。 (answering 为什么)",["因为","什么","怎么","没有"],"为什么 why → 因为 because."],
[2,"Which is a job?",["律师","室友","妻子","手机"],"律师 is a lawyer."],
[2,"这是谁的书？ means…",["Whose book is this?","Who is reading this?","Which book is this?","Where is this book?"],"谁的 is whose."],
[2,"Which question is correct?",["你叫什么名字？","你叫什么名字吗？","你什么叫名字？","什么你叫名字吗？"],"什么 already asks the question, so there is no 吗."],
[2,"“She is my older sister” is…",["她是我的姐姐。","他是我的姐姐。","她是我的妹妹。","她有我的姐姐。"],"她 she, 姐姐 older sister."],
[3,"How do you say 2:00?",["两点","二点","两号","二月"],"Time always uses 两."],
[3,"105 is…",["一百零五","一百五","一百五十","一零五百"],"A zero in the middle must be said: 零."],
[3,"5,002 is…",["五千零二","五千零零二","五千二","五百零二"],"Two zeros in a row are said once."],
[3,"三百八十 is…",["380","308","38","3,080"],"No 零, so there is no zero in the middle."],
[3,"Which one is Sunday?",["星期天","星期七","星期一","星期六"],"星期七 does not exist. Sunday is 星期天 or 星期日."],
[3,"星期四 is…",["Thursday","Wednesday","Friday","April"],"四 is 4, and the fourth weekday is Thursday."],
[3,"What is the right order for a Chinese date?",["year → month → day → weekday","day → month → year → weekday","weekday → day → month → year","month → day → year → weekday"],"Big to small."],
[3,"十月二十三号 is…",["23 October","10 October","23 December","10 March"],"十月 is the 10th month."],
[3,"七点半 is…",["7:30","7:15","7:45","6:30"],"半 is half past."],
[3,"四点一刻 is…",["4:15","4:45","4:30","1:04"],"一刻 is 15 minutes."],
[3,"2:30 in the afternoon is…",["下午两点半","两点半下午","下午二点半","上午两点半"],"Part of day first, and 两 for 2 o'clock."],
[3,"我___上课。 (I have class at 8:00)",["八点","八号","八月","八个"],"点 is o'clock, 号 is the date, 月 is the month."],
[3,"Which sentence means “I have class on Wednesday”?",["我星期三上课。","我上课星期三。","星期三上课我。","我三星期上课。"],"Time goes before the action."],
[3,"你什么时候有空？ Which answer fits?",["我星期六下午有空。","我是学生。","现在三点。","我的生日是五月。"],"It asks when you are free."],
[3,"昨天 is…",["yesterday","today","tomorrow","next week"],"昨 yesterday, 今 today, 明 tomorrow."],
[3,"下个星期 is…",["next week","last week","this week","weekend"],"下 next, 上 last, 这 this."],
[3,"2026 as a year is read…",["二零二六年","两千零二十六年","二十二六年","两零两六年"],"Your slides read years digit by digit."],
[3,"Which means “busy”?",["忙","有空","开始","结束"],"忙 has 忄, a heart, on the left."],
[3,"Which hour is 中午十二点?",["12:00 noon","12:00 midnight","2:00 p.m.","10:00 a.m."],"中午 is noon."],
[4,"Your mother's mother is your…",["外婆","奶奶","外公","爷爷"],"外 marks the mother's side. 婆 is the woman."],
[4,"Your father's father is your…",["爷爷","外公","奶奶","外婆"],"爷爷 has 父 (father) on top."],
[4,"我家有四___人。 Which word is special for family members?",["口","点","岁","号"],"口, mouths to feed. 个 also works here, as in Unit 2."],
[4,"Which sentence is correct?",["我没有弟弟。","我不有弟弟。","我没是弟弟。","我不弟弟有。"],"Always 没有, never 不有."],
[4,"我有___个弟弟。 (two)",["两","二","两点","十二"],"Before a counting word, 2 is 两."],
[4,"爸爸___妈妈",["和","也","吗","在"],"和 joins two nouns."],
[4,"“That is my mother” is…",["那是我的妈妈。","这是我的妈妈。","哪是我的妈妈？","那有我的妈妈。"],"那 that, 这 this, 哪 which."],
[4,"Which sentence has the right order?",["我早上七点起床。","我起床早上七点。","起床我早上七点。","我七点早上起床。"],"Who, part of day, clock time, action."],
[4,"我___学习。 (every day)",["每天","今天","明天","昨天"],"每 is every."],
[4,"我和朋友___看电影。",["一起","一刻","一个","一月"],"和 … 一起: together with."],
[4,"我在家。 means…",["I am at home.","I have a home.","I go home.","My family is here."],"在 + place = to be at. 回家 is go home."],
[4,"What do you do at 晚上十一点, most likely?",["睡觉","起床","吃早餐","上课"],"晚上十一点 is 11 p.m., and 睡觉 is sleep."],
[4,"Which one is “watch TV”?",["看电视","看电影","看书","电脑"],"视 at the end is TV, 影 is movie."],
[4,"Which one is “brush teeth”?",["刷牙","洗脸","洗澡","穿衣服"],"牙 is tooth."],
[4,"吃午餐 is…",["to eat lunch","to eat breakfast","to eat dinner","to drink water"],"午 is noon."],
[4,"你家有几口人？ Which answer fits?",["我家有五口人。","我有五个朋友。","我五岁。","现在五点。"],"It asks how many are in your family."]
];

// Listening: hear a line, pick the reply.
const REPLY=[
[1,"你好吗？",["我很好，谢谢。","我叫 Ali。","再见！","不客气。"]],
[1,"你叫什么名字？",["我叫 Ali。","我很好。","我是马来西亚人。","谢谢。"]],
[1,"谢谢！",["不客气。","你好！","我也很好。","再说一次。"]],
[1,"很高兴认识你。",["我也很高兴认识你。","我不知道。","不客气。","我很忙。"]],
[2,"你是哪国人？",["我是马来西亚人。","我是老师。","我二十岁。","我在学校。"]],
[2,"你做什么工作？",["我是老师。","我是中国人。","我很好。","有，我有一个哥哥。"]],
[2,"你家有几个人？",["我家有五个人。","我二十岁。","我是学生。","我有手机。"]],
[2,"你有哥哥吗？",["有，我有一个哥哥。","是，我是学生。","我叫 Ali。","他是老师。"]],
[2,"你多大？",["我二十岁。","现在三点。","我家有五个人。","我很好。"]],
[2,"你怎么去学校？",["我坐巴士去学校。","因为我喜欢中文。","我星期一上课。","我在学校。"]],
[2,"你为什么学中文？",["因为中文很有趣。","我坐巴士去学校。","我是中国人。","我二十岁。"]],
[3,"现在几点？",["现在三点。","今天星期五。","五月十五号。","我八点上课。"]],
[3,"今天星期几？",["今天星期五。","现在三点。","今天是十月二十三号。","我星期六有空。"]],
[3,"你的生日是几月几号？",["我的生日是五月十五号。","今天星期五。","我二十岁。","现在三点。"]],
[3,"你什么时候有空？",["我星期六下午有空。","我是学生。","现在三点。","可以。"]],
[3,"你几点上课？",["我八点上课。","我星期三上课。","今天星期五。","我在学校。"]],
[4,"那是谁？",["那是我的哥哥。","我在家。","我有两个弟弟。","我每天学习。"]],
[4,"你家有几口人？",["我家有四口人。","我四岁。","现在四点。","我有四个朋友。"]],
[4,"你每天几点起床？",["我每天七点起床。","我晚上十点睡觉。","我下午五点回家。","今天是七月七号。"]],
[4,"你几点回家？",["我下午五点回家。","我在家。","我每天七点起床。","我家有五口人。"]],
[4,"你的爸爸做什么工作？",["我的爸爸是老师。","我爸爸在家。","这是我的爸爸。","我爸爸五十岁。"]]
];

// Dialogues. src: "slides" = from the course material, "new" = written for practice.
const DIALOG=[
{u:1,part:"1b",title:"How are you?",src:"slides",lines:["A|你好！|Nǐ hǎo!|Hello!","B|你好！|Nǐ hǎo!|Hello!","A|你好吗？|Nǐ hǎo ma?|How are you?","B|我很好，谢谢。你呢？|Wǒ hěn hǎo, xièxie. Nǐ ne?|I am very well, thank you. And you?","A|我也很好。|Wǒ yě hěn hǎo.|I am also very well."],
 qs:[["How is speaker B?",["Very well","Busy","Not free","B doesn't say"]]]},
{u:1,part:"1c",title:"What is your name?",src:"slides",lines:["A|你好！|Nǐ hǎo!|Hello!","B|你好！|Nǐ hǎo!|Hello!","A|你叫什么名字？|Nǐ jiào shénme míngzi?|What is your name?","B|我叫 Anna。你呢？|Wǒ jiào Anna. Nǐ ne?|My name is Anna. And you?","A|我叫 Daniel。很高兴认识你。|Wǒ jiào Daniel. Hěn gāoxìng rènshi nǐ.|My name is Daniel. Nice to meet you.","B|我也很高兴认识你。|Wǒ yě hěn gāoxìng rènshi nǐ.|Nice to meet you too."],
 qs:[["What are they doing?",["Meeting for the first time","Saying goodbye","Asking the time","Talking about family"]]]},
{u:2,part:"2b",title:"A new classmate",src:"slides",lines:["A|你好！你叫什么名字？|Nǐ hǎo! Nǐ jiào shénme míngzi?|Hello! What is your name?","B|我叫 Sarah。你呢？|Wǒ jiào Sarah. Nǐ ne?|My name is Sarah. And you?","A|我叫 Ali。很高兴认识你。|Wǒ jiào Ali. Hěn gāoxìng rènshi nǐ.|My name is Ali. Nice to meet you.","B|我也很高兴认识你。|Wǒ yě hěn gāoxìng rènshi nǐ.|Nice to meet you too.","A|你是哪国人？|Nǐ shì nǎ guó rén?|Which country are you from?","B|我是马来西亚人。你呢？|Wǒ shì Mǎláixīyà rén. Nǐ ne?|I am Malaysian. And you?","A|我也是马来西亚人。|Wǒ yě shì Mǎláixīyà rén.|I am also Malaysian."],
 qs:[["Where are they from?",["Both are from Malaysia","Both are from China","One is Malaysian, one is Japanese","They don't say"]]]},
{u:2,part:"2a",title:"Talking about family",src:"slides",lines:["A|你家有几个人？|Nǐ jiā yǒu jǐ ge rén?|How many people are in your family?","B|我家有五个人。|Wǒ jiā yǒu wǔ ge rén.|There are five people in my family.","A|你有哥哥吗？|Nǐ yǒu gēge ma?|Do you have an older brother?","B|有。我有一个哥哥。|Yǒu. Wǒ yǒu yí ge gēge.|Yes. I have an older brother.","A|你有姐姐吗？|Nǐ yǒu jiějie ma?|Do you have an older sister?","B|没有。|Méiyǒu.|No, I don't."],
 qs:[["How many people are in speaker B's family?",["5","4","3","6"]],["Who does speaker B have?",["An older brother","An older sister","A younger brother","A younger sister"]]]},
{u:2,part:"2c",title:"What do you do?",src:"new",lines:["A|你做什么工作？|Nǐ zuò shénme gōngzuò?|What work do you do?","B|我是护士。你呢？|Wǒ shì hùshi. Nǐ ne?|I am a nurse. And you?","A|我是工程师。|Wǒ shì gōngchéngshī.|I am an engineer."],
 qs:[["What is speaker B's job?",["Nurse","Engineer","Doctor","Teacher"]],["What is speaker A's job?",["Engineer","Nurse","Lawyer","Driver"]]]},
{u:3,part:"3d",title:"Finding a time to meet",src:"slides",lines:["A|你什么时候有空？|Nǐ shénme shíhou yǒu kòng?|When are you free?","B|我星期五下午有空。|Wǒ xīngqī wǔ xiàwǔ yǒu kòng.|I'm free on Friday afternoon.","A|下午三点可以吗？|Xiàwǔ sān diǎn kěyǐ ma?|Is 3:00 p.m. okay?","B|可以。|Kěyǐ.|Sure.","A|好，星期五下午三点见。|Hǎo, xīngqī wǔ xiàwǔ sān diǎn jiàn.|Okay, see you on Friday at 3 p.m.","B|好，再见！|Hǎo, zàijiàn!|Okay, bye!"],
 qs:[["When will they meet?",["Friday, 3:00 p.m.","Friday, 3:00 a.m.","Thursday, 3:00 p.m.","Friday, 2:00 p.m."]]]},
{u:3,part:"3d",title:"When is your class?",src:"new",lines:["A|你星期几上课？|Nǐ xīngqī jǐ shàngkè?|What days do you have class?","B|我星期一和星期三上课。|Wǒ xīngqī yī hé xīngqī sān shàngkè.|I have class on Monday and Wednesday.","A|星期一几点上课？|Xīngqī yī jǐ diǎn shàngkè?|What time is Monday's class?","B|上午九点。|Shàngwǔ jiǔ diǎn.|9:00 in the morning."],
 qs:[["Which days does speaker B have class?",["Monday and Wednesday","Monday and Tuesday","Wednesday and Friday","Tuesday and Thursday"]],["What time is Monday's class?",["9:00 a.m.","8:00 a.m.","2:00 p.m.","9:00 p.m."]]]},
{u:3,part:"3b",title:"Birthday",src:"new",lines:["A|今天是几月几号？|Jīntiān shì jǐ yuè jǐ hào?|What is today's date?","B|今天是八月六号。|Jīntiān shì bā yuè liù hào.|Today is 6 August.","A|明天是我的生日！|Míngtiān shì wǒ de shēngrì!|Tomorrow is my birthday!"],
 qs:[["When is speaker A's birthday?",["7 August","6 August","8 June","5 August"]]]},
{u:4,part:"4a",title:"Who is that?",src:"new",lines:["A|这是谁？|Zhè shì shéi?|Who is this?","B|这是我的奶奶。|Zhè shì wǒ de nǎinai.|This is my grandmother.","A|那是谁？|Nà shì shéi?|Who is that?","B|那是我的弟弟。|Nà shì wǒ de dìdi.|That is my younger brother."],
 qs:[["Who is in the second picture?",["Younger brother","Older brother","Grandfather","Younger sister"]],["The first person is…",["father's mother","mother's mother","father's father","an older sister"]]]},
{u:4,part:"4a",title:"Brothers and sisters",src:"new",lines:["A|你有几个兄弟姐妹？|Nǐ yǒu jǐ ge xiōngdì jiěmèi?|How many siblings do you have?","B|我有一个弟弟和一个妹妹。|Wǒ yǒu yí ge dìdi hé yí ge mèimei.|I have a younger brother and a younger sister.","A|你的爸爸做什么工作？|Nǐ de bàba zuò shénme gōngzuò?|What does your father do?","B|我的爸爸是老师。|Wǒ de bàba shì lǎoshī.|My father is a teacher."],
 qs:[["Which siblings does speaker B have?",["A younger brother and a younger sister","An older brother and a younger sister","Two younger brothers","An older sister and a younger brother"]],["What does speaker B's father do?",["Teacher","Doctor","Driver","Manager"]]]},
{u:4,part:"4b",title:"Your day",src:"slides",lines:["A|你每天几点起床？|Nǐ měitiān jǐ diǎn qǐchuáng?|What time do you get up every day?","B|我每天七点起床。|Wǒ měitiān qī diǎn qǐchuáng.|I get up at 7:00 every day.","A|你几点上课？|Nǐ jǐ diǎn shàngkè?|What time do you start class?","B|我八点上课。|Wǒ bā diǎn shàngkè.|I have class at 8:00.","A|你几点回家？|Nǐ jǐ diǎn huí jiā?|What time do you go home?","B|我下午五点回家。|Wǒ xiàwǔ wǔ diǎn huí jiā.|I go home at 5:00 p.m."],
 qs:[["What time does speaker B get up?",["7:00","8:00","5:00","6:00"]],["What does speaker B do at 5 p.m.?",["Go home","Start class","Get up","Eat lunch"]]]},
{u:4,part:"4b",title:"Tonight",src:"new",lines:["A|你晚上做什么？|Nǐ wǎnshang zuò shénme?|What are you doing in the evening?","B|我和朋友一起看电影。你呢？|Wǒ hé péngyou yìqǐ kàn diànyǐng. Nǐ ne?|I'm watching a movie with my friend. And you?","A|我在家做作业。|Wǒ zài jiā zuò zuòyè.|I'm doing homework at home."],
 qs:[["What is speaker B doing in the evening?",["Watching a movie","Watching TV","Doing homework","Reading a book"]],["Where is speaker A?",["At home","At school","At the cinema","At the park"]]]}
];

// The mix-ups most likely to cost marks. Pairs that look or sound alike.
const TRAPS=[
["他","她","Same sound, tā. 亻 he, 女 she."],
["哪","那","口 on the left asks “which”. No 口 means “that”."],
["这","那","这 this, near. 那 that, far."],
["二","两","二 to count, 两 before things and o'clock: 两点."],
["几","多少","几 small number, 多少 big or unknown."],
["个","口","个 any person or thing, 口 family members."],
["没有","不是","No to 有 is 没有. No to 是 is 不是."],
["爷爷","外公","爷爷 father's father, 外公 mother's father."],
["奶奶","外婆","奶奶 father's mother, 外婆 mother's mother."],
["哥哥","弟弟","哥哥 older, 弟弟 younger."],
["姐姐","妹妹","姐姐 older, 妹妹 younger."],
["老师","律师","Both end in 师. 老 teacher, 律 lawyer."],
["学生","医生","Both end in 生. 学 student, 医 doctor."],
["今天","明天","今 today, 明 tomorrow, 昨 yesterday."],
["上午","下午","上 before noon, 下 after noon."],
["上课","下课","上 start class, 下 finish class."],
["上个星期","下个星期","上 last week, 下 next week."],
["星期一","一月","星期 + number is a weekday. Number + 月 is a month."],
["看电视","看电影","视 TV, 影 movie."],
["洗脸","洗澡","脸 face, 澡 bath."],
["电话","电脑","话 speech: phone. 脑 brain: computer."],
["什么","怎么","什么 what, 怎么 how."],
["为什么","什么时候","为什么 why, 什么时候 when."],
["点","号","点 is a clock hour, 号 is a date."],
["开始","结束","开始 start, 结束 end."],
["学习","学校","学习 to study, 学校 school."]
];
if(typeof module!=="undefined")module.exports={UNITS,HINT,MCQ,REPLY,DIALOG,TRAPS};
