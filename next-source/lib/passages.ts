/* English reading passages (y5, en5) — passage text shown above a passage's
   questions in a session, so the user reads the passage then answers.
   EXAM passages: full verbatim text from the exam/bank PDFs (NotebookLM
   original-notebook extraction + the السس bank OCR cross-check); empty only
   where no source on disk has it. NEVER invent passage text.
   BOOK readings: NO text is shown in the app (user decision 2026-12-26:
   "فكك من قطع الكتاب" — the page shows "افتح الكتاب واقرا القطعة وجاوب"
   and the questions directly). `text`/`parts` below are RETAINED on disk
   only, in case that decision is ever reversed — the render ignores them
   for kind === 'book'. `parts` maps each question-group header (q.h) to
   that part's text where it is on disk (Translation paragraphs from the
   question stems, 'Full sentence' headers verbatim); an empty string means
   the part text is NOT on disk. */
export type Passage = { key: string; title_en: string; title_ar: string; chapter: string; kind: "book" | "exam"; text: string; partial: boolean; parts?: Record<string, string> };
export const PASSAGES: Record<string, Passage> = {
  "e5_egy": { key: "e5_egy", title_en: "Ancient Egyptian Civilization", title_ar: "مصر القديمة", chapter: "710", kind: "book", partial: true, text: "As in all societies of the ancient world, farmers made up the majority of the population. However, the land was owned by the Pharaoh, or by one of the temples, which were extremely wealthy, or by a noble family. Farmers were also paying a labor tax and were at times required to work on public projects such as irrigation or construction works.\n\nThe civilization of Ancient Egypt is known for its obvious achievements in many fields, including art, architecture, engineering, medicine, and stargazing. Its great buildings on the banks of the river still amaze whoever sees them. The civilization of Ancient Egypt was one of the earliest in world history.", parts: {
    "Translation": "As in all societies of the ancient world, farmers made up the majority of the population. However, the land was owned by the Pharaoh, or by one of the temples, which were extremely wealthy, or by a noble family. Farmers were also paying a labor tax and were at times required to work on public projects such as irrigation or construction works.\n\nThe civilization of Ancient Egypt is known for its obvious achievements in many fields, including art, architecture, engineering, medicine, and stargazing. Its great buildings on the banks of the river still amaze whoever sees them. The civilization of Ancient Egypt was one of the earliest in world history.",
    "Ancient Egypt — fields of achievement": "",
    "Ancient Egypt — first government": "",
    "Ancient Egypt — pharaoh's missions": "",
    "Ancient Egypt — pharaoh's assistants": "",
    "Ancient Egypt — Vizier's tasks": "",
    "Ancient Egypt — religion": "",
    "Ancient Egypt — rise and fall of gods": "",
    "Ancient Egypt — afterlife belief": "",
    "Ancient Egypt — farmers' status": "",
    "Ancient Egypt — slavery": "",
    "Ancient Egypt — women's status": "",
    "Ancient Egypt — art and technology": "",
  } },
  "e5_chn": { key: "e5_chn", title_en: "China's One Child Policy", title_ar: "سياسة الطفل الواحد في الصين", chapter: "711", kind: "book", partial: true, text: "Women who proceed with an abortion will face pressure to have an abortion or fines for violating the one-child policy. In addition, children are needed in the country to work in the fields. Also, parents in the country need children to support them when they are older, unlike parents in the city who receive retirement pensions and do not need their children to support them.\n\nOn the other hand, critics of the policy say it has led in some cases to the killing of female infan… […]", parts: {
    "Translation": "Women who proceed with an abortion will face pressure to have an abortion or fines for violating the one-child policy. In addition, children are needed in the country to work in the fields. Also, parents in the country need children to support them when they are older, unlike parents in the city who receive retirement pensions and do not need their children to support them.\n\nOn the other hand, critics of the policy say it has led in some cases to the killing of female infan… […]",
    "One Child Policy — why population was a problem": "",
    "One Child Policy — why 1979": "",
    "One Child Policy — what it is": "",
    "One Child Policy — unauthorized child": "",
    "One Child Policy — disadvantages": "",
    "One Child Policy — countryside vs cities": "",
    "One Child Policy — your opinion": "",
  } },
  "e5_cnv": { key: "e5_cnv", title_en: "Strategies of Conversation", title_ar: "استراتيجيات المحادثة", chapter: "712", kind: "book", partial: true, text: "Conversation strategies are the strategies speakers use to manage conversations — for example, ways to show or check understanding, to start and end conversations, or to involve other speakers in a conversation. Conversations should be like a game of ping-pong: you wait for the ball to come over the net, then you hit it back to the other person. Then you do it all over again, and on it goes. In a good conversation, there is both give and take.\n\nConversation strategies are the strategies speakers use to manage conversations; for example, ways to show or check understanding, ways to ask follow-up questions and listen actively. Conversation is a skill that can be learned, but it is not taught as a skill in school enough... […]", parts: {
    "Translation": "Conversation strategies are the strategies speakers use to manage conversations — for example, ways to show or check understanding, to start and end conversations, or to involve other speakers in a conversation. Conversations should be like a game of ping-pong: you wait for the ball to come over the net, then you hit it back to the other person. Then you do it all over again, and on it goes. In a good conversation, there is both give and take.\n\nConversation strategies are the strategies speakers use to manage conversations; for example, ways to show or check understanding, ways to ask follow-up questions and listen actively. Conversation is a skill that can be learned, but it is not taught as a skill in school enough... […]",
    "Conversation — what it means": "",
    "Conversation — why ask questions": "",
    "Conversation — why active listening matters": "",
    "Conversation — how to be an active listener": "",
    "Conversation — examples of expressions and responses": "",
    "Conversation — like a game of ping pong": "",
    "Conversation — give and take": "",
    "The passage: 'giving nonverbal cues'.": "",
    "Vocabulary matching from the conversation passage.": "",
  } },
  "e5_tec": { key: "e5_tec", title_en: "Technology and Foreign Language Learning", title_ar: "التكنولوجيا وتعلم اللغة", chapter: "713", kind: "book", partial: true, text: "Technology also lends itself very well to personalized and independent learning, where students can work at their own pace, complete interactive exercises in class or at home, and receive immediate feedback. Gaining points for their efforts and being able to compare their scores with their classmates is motivating for them too, and adds an element of fun to their learning.\n\nTechnology has become more central in our everyday lives than ever before. It helps us in every aspect of our lives, from health and fitness to creativity and social communication. Most people live their lives through technology. They are hungry for more. Therefore, we can guide the natural enthusiasm we have for technology by embedding it purposefully into foreign language learning. Incorporating new technologies as an integral part of foreign language learning allows learners to foster the four C's: communication, creativity, collaboration and critical thinking.", parts: {
    "Translation": "Technology also lends itself very well to personalized and independent learning, where students can work at their own pace, complete interactive exercises in class or at home, and receive immediate feedback. Gaining points for their efforts and being able to compare their scores with their classmates is motivating for them too, and adds an element of fun to their learning.\n\nTechnology has become more central in our everyday lives than ever before. It helps us in every aspect of our lives, from health and fitness to creativity and social communication. Most people live their lives through technology. They are hungry for more. Therefore, we can guide the natural enthusiasm we have for technology by embedding it purposefully into foreign language learning. Incorporating new technologies as an integral part of foreign language learning allows learners to foster the four C's: communication, creativity, collaboration and critical thinking.",
    "Technology — improving your English": "",
    "Technology — learning without formal classes": "",
    "Technology — online publishing": "",
    "The passage: 'e-readers like the Kindle'.": "",
    "The passage: 'online forums or online discussion sites'.": "",
    "Vocabulary matching from the technology passage.": "",
    "The passage: \"Publishing learner's writings on a blog or wiki\".": "",
    "The passage: 'It helps us in every aspect of our lives'.": "",
    "The passage: 'the natural enthusiasm we have for technology'.": "",
    "The passage: 'embedding it purposefully into foreign language learning'.": "",
    "The passage: 'Incorporating new technologies as an integral part of foreign language learning'.": "",
    "The passage: \"allows learners to foster the four C's\".": "",
  } },
  "e5_lb": { key: "e5_lb", title_en: "Life Balance", title_ar: "التوازن بين الحياة والعمل", chapter: "714", kind: "book", partial: true, text: "Work-life balance refers to the balance between a person's work and his personal life. Work-life balance refers to the idea that you need time for both work and other aspects of life. These other aspects of life can be personal interests, family and social or leisure activities. Many people work longer hours and use fewer vacation days, in part because of globalization and job insecurity. Reduced productivity, depression, high levels of stress, and burnout result from such an imbalance.\n\nWork-life balance refers to the balance between a person's work and his personal life. Work-life bal… [...]", parts: {
    "Work-life balance — meaning": "",
    "Work-life balance — reasons": "",
    "Work-life balance — bad outcomes": "",
    "Work-life balance — employers": "",
    "Work-life balance — effects on companies": "",
    "Translation": "Work-life balance refers to the balance between a person's work and his personal life. Work-life balance refers to the idea that you need time for both work and other aspects of life. These other aspects of life can be personal interests, family and social or leisure activities. Many people work longer hours and use fewer vacation days, in part because of globalization and job insecurity. Reduced productivity, depression, high levels of stress, and burnout result from such an imbalance.\n\nWork-life balance refers to the balance between a person's work and his personal life. Work-life bal… [...]",
    "Work-life balance — surprised?": "",
  } },
  "e5_slp": { key: "e5_slp", title_en: "Sleeping Tricks", title_ar: "حيل النوم", chapter: "715", kind: "book", partial: true, text: "Having trouble falling and staying asleep is not only frustrating, but it can also affect your mental and physical health. Poor sleep can have negative effects on many parts of your body and brain, including learning, memory, mood, emotions and various biological functions. Healthy sleep habits can make a big difference in your quality of life. Having healthy sleep habits is often referred to as having good sleep hygiene. It helps you feel good and makes your body and brain function properly.\n\nSleep. It's technically a daily habit that should come naturally to us. Yet somehow, it's hard to get it right. One night you're tossing and turning for hours, hoping that your mind will eventually shut down. The next, you're asleep as soon as your head hits the pillow, sleeping through your alarm and spending all day in a haze.\n\nWaking up and going to bed at same time help your internal clock, your body adjusts to schedule it will be easier to sleep and wake up around the same time every day.\n\nHaving trouble falling and staying asleep is not only frustrating, but it can also affect your physical and mental health. Poor sleep can have negative effects on many parts of your body. Healthy sleep habits can make a big difference in your quality of life. Having healthy sleep habits is often referred to as having good sleep hygiene. It helps you feel good and makes your body and brain function properly.", parts: {
    "Sleep hygiene": "",
    "Good sleep habits": "",
    "Regular schedule": "",
    "Night sleep": "",
    "Exercise and sleep": "",
    "Sleep stages 1-4": "",
    "REM sleep": "",
    "Purpose of stages 1-4": "",
    "REM in babies": "",
    "Translation": "Having trouble falling and staying asleep is not only frustrating, but it can also affect your mental and physical health. Poor sleep can have negative effects on many parts of your body and brain, including learning, memory, mood, emotions and various biological functions. Healthy sleep habits can make a big difference in your quality of life. Having healthy sleep habits is often referred to as having good sleep hygiene. It helps you feel good and makes your body and brain function properly.\n\nSleep. It's technically a daily habit that should come naturally to us. Yet somehow, it's hard to get it right. One night you're tossing and turning for hours, hoping that your mind will eventually shut down. The next, you're asleep as soon as your head hits the pillow, sleeping through your alarm and spending all day in a haze.\n\nWaking up and going to bed at same time help your internal clock, your body adjusts to schedule it will be easier to sleep and wake up around the same time every day.\n\nHaving trouble falling and staying asleep is not only frustrating, but it can also affect your physical and mental health. Poor sleep can have negative effects on many parts of your body. Healthy sleep habits can make a big difference in your quality of life. Having healthy sleep habits is often referred to as having good sleep hygiene. It helps you feel good and makes your body and brain function properly.",
  } },
  "e5_str": { key: "e5_str", title_en: "Overcoming Stress", title_ar: "التغلب على التوتر", chapter: "716", kind: "book", partial: true, text: "I recently went to the doctor with an inexplicable stomach pain that had persisted for several days. After a brief examination, he provided his diagnosis: 'It's probably stress.' I have to admit that I was disappointed with the verdict, as I was hoping that he would find a more concrete cause that could be easily resolved with prescription drugs. Instead, I was going to have to take a look at my lifestyle and try to make some changes.\n\nWe all have problems that can make us feel stressed, but the difference is in how we manage that stress. Apparently, some of us are better at taking charge of our thoughts, feelings, schedule, and the way we deal with problems than others. Some people are able to remain calm and in control, despite the demands and pressures of everyday life.\n\nI recently went to the doctor with an inexplicable stomach pain that had persisted for several days. After a brief examination, he provided his diagnosis: \"It's probably stress\". I have to admit that I was disappointed with the verdict, as I was hoping that he would find a more concrete cause that could be easily resolved with prescription drugs. Instead, I was going to have to take a look at my life-style and try to make some changes.", parts: {
    "Translation": "I recently went to the doctor with an inexplicable stomach pain that had persisted for several days. After a brief examination, he provided his diagnosis: 'It's probably stress.' I have to admit that I was disappointed with the verdict, as I was hoping that he would find a more concrete cause that could be easily resolved with prescription drugs. Instead, I was going to have to take a look at my lifestyle and try to make some changes.\n\nWe all have problems that can make us feel stressed, but the difference is in how we manage that stress. Apparently, some of us are better at taking charge of our thoughts, feelings, schedule, and the way we deal with problems than others. Some people are able to remain calm and in control, despite the demands and pressures of everyday life.\n\nI recently went to the doctor with an inexplicable stomach pain that had persisted for several days. After a brief examination, he provided his diagnosis: \"It's probably stress\". I have to admit that I was disappointed with the verdict, as I was hoping that he would find a more concrete cause that could be easily resolved with prescription drugs. Instead, I was going to have to take a look at my life-style and try to make some changes.",
    "Full sentence: The writer felt disappointed with the doctor's diagnosis as he had wanted to be prescribed some medication.": "The writer felt disappointed with the doctor's diagnosis as he had wanted to be prescribed some medication.",
    "Full sentence: Although everybody suffers from stress, some people are better at keeping calm and in control in difficult situations.": "Although everybody suffers from stress, some people are better at keeping calm and in control in difficult situations.",
    "Full sentence: The writer decided to start avoiding a daily stressful situation by catching a bus to work.": "The writer decided to start avoiding a daily stressful situation by catching a bus to work.",
    "Full sentence: The life-style counsellor recommended that the writer began to accept the things that were beyond his control.": "The life-style counsellor recommended that the writer began to accept the things that were beyond his control.",
    "Full sentence: Sandra found it hard to believe that the steps the writer had taken would make him feel less stressed.": "Sandra found it hard to believe that the steps the writer had taken would make him feel less stressed.",
    "Main sources of stress": "",
    "Managing stress": "",
    "Yes / No": "",
    "The passage: '...to conquer my stress.'": "",
  } },
  "e5_mis": { key: "e5_mis", title_en: "Benefitting from Your Mistakes", title_ar: "الاستفادة من الأخطاء", chapter: "717", kind: "book", partial: true, text: "When we accept change as the natural structure of the world, we are able to work with the ebb and flow of life. When we recognize the inevitability of mistakes as part of the ongoing experiment which life is, then we can relax more. In doing so we may make fewer mistakes. It also helps to keep in mind that trial and error is a natural way of living. It is how we have evolved over time. It is better to be with our natural evolution than to fight it and make life harder.\n\nWhen we accept change as the natural structure of the world, we are able to work with the ebb and flow of life's seasons, learning to see the opportunities and challenges in each phase, while we grow and adapt to changing circumstances. We are able to expect that things will change, that some things will come and some will go, and that we will need to adapt to those changes. We can learn to see change as an opportunity, rather than as a threat.", parts: {
    "Translation": "When we accept change as the natural structure of the world, we are able to work with the ebb and flow of life. When we recognize the inevitability of mistakes as part of the ongoing experiment which life is, then we can relax more. In doing so we may make fewer mistakes. It also helps to keep in mind that trial and error is a natural way of living. It is how we have evolved over time. It is better to be with our natural evolution than to fight it and make life harder.\n\nWhen we accept change as the natural structure of the world, we are able to work with the ebb and flow of life's seasons, learning to see the opportunities and challenges in each phase, while we grow and adapt to changing circumstances. We are able to expect that things will change, that some things will come and some will go, and that we will need to adapt to those changes. We can learn to see change as an opportunity, rather than as a threat.",
    "Think of mistakes as part of the ongoing experiment of life": "",
    "Consider mistakes part of the trial-and-error nature of life": "",
    "Benefits of mistakes": "",
    "The passage: 'Making mistakes is inevitable.'": "",
    "The passage: 'We often handle mistakes and failure in an unpleasant way.'": "",
    "The passage: 'Think in evolutionary rather than fixed way.'": "",
    "The passage: '...work with the ebb and flow of life's seasons...'": "",
    "The passage: '...part of the ongoing human experiment...'": "",
    "The passage: 'Mistakes are part of the trial and error, experimental nature of life.'": "",
    "The passage: 'Help us to pace ourselves better.'": "",
    "The passage: 'Make us more humble.'": "",
    "The passage: 'Can hasten change.'": "",
  } },
  "e5_exam_tajmahal": { key: "e5_exam_tajmahal", title_en: "Taj Mahal", title_ar: "تاج محل", chapter: "718", kind: "exam", partial: false, text: "The Taj Mahal, which is outside the city of Agra in India, was built by the Emperor Shah Jahan. It is a tomb for his favourite wife, Mumtaz Mahal. Her body is buried under the building. The Taj Mahal was started in 1633 and took 22 years to build. Today, it is one of the most popular buildings in the world for tourists. The Taj Mahal is built of white stone which is covered with beautiful designs. The highest part of the roof of the Taj Mahal is shaped like an onion. In front of the building is a lake. At night in the light of the moon, you can see the Taj Mahal in this lake. It is a beautiful sight." },
  "e5_exam_hypertension": { key: "e5_exam_hypertension", title_en: "High Blood Pressure", title_ar: "ضغط الدم المرتفع", chapter: "718", kind: "exam", partial: false, text: "Doctors do not always know what causes high blood pressure, medically called hypertension. But we know a few things about this disease. For example, men's hypertension rates are much greater than women's. Besides, the disease usually begins in middle or old age, and it sometimes runs in families.\n\nMany people have high blood pressure without knowing it because there are usually no obvious symptoms. If you want to know if you have high blood pressure, you have to ask your doctor to check it for you.\n\nIf you have high blood pressure, you have to look for a solution. If you are heavy, losing weight can sometimes help. Some people's blood pressure goes down when they give up salt. Others can improve by learning how to relax and make the fullest use of the right kind of exercise. Fortunately, it is possible to control high blood pressure today with proper medicine. High blood pressure can lead to serious problems such as heart diseases, so it is very important to control it." },
  "e5_exam_extremesports": { key: "e5_exam_extremesports", title_en: "Extreme Sports", title_ar: "الرياضات الخطرة", chapter: "718", kind: "exam", partial: false, text: "Many people like to take part in extreme sports. These sports are thrilling but can be dangerous. They require skill and technique and a sense of adventure. Extreme sports started long ago. Hang-gliding, skydiving and hot-air ballooning are just three of the many extreme sports practised. Hot-air ballooning is recognised as a sport in 1960. The huge multicolour balloons have been made from nylon and are lifted into the sky by controlling the air inside the balloon. To make the balloon go higher, the balloon pilot blasts hot air inside the balloon. Bottled propane gas is used to heat the air. This fuel can be turned off and on by the balloonist. To make the balloon descend, the air has to be left to cool. A basket, which holds the balloonist and passengers, is attached to the balloon by wires." },
  "e5_exam_foodexpenses": { key: "e5_exam_foodexpenses", title_en: "Food Expenses", title_ar: "مصاريف الطعام", chapter: "718", kind: "exam", partial: false, text: "It is most necessary for everyone to cut down on his food expenses. Since the early 1970s, the cost of food has gone up faster than the cost of all commodities and services. The increase has mounted to more than 300%. For all Egyptian families, food is the biggest item in their monthly household budget. In fact, it swallows more than half the budget of millions of low-income families. Is it the fate of those families to face starvation?\n\nYou can reduce your food expenses by observing the following pieces of advice. Write a list of your needs. Don't buy any items which are not included on the list. Choose the cheapest and healthiest kinds of food. You can buy fresh vegetables instead of frozen ones because they are cheaper and healthier. Chickens are cheaper than red meat. You can have cheese, beans and eggs instead of meat. One last bit of advice: 'Don't go shopping on an empty stomach'. Shopping when you are hungry tempts you to buy things you don't really need." },
  "e5_exam_worklifebalance": { key: "e5_exam_worklifebalance", title_en: "Work-Life Balance", title_ar: "التوازن بين العمل والحياة", chapter: "718", kind: "exam", partial: false, text: "Work-life balance refers to the balance between a person's work and his personal life. Work-life balance refers to the idea that you need time for both work and other aspects of life. These other aspects of life can be personal interests, family and social or leisure activities. Many people work longer hours and use fewer vacation days, in part because of globalization and job insecurity. Reduced productivity, depression, high levels of stress, and burnout result from such an imbalance." },
  "e5_exam_greatwall": { key: "e5_exam_greatwall", title_en: "Great Wall of China", title_ar: "سور الصين العظيم", chapter: "718", kind: "exam", partial: false, text: "We can keep an enemy out of our land. One way is to build a high wall. This is exactly what the Chinese did, and because of its size, it turned out to be a very famous wall.\n\nMany rules were there in China. First, those in the north built short walls on the northern part of their country to keep out enemies. Later on, the whole of China was united under its first emperor. He ordered that some of the old short walls should be joined up to form one new unbroken wall surrounding the country. Only three years later the emperor ordered 1.8 million workers to repair and complete building other walls. When the work on these new walls was finished 214 BC, it had taken less than twenty years to complete them. But hundreds of the workers died, either from enemy attacks or from the cold.\n\nMost of the wall is still up today. It measures about 4,800 kilometres. It is the longest wall ever built. To your surprise, it is the only building on the earth that can be seen from the moon." },
  "e5_exam_populationchina": { key: "e5_exam_populationchina", title_en: "Population of China / One-Child Policy", title_ar: "سكان الصين / سياسة الطفل الواحد", chapter: "718", kind: "exam", partial: false, text: "China's present population is approximately 1.2 billion, which is about one fifth of the earth's entire population.\n\nThe 'one child' policy has been introduced to control the population. The 'one child' policy indicates that each couple living in the cities should have only one child. However, some couples in the cities can have a second child if one or both of the couple are from an ethnic minority. In the country, a second child is also allowed if the first child is female. There was a family planning program in 1973, but it had no major effect. A stronger program was started in 1979. Because of this program, the birth rate decreased from 34.11 per thousand in 1970 to 23.33 in 1981.\n\nGovernment officials said the policy has been a great success, preventing at least 250 million births.\n\nOn the other hand, critics of the policy say it has led in some cases to the killing of female infants because of the traditional preference for male children. Many women avoid having obstetric services because they fear pressure from health workers to have abortions. Some women have been forced to have abortions in order to have unapproved pregnancies. On the other hand, parents in the country need children to support them when they are older and to work in the fields, unlike parents in the city who receive retirement pensions and do not need their children to support them." },
  "e5_exam_birdmigration": { key: "e5_exam_birdmigration", title_en: "Bird Migration / Blue Whale", title_ar: "هجرة الطيور / الحوت الأزرق", chapter: "718", kind: "exam", partial: false, text: "In the winter season, a lot of animals and birds travel hundreds of kilometers to places with a warmer climate and more food. This incredible journey happens every year at about the same time. It is much normal to see birds sitting on walls or telephone wires waiting to travel the long distance between the places where they spend their summers and their winters.\n\nScientists do not know exactly how they find their way to and from their winter homes. It is thought that there are different ways, for example, using the sun and stars for navigation.\n\nSome people believe that birds depend on their senses, including their sense of smell, to help them find the way. Some animals and birds travel thousands of kilometers. Blue whales have been known to travel up to 20,000 kilometers." },
  "e5_exam_yoga": { key: "e5_exam_yoga", title_en: "Yoga", title_ar: "اليوجا", chapter: "718", kind: "exam", partial: false, text: "The Yoga sport is considered a system of physical and mental discipline originated in India long ago. Yoga is an important system of complementary or alternative therapy. Yoga teachers prescribe specific asanas and breathing exercises for specific diseases. Yoga has beneficial results in treating many diseases like diabetes, asthma, hypertension, obesity, etc. The sport also helps maintain one's youth and vitality. Yoga exercises help to control, purify and coordinate the nervous system. Doing yoga regularly rids the body of toxins, thereby improving general health. It also rids the mind of impure impulses leading to contentment and inner peace. Meditation is a mental discipline by which one tries to attain a deeper state of relaxation or awareness. It involves focusing one's attention on a single point of reference. Steady exercise of the yoga in the morning provides outer and inner relief by keeping away from the countless ailments at the physical and mental level. Practicing postures or asanas strengthens the body and mind as well as creates the feeling of well being. It sharpens the human mind, improves intelligence and help in high level of concentration by steadying the emotions and feelings. The feeling of well being creates helping nature within us and thus enhances the social well being. Improved concentration level helps in meditating and provides calming effect and inner peace to the mind. Yoga is like a practical philosophy which develops self-discipline and self awareness within us through regular practice" },
  "e5_exam_naturalmedicines": { key: "e5_exam_naturalmedicines", title_en: "Natural Medicines", title_ar: "الأدوية الطبيعية", chapter: "718", kind: "exam", partial: false, text: "People have been using natural medicines for thousands of years. Did you know, for example, that aspirin originally came from the bark of the willow tree? In the 5th century BC the Greek doctor, Hippocrates, gave it to his patients to stop their aches and pains. Another natural remedy is quinine, which used to be an important drug in the battle against malaria. It comes from the bark of the cinchona tree, which grows in the Andes Mountains in South America. Peruvian Indians have been using quinine for centuries to cure fevers. In 1775, a British doctor, William Withering, was unable to treat a patient who had a serious heart problem. However, the patient made a complete recovery after taking something a local woman had given him. The woman told the doctor she'd made the remedy from purple foxgloves. This natural medicine is still given to people with heart problems because it makes your heart beat more slowly. Many of the most effective natural remedies can be found in our homes and gardens. Put some lavender oil on your pillow at night to help you sleep, or break open the leaves from an aloevera plant and put the sap on your burns or cuts. This will help them to heal and might also stop you getting a scar. The Egyptian queen, Cleopatra, used this remarkable plant to keep her skin soft and young-looking. Finally, we mustn't forget the healing power of garlic. It thins and cleans the blood, it's good for stomach problems and coughs, and it's a natural antiseptic. So, next time you have a cold, try a mixture of garlic, lemon and honey. It's great with effects!" },
  "e5_exam_sleeprem": { key: "e5_exam_sleeprem", title_en: "Sleep & REM Stages", title_ar: "النوم ومراحل REM", chapter: "718", kind: "exam", partial: false, text: "The habit of sleep is one of the body's most mysterious experiences. Scientists don't completely understand the process, but it seems that all living things need some sleep. And some need a lot more than others! There are five stages of sleep: stages 1, 2, 3, 4 and REM (rapid eye movement). In stages 1 to 4 our body becomes more relaxed. Our muscles and heart rate slow down and our brain becomes less active. Stage 5 is called REM sleep. Our heart beats faster and our eyes move quickly in different directions. People dream during this stage and we cannot move at all-probably to stop us from doing the actions in our dreams. An average person spends almost a third of their life sleeping! Is it a waste of time? Scientists believe that when the heart and brain slow down, the body is recovering after the day's work. They also think that REM sleep is important for memory and learning-babies have twice as much REM sleep as adults. On average an adult needs about 7-8 hours' sleep every day. A baby needs 12-16. In the animal world, bats sleep for about 20 hours every day. But a giraffe sleeps for only an hour or two every night." },
  "e5_exam_menwomenbrains": { key: "e5_exam_menwomenbrains", title_en: "Men vs Women Brains", title_ar: "عقل الرجل والمرأة", chapter: "718", kind: "exam", partial: false, text: "In the last fifty years, psychologists have led us to think that differences between men and women are chiefly due to the way we are brought up. According to this theory, women can be trained to do jobs that men traditionally do, and men can and should become more domesticated. They should be more communicative and emotional. But two new books say that, according to recent scientific research, gender differences exist because men's and women's brains work completely differently and their biological differences mean that they can never think or behave in the same way. Because the two sides of a woman's brain are better connected, women are generally more talkative and more fluent than men. Women solve problems by talking about them, and in a crisis, they usually want to discuss the situation and their feelings, while men tend to interrupt and offer solutions, which is never what women want completely" },
};
export function passageOf(key: string | null | undefined): Passage | null { return key ? (PASSAGES[key] || null) : null; }

/* Book-reading topics (ch710-717): the topic IS the passage. */
const BOOK_TOPIC_TO_KEY: Record<string, string> = {
  e5_egy: 'e5_egy', e5_chn: 'e5_chn', e5_cnv: 'e5_cnv', e5_tec: 'e5_tec',
  e5_lb: 'e5_lb', e5_slp: 'e5_slp', e5_str: 'e5_str', e5_mis: 'e5_mis',
};
/* Exam passages (ch718, topic e5_exam): the passage name is in the stem
   ("Read the passage about X, then answer: ...") or, for MCQ/TF, in keywords.
   Ordered most-specific first; a question matching nothing stays ungrouped. */
const EXAM_KEYS: { key: string; pats: RegExp[] }[] = [
  { key: 'e5_exam_tajmahal', pats: [/taj mahal/i, /mumtaz/i, /shah jahan/i] },
  { key: 'e5_exam_hypertension', pats: [/blood pressure/i, /hypertension/i] },
  { key: 'e5_exam_extremesports', pats: [/extreme sports/i, /balloon/i, /hang-?glid/i, /skydiv/i, /\bbasket\b/i] },
  { key: 'e5_exam_foodexpenses', pats: [/food[- ]expenses/i, /food prices/i, /buying unnecessary food/i, /food is the biggest/i] },
  { key: 'e5_exam_worklifebalance', pats: [/work-?life balance/i] },
  { key: 'e5_exam_greatwall', pats: [/great wall/i] },
  { key: 'e5_exam_populationchina', pats: [/population of china/i, /one-?child policy/i] },
  { key: 'e5_exam_birdmigration', pats: [/bird migration/i, /blue whale/i, /\bwhale\b/i] },
  { key: 'e5_exam_yoga', pats: [/\byoga\b/i] },
  { key: 'e5_exam_naturalmedicines', pats: [/natural medicines?/i, /herbal/i] },
  { key: 'e5_exam_sleeprem', pats: [/sleep & rem/i, /\brem stages?\b/i, /\brem\b.*sleep|sleep.*\brem\b/i] },
  { key: 'e5_exam_menwomenbrains', pats: [/men vs women/i, /men.{0,20}women.{0,20}brain/i, /women.{0,20}men.{0,20}brain/i] },
];
/* Which passage a question belongs to (null = not a passage question).
   q is the raw question object: uses q.tp (topic), q.ch (owning chapter) and
   the stem q.q. Book readings group by topic; exam passages by stem. */
export function passageKey(q: any): string | null {
  if (!q) return null;
  if (BOOK_TOPIC_TO_KEY[q.tp]) {
    // A book-passage topic belongs to its passage's chapter only — a question
    // from another chapter that happens to share the topic (e.g. cumulative
    // e5n182, ch719, topic e5_lb) is NOT a passage question.
    const pg = PASSAGES[BOOK_TOPIC_TO_KEY[q.tp]];
    if (pg && String(q.ch) === pg.chapter) return pg.key;
    return null;
  }
  const ch = String(q.ch || '');
  if (ch === '718' || q.tp === 'e5_exam') {
    const s = String(q.q || '') + ' ' + String(q.e || '');
    const m = s.match(/read the passage about\s+(.+?),\s*then answer/i);
    if (m) {
      const name = m[1].trim().toLowerCase();
      const hit = EXAM_KEYS.find((x) => x.pats.some((p) => p.test(name)));
      if (hit) return hit.key;
    }
    for (const x of EXAM_KEYS) if (x.pats.some((p) => p.test(s))) return x.key;
    return null;
  }
  return null;
}
/* Stable grouping: passage questions stay together (each passage's questions
   contiguous, in the order they first appear), non-passage questions keep
   their order. The queue order (rep-first, shuffle) is otherwise untouched. */
export function groupPassages<T extends { id: string }>(list: T[], keyOf: (q: T) => string | null): T[] {
  const out: T[] = [];
  const groups = new Map<string, T[]>();
  const order: (T | string)[] = [];
  for (const q of list) {
    const k = keyOf(q);
    if (!k) { order.push(q); continue; }
    if (!groups.has(k)) { groups.set(k, []); order.push(k); }
    groups.get(k)!.push(q);
  }
  for (const item of order) {
    if (typeof item === 'string') out.push(...(groups.get(item) || []));
    else out.push(item);
  }
  return out;
}
