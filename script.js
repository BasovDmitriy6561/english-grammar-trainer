const EXERCISES_DATA = {
    infinitive: [
        {
            title: "Exercise 72 (p. 36). Fill in the infinitive with or without 'to', or the -ing form.",
            questions: [
                { prompt: "1. Thompson admitted __________ (murder) his wife.", answers: ["murdering", "having murdered"] },
                { prompt: "2. He left England __________ (live) in another country.", answers: ["to live"] },
                { prompt: "3. I think you'd better __________ (go) home.", answers: ["go"] },
                { prompt: "4. It was kind of you __________ (lend) me your jacket.", answers: ["to lend"] },
                { prompt: "5. He ran all the way home without __________ (stop).", answers: ["stopping"] },
                { prompt: "6. The teacher made him __________ (write) the composition again.", answers: ["write"] }
            ]
        },
        {
            title: "Exercise 75 (p. 38). Fill in the gaps with the verbs in brackets in the infinitive or the -ing form.",
            questions: [
                { prompt: "1. I don't remember __________ (see) this film before.", answers: ["seeing", "having seen"] },
                { prompt: "2. When he had written his first book he went on __________ (write) seven more.", answers: ["to write"] },
                { prompt: "3. She went on __________ (talk) even after her friend had fallen asleep.", answers: ["talking"] },
                { prompt: "4. I regret __________ (tell) you that you have failed the test.", answers: ["to tell"] },
                { prompt: "5. Why don't you try __________ (put) some petrol in the tank?", answers: ["putting"] },
                { prompt: "6. On the way home he stopped __________ (buy) some chocolate.", answers: ["to buy"] }
            ]
        },
        {
            title: "Exercise 66 (p. 34). Fill in the correct tense of the infinitive or the -ing form.",
            questions: [
                { prompt: "1. The accused denied __________ (do) anything wrong.", answers: ["doing", "having done"] },
                { prompt: "2. Paul pretended __________ (win) a lot of money, but in fact he had won nothing at all.", answers: ["to have won"] },
                { prompt: "3. He seemed __________ (swim). He was all wet.", answers: ["to have been swimming"] },
                { prompt: "4. She says she would love __________ (come) to dinner with us tonight.", answers: ["to come"] },
                { prompt: "5. The house looks so clean now. They must __________ (clean) all day.", answers: ["have been cleaning"] }
            ]
        },
        {
            title: "Exercise 80 (p. 40–41). Type the correct participle (-ed or -ing) of the verb in brackets.",
            questions: [
                { prompt: "1. The children were __________ (thrill) with the clown's tricks.", answers: ["thrilled"] },
                { prompt: "2. The adventure was __________ (excite).", answers: ["exciting"] },
                { prompt: "3. Her experience was __________ (terrify).", answers: ["terrifying"] },
                { prompt: "4. The police were __________ (puzzle) by the clues.", answers: ["puzzled"] },
                { prompt: "5. He found the history lesson extremely __________ (bore).", answers: ["boring"] }
            ]
        },
        {
            title: "Exercise 81 (p. 41–42). Rephrase the sentences using the words in brackets.",
            questions: [
                { prompt: "1. It is dangerous to drive at high speed. (driving) -> __________ at high speed is dangerous.", answers: ["driving"] },
                { prompt: "2. The water is too cold to swim in. (enough) -> The water isn't __________ to swim in.", answers: ["warm enough", "hot enough"] },
                { prompt: "3. Writing the composition took her all night. (spent) -> She __________ the composition.", answers: ["spent all night writing"] },
                { prompt: "4. My mother made me apologise for my behaviour. (was) -> I __________ for my behaviour.", answers: ["was made to apologise", "was made to apologize"] },
                { prompt: "5. He isn't old enough to get married. (too) -> He is __________ to get married.", answers: ["too young"] }
            ]
        },
        {
            title: "IT Translation Practice (15 sentences). Translate into English using Infinitive, -ing form, or Participles.",
            questions: [
                { prompt: "1. Разработчики решили переписать устаревший модуль с нуля.", answers: ["the developers decided to rewrite the legacy module from scratch", "developers decided to rewrite the legacy module from scratch", "the developers decided to rewrite the outdated module from scratch"] },
                { prompt: "2. Чтобы предотвратить утечку памяти, вам следует закрыть все соединения с базой данных.", answers: ["to prevent a memory leak you should close all database connections", "in order to prevent a memory leak you should close all database connections", "to prevent memory leaks you should close all database connections"] },
                { prompt: "3. Тимлид попросил меня проверить пул-реквест до конца дня.", answers: ["the team lead asked me to review the pull request before the end of the day", "the team lead asked me to check the pull request before the end of the day", "the team lead asked me to review the pull request by the end of the day"] },
                { prompt: "4. Эта библиотека слишком сложная, чтобы новички могли использовать её без документации.", answers: ["this library is too complex for beginners to use without documentation", "this library is too complicated for beginners to use without documentation", "this library is too difficult for beginners to use without documentation"] },
                { prompt: "5. Не забудьте сделать резервную копию файлов перед обновлением сервера.", answers: ["don't forget to back up the files before updating the server", "do not forget to back up the files before updating the server", "don't forget to backup the files before updating the server", "don't forget to make a backup of the files before updating the server"] },
                { prompt: "6. Программист отрицал, что удалил производственную базу данных.", answers: ["the programmer denied deleting the production database", "the programmer denied having deleted the production database", "a programmer denied deleting the production database"] },
                { prompt: "7. Мы с нетерпением ждём запуска нового мобильного приложения в следующем месяце.", answers: ["we are looking forward to launching the new mobile app next month", "we are looking forward to launching the new mobile application next month", "we're looking forward to launching the new mobile app next month"] },
                { prompt: "8. Отладка чужого кода без комментариев часто бывает пустой тратой времени.", answers: ["debugging someone else's code without comments is often a waste of time", "debugging somebody else's code without comments is often a waste of time"] },
                { prompt: "9. Стоит протестировать этот алгоритм на больших объёмах данных.", answers: ["it is worth testing this algorithm on large volumes of data", "it's worth testing this algorithm on large volumes of data", "it is worth testing this algorithm on large amounts of data"] },
                { prompt: "10. После исправления критического бага система наконец перестала падать.", answers: ["after fixing the critical bug the system finally stopped crashing", "after fixing a critical bug the system finally stopped crashing"] },
                { prompt: "11. Сообщение об ошибке на экране было очень запутанным для пользователей.", answers: ["the error message on the screen was very confusing for users", "the error message on the screen was very confusing to users"] },
                { prompt: "12. Клиент был впечатлён высокой скоростью загрузки нового сайта.", answers: ["the client was impressed by the fast loading speed of the new website", "the client was impressed with the fast loading speed of the new website", "the client was impressed by the high loading speed of the new website"] },
                { prompt: "13. Утомительный процесс ручного тестирования занял у команды всю ночь.", answers: ["the tiring process of manual testing took the team all night"] },
                { prompt: "14. Мы были разочарованы результатами нагрузочного тестирования сервера.", answers: ["we were disappointed with the results of the server load testing", "we were disappointed by the results of the server load testing", "we were disappointed with the server load testing results"] },
                { prompt: "15. Обнаруженная уязвимость безопасности требует немедленного исправления.", answers: ["the discovered security vulnerability requires an immediate fix", "the detected security vulnerability requires an immediate fix", "the discovered security vulnerability needs an immediate fix"] }
            ]
        }
    ],

    conditionals: [
        {
            title: "Exercise 139 (p. 68). Fill in the correct form of the verbs adding will, would or should if necessary.",
            questions: [
                { prompt: "1. If you __________ (see) Ann, will you give her this message? (slight possibility)", answers: ["should see"] },
                { prompt: "2. We'll go skiing in the mountains if it __________ (snow). (possibility)", answers: ["snows"] },
                { prompt: "3. If he __________ (keep) talking, he'll never learn anything! (insistence)", answers: ["will keep"] },
                { prompt: "4. Perhaps I could sit there too if you __________ (move) over a little. (polite request)", answers: ["would move"] },
                { prompt: "5. If you __________ (lend) me your car, I'll get to work on time. (request)", answers: ["will lend"] },
                { prompt: "6. What will you do if you __________ (lose) your ticket? (slight possibility)", answers: ["should lose"] },
                { prompt: "7. If you __________ (eat) so many sweets, you will get stomach-ache. (insistence)", answers: ["will eat"] },
                { prompt: "8. If I __________ (arrive) earlier than planned, I'll phone you. (slight possibility)", answers: ["should arrive"] }
            ]
        },
        {
            title: "Exercise 141 (p. 68). Put the verbs in brackets into the correct tense.",
            questions: [
                { prompt: "1. Neil isn't happy with his life. If he __________ (listen) to his mother's advice,", answers: ["had listened"] },
                { prompt: "2. he __________ (stay) at school and gone on to university.", answers: ["would have stayed"] },
                { prompt: "3. He __________ (can/find) a good job if he had got a degree.", answers: ["could have found"] },
                { prompt: "4. Neil hates the job he is doing now. He thinks he __________ (go) crazy", answers: ["will go", "'ll go"] },
                { prompt: "5. if he __________ (stay) there much longer.", answers: ["stays"] },
                { prompt: "6. If he __________ (be) offered another job, he would take it immediately.", answers: ["were", "was"] },
                { prompt: "7. In fact, he __________ (leave)", answers: ["would leave"] },
                { prompt: "8. if he __________ (can) afford to, but he can't.", answers: ["could"] },
                { prompt: "9. Life __________ (be) easier", answers: ["would be"] },
                { prompt: "10. if he __________ (not/have) two children to support.", answers: ["didn't have", "did not have"] }
            ]
        },
        {
            title: "Exercise 142 (p. 68). Put the verbs in brackets into the correct tense.",
            questions: [
                { prompt: "1. He'll be furious if he ever __________ (find out) about this.", answers: ["finds out"] },
                { prompt: "2. The animals at the zoo __________ (die) unless they're fed.", answers: ["will die"] },
                { prompt: "3. I __________ (run) home if I'd known the football match was on TV.", answers: ["would have run"] },
                { prompt: "4. The teacher __________ (not/shout) at her if she did her homework.", answers: ["wouldn't shout", "would not shout"] },
                { prompt: "5. He __________ (buy) a car provided that he passes his driving test.", answers: ["will buy"] },
                { prompt: "6. We __________ (miss) the lecture unless we hurry.", answers: ["will miss"] },
                { prompt: "7. If she'd passed her exams, she __________ (go) to university.", answers: ["would have gone"] },
                { prompt: "8. If I __________ (understand) the question, I might be able to answer it!", answers: ["understood"] },
                { prompt: "9. I __________ (tell) you if I should hear from him.", answers: ["will tell", "'ll tell"] },
                { prompt: "10. If he __________ (forget) his ticket, they wouldn't have let him in.", answers: ["had forgotten"] }
            ]
        },
        {
            title: "Exercise 143 (p. 68). Fill in: if, unless, provided or as long.",
            questions: [
                { prompt: "1. You will not be allowed into the building __________ you have a security pass.", answers: ["unless"] },
                { prompt: "2. __________ that you book your flight early, you will get a seat.", answers: ["provided"] },
                { prompt: "3. __________ as you follow the instructions exactly, you won't have any difficulty.", answers: ["as long"] },
                { prompt: "4. __________ you meet Darren, give him my regards.", answers: ["if"] },
                { prompt: "5. You can hire a car in France __________ as you have a driving licence and you're over 23.", answers: ["as long"] },
                { prompt: "6. You can't enter the country __________ you have a passport.", answers: ["unless"] },
                { prompt: "7. The kidnappers won't release the child __________ the ransom is paid.", answers: ["unless"] }
            ]
        },
        {
            title: "Exercise 152 (p. 74). Rephrase the following sentences using the beginnings given.",
            questions: [
                { prompt: "1. You'd better see a doctor. -> If __________", answers: ["i were you, i'd see a doctor", "i were you, i would see a doctor", "i was you, i'd see a doctor"] },
                { prompt: "2. He won't help you if you don't ask him. -> Unless __________", answers: ["you ask him, he won't help you", "you ask him he won't help you"] },
                { prompt: "3. Take your medicine, otherwise you won't get better. -> If __________", answers: ["you don't take your medicine, you won't get better", "you do not take your medicine, you won't get better"] },
                { prompt: "4. You won't make any spelling mistakes provided you use a dictionary. -> If __________", answers: ["you use a dictionary, you won't make any spelling mistakes", "you use a dictionary you won't make any spelling mistakes"] },
                { prompt: "5. If you park here, you'll be fined £20. -> Don't __________", answers: ["park here or you'll be fined £20", "park here, otherwise you'll be fined £20", "park here or else you'll be fined £20"] }
            ]
        }, 
        {
            title: "IT Translation Practice (10 sentences). Translate into English using Conditionals or Wishes.",
            questions: [
                { prompt: "1. Если сервер перегрузится, система автоматически перенаправит трафик на резервный узел.", answers: ["if the server gets overloaded the system will automatically redirect traffic to a backup node", "if the server is overloaded the system will automatically redirect traffic to a backup node", "if the server overloads the system will automatically redirect traffic to a backup node"] },
                { prompt: "2. На твоём месте я бы использовал систему контроля версий для этого проекта.", answers: ["if i were you i would use a version control system for this project", "if i was you i would use a version control system for this project"] },
                { prompt: "3. Если бы мы вчера настроили брандмауэр, хакеры не смогли бы взломать сеть.", answers: ["if we had configured the firewall yesterday hackers wouldn't have been able to hack the network", "if we had configured the firewall yesterday hackers would not have been able to hack the network", "if we had set up the firewall yesterday hackers wouldn't have been able to hack the network"] },
                { prompt: "4. Приложение не запустится, если вы не установите последнюю версию драйвера.", answers: ["the application won't start unless you install the latest driver version", "the app won't start unless you install the latest driver version", "the application will not start if you don't install the latest driver version", "the application won't start if you don't install the latest version of the driver"] },
                { prompt: "5. Если бы у нас было больше оперативной памяти, виртуальная машина работала бы быстрее.", answers: ["if we had more ram the virtual machine would run faster", "if we had more memory the virtual machine would run faster", "if we had more ram the virtual machine would work faster"] },
                { prompt: "6. Жаль, что я не знаю Python достаточно хорошо для участия в этом хакатоне.", answers: ["i wish i knew python well enough to participate in this hackathon", "i wish i knew python well enough to take part in this hackathon", "if only i knew python well enough to participate in this hackathon"] },
                { prompt: "7. Жаль, что мы не сохранили исходный код перед переустановкой системы.", answers: ["i wish we had saved the source code before reinstalling the system", "if only we had saved the source code before reinstalling the system"] },
                { prompt: "8. Я бы хотел, чтобы наш заказчик перестал менять требования каждый день.", answers: ["i wish our client would stop changing the requirements every day", "i wish our customer would stop changing the requirements every day", "i wish our client would stop changing requirements every day"] },
                { prompt: "9. Жаль, что документация к этому фреймворку не переведена на русский язык.", answers: ["i wish the documentation for this framework were translated into russian", "i wish the documentation for this framework was translated into russian", "i wish the documentation for this framework were translated to russian"] },
                { prompt: "10. Если бы только я заметил эту синтаксическую ошибку перед отправкой проекта!", answers: ["if only i had noticed this syntax error before submitting the project", "i wish i had noticed this syntax error before submitting the project", "if only i had spotted this syntax error before submitting the project"] }
            ]
        }
    ],

    causative: [
        {
            title: "Exercise 236 (p. 116–117). Read the situations, then write sentences using the Causative form.",
            questions: [
                { prompt: "1. My watch is broken. What should I do? -> You should __________.", answers: ["have your watch repaired", "get your watch repaired", "have it repaired", "get it repaired"] },
                { prompt: "2. Michael is at the hairdresser's because he needs a haircut. What is he doing? -> He __________.", answers: ["is having his hair cut", "is getting his hair cut"] },
                { prompt: "3. A man is cleaning our swimming pool. What are we doing? -> We __________.", answers: ["are having our swimming pool cleaned", "are getting our swimming pool cleaned"] },
                { prompt: "4. A dressmaker has made a dress for Sue. What has Sue done? -> She __________.", answers: ["has had a dress made", "has had her dress made"] },
                { prompt: "5. His milk is delivered every morning. What does he do? -> He __________ every morning.", answers: ["has his milk delivered", "gets his milk delivered"] },
                { prompt: "6. Tom's tooth needs filling. He's going to the dentist's tomorrow. What's he going to do? -> He __________ tomorrow.", answers: ["is going to have his tooth filled", "is going to get his tooth filled"] }
            ]
        },
        {
            title: "Exercise 238 (p. 117). Put the verbs in brackets into the Causative form (Naomi's replies).",
            questions: [
                { prompt: "1. Jane: I dyed my hair yesterday. | Naomi: Oh! I __________ (dye) last week.", answers: ["had mine dyed", "had my hair dyed", "got mine dyed", "got my hair dyed"] },
                { prompt: "2. Jane: I enjoy doing my own make-up too, don't you? | Naomi: Oh no. I __________ (do) by a beautician.", answers: ["have mine done", "have my make-up done", "get mine done"] },
                { prompt: "3. Jane: I make my own clothes. | Naomi: I __________ (make) by my dressmaker.", answers: ["have mine made", "have my clothes made", "get mine made"] },
                { prompt: "4. Jane: Sometimes I even repair my own car. | Naomi: How horrible! I __________ (repair) at the garage.", answers: ["have mine repaired", "have my car repaired", "get mine repaired"] },
                { prompt: "5. Jane: It's easy to wash your clothes, isn't it? | Naomi: I prefer __________ (wash) at the cleaner's.", answers: ["having mine washed", "to have mine washed", "having my clothes washed", "to have my clothes washed"] },
                { prompt: "6. Jane: I like to relax by tidying the garden. | Naomi: Well I relax while I __________ (tidy) by the gardener.", answers: ["have mine tidied", "am having mine tidied", "have the garden tidied", "am having the garden tidied"] }
            ]
        },
        {
            title: "Exercise 239 (p. 118). Write about these people's misfortunes using the Causative form.",
            questions: [
                { prompt: "1. Martha's car was stolen. -> Martha __________.", answers: ["had her car stolen", "got her car stolen"] },
                { prompt: "2. Terry's leg was broken. -> Terry __________.", answers: ["had his leg broken", "got his leg broken"] },
                { prompt: "3. Rick's house was broken into by a burglar. -> Rick __________ by a burglar.", answers: ["had his house broken into", "got his house broken into"] },
                { prompt: "4. Gary's windows were smashed by hooligans. -> Gary __________ by hooligans.", answers: ["had his windows smashed", "got his windows smashed"] },
                { prompt: "5. The police have taken away Todd's driving licence. -> Todd __________.", answers: ["has had his driving licence taken away", "has had his driving license taken away"] }
            ]
        },
        {
            title: "Exercise 240 (p. 118). Write sentences in the Causative form.",
            questions: [
                { prompt: "1. Tony asked a mechanic to fix the car. -> Tony __________.", answers: ["had the car fixed", "got the car fixed", "had his car fixed"] },
                { prompt: "2. You should ask a plumber to unblock the toilet. -> You should __________.", answers: ["have the toilet unblocked", "get the toilet unblocked"] },
                { prompt: "3. Simon is going to ask a tailor to make a suit for him. -> Simon __________.", answers: ["is going to have a suit made", "is going to get a suit made"] },
                { prompt: "4. Did he ask the optician to test his eyes? -> Did he __________?", answers: ["have his eyes tested", "get his eyes tested"] },
                { prompt: "5. The report is being typed by his secretary. -> He __________.", answers: ["is having the report typed", "is getting the report typed"] },
                { prompt: "6. Mary's lawn was mowed yesterday. -> Mary __________ yesterday.", answers: ["had her lawn mowed", "got her lawn mowed"] }
            ]
        },
        {
            title: "Exercise 241 (p. 119). Rephrase the following using the words in brackets.",
            questions: [
                { prompt: "1. A tailor made his new suit. (had) -> He __________.", answers: ["had his new suit made"] },
                { prompt: "2. A naughty boy broke Jim's shop window. (had) -> Jim __________ by a naughty boy.", answers: ["had his shop window broken"] },
                { prompt: "3. My friend will ask someone to organise his party. (organised) -> My friend __________.", answers: ["will have his party organised", "will get his party organised"] },
                { prompt: "4. A plumber repaired Mrs Smith's sink. (got) -> Mrs Smith __________.", answers: ["got her sink repaired"] },
                { prompt: "5. Her dad will shorten her jeans. (shortened) -> She __________.", answers: ["will have her jeans shortened", "will get her jeans shortened"] },
                { prompt: "6. Did you get your brother to fix your motorbike? (have) -> Did you __________?", answers: ["have your motorbike fixed"] }
            ]
        }, 
        {
            title: "IT Translation Practice (5 sentences). Translate into English using the Causative form.",
            questions: [
                { prompt: "1. Вчера мы отдали наш офисный сервер в ремонт специалистам.", answers: ["yesterday we had our office server repaired by specialists", "yesterday we got our office server repaired by specialists", "we had our office server repaired by specialists yesterday", "we got our office server repaired by specialists yesterday"] },
                { prompt: "2. Компании нужно заказать разработку нового интерфейса у опытного дизайнера.", answers: ["the company needs to have a new interface designed by an experienced designer", "the company needs to get a new interface designed by an experienced designer"] },
                { prompt: "3. На прошлой неделе администратору взломали корпоративную почту.", answers: ["last week the administrator had his corporate email hacked", "last week the administrator got his corporate email hacked", "the administrator had his corporate email hacked last week", "the administrator got his corporate email hacked last week"] },
                { prompt: "4. Сейчас мы настраиваем облачное хранилище силами приглашённого инженера.", answers: ["we are having our cloud storage configured by an invited engineer right now", "we are getting our cloud storage configured by an invited engineer right now", "right now we are having our cloud storage configured by an invited engineer", "we are having our cloud storage set up by an invited engineer right now"] },
                { prompt: "5. Я собираюсь обновить операционную систему на ноутбуке в сервисном центре завтра.", answers: ["i am going to have the operating system on my laptop updated at the service center tomorrow", "i am going to get the operating system on my laptop updated at the service center tomorrow", "i am going to have the operating system on my laptop updated at the service centre tomorrow", "i am going to get the operating system on my laptop updated at the service centre tomorrow"] }
            ]
        }
    ],
    passive: [
        {
            title: "Exercise 118 (p. 59). Fill in the correct passive form of the verbs in brackets.",
            questions: [
                { prompt: "1. A new wing __________ (build) at the moment.", answers: ["is being built"] },
                { prompt: "2. The walls __________ (paint) right now.", answers: ["are being painted"] },
                { prompt: "3. The roof __________ (repair) at the present time.", answers: ["is being repaired"] },
                { prompt: "4. A new library __________ (open) next week.", answers: ["will be opened", "is going to be opened"] },
                { prompt: "5. Computers __________ (deliver) at the moment.", answers: ["are being delivered"] },
                { prompt: "6. New desks __________ (already/buy).", answers: ["have already been bought"] }
            ]
        },
        {
            title: "Exercise 120 (p. 60). Turn from Active into Passive. Omit the agent where it can be omitted.",
            questions: [
                { prompt: "1. Homer wrote the 'Iliad'. -> The 'Iliad' __________.", answers: ["was written by homer"] },
                { prompt: "2. People chop down a lot of trees every year. -> A lot of trees __________ every year.", answers: ["are chopped down"] },
                { prompt: "3. The government will introduce new measures against crime. -> New measures against crime __________.", answers: ["will be introduced by the government", "will be introduced"] },
                { prompt: "4. Someone has burgled Ann's house. -> Ann's house __________.", answers: ["has been burgled"] },
                { prompt: "5. They check passports at Passport Control. -> Passports __________ at Passport Control.", answers: ["are checked"] },
                { prompt: "6. Someone has stolen Mike's bicycle. -> Mike's bicycle __________.", answers: ["has been stolen"] }
            ]
        },
        {
            title: "Exercise 122 (p. 61). Fill in 'by' or 'with'.",
            questions: [
                { prompt: "1. He was knocked down __________ a car.", answers: ["by"] },
                { prompt: "2. The lion was shot __________ a rifle.", answers: ["with"] },
                { prompt: "3. That novel was written __________ D. H. Lawrence.", answers: ["by"] },
                { prompt: "4. The garden was dug __________ a spade.", answers: ["with"] },
                { prompt: "5. The city was attacked __________ the enemy.", answers: ["by"] },
                { prompt: "6. The pudding was made __________ fruit and chocolate.", answers: ["with"] },
                { prompt: "7. The house was built __________ wood and bricks.", answers: ["with"] }
            ]
        },
        {
            title: "Exercise 124 (p. 61–62). Turn the following sentences into the Passive.",
            questions: [
                { prompt: "1. Someone should help the old woman across the street. -> The old woman __________ across the street.", answers: ["should be helped"] },
                { prompt: "2. They might have arrested the escaped prisoner. -> The escaped prisoner __________.", answers: ["might have been arrested"] },
                { prompt: "3. They should have provided more food at the reception. -> More food __________ at the reception.", answers: ["should have been provided"] },
                { prompt: "4. They ought to warn the public about him. -> The public __________ about him.", answers: ["ought to be warned"] },
                { prompt: "5. They should build more bus lanes. -> More bus lanes __________.", answers: ["should be built"] },
                { prompt: "6. They could have written the answers more clearly. -> The answers __________ more clearly.", answers: ["could have been written"] }
            ]
        },
        {
            title: "Exercise 134 (p. 64–65). Rephrase the following sentences using the Passive.",
            questions: [
                { prompt: "1. People say that the company is having problems. -> The company __________ problems.", answers: ["is said to be having"] },
                { prompt: "2. People believe that a spy revealed the secret. -> A spy __________ the secret.", answers: ["is believed to have revealed"] },
                { prompt: "3. Journalists report that the war is over. -> The war __________ over.", answers: ["is reported to be"] },
                { prompt: "4. Someone should clean up this mess. -> This mess __________.", answers: ["should be cleaned up"] },
                { prompt: "5. The crew had not checked the plane before we boarded. -> The plane __________ before we boarded.", answers: ["had not been checked", "hadn't been checked"] },
                { prompt: "6. They sold the car factory to a German company. -> The car factory __________ to a German company.", answers: ["was sold"] }
            ]
        }, 
        {
            title: "IT Translation Practice (5 sentences). Translate into English using the Passive Voice.",
            questions: [
                { prompt: "1. Этот алгоритм шифрования используется банками для защиты транзакций.", answers: ["this encryption algorithm is used by banks to protect transactions", "this encryption algorithm is used by banks for protecting transactions"] },
                { prompt: "2. Новое обновление безопасности было выпущено разработчиками вчера вечером.", answers: ["the new security update was released by the developers last night", "a new security update was released by the developers last night", "the new security update was released by developers last night"] },
                { prompt: "3. База данных пользователей сейчас переносится на более мощный сервер.", answers: ["the user database is being migrated to a more powerful server right now", "the users database is being migrated to a more powerful server right now", "the user database is being transferred to a more powerful server right now"] },
                { prompt: "4. Все критические ошибки должны быть исправлены до официального релиза.", answers: ["all critical bugs must be fixed before the official release", "all critical errors must be fixed before the official release", "all critical bugs have to be fixed before the official release"] },
                { prompt: "5. Исходный код программы уже загружен в удалённый репозиторий.", answers: ["the program's source code has already been uploaded to the remote repository", "the source code of the program has already been uploaded to the remote repository", "the program source code has already been uploaded to the remote repository"] }
            ]
        }
    ],
    reported: [
        {
            title: "Exercise 200 (p. 96). Fill in 'say' or 'tell' in the correct form.",
            questions: [
                { prompt: "1. She __________ she would never speak to him again.", answers: ["said"] },
                { prompt: "2. I promise to __________ the truth, the whole truth and nothing but the truth.", answers: ["tell"] },
                { prompt: "3. She always __________ 'good morning' to her neighbours.", answers: ["says"] },
                { prompt: "4. Sometimes it's hard to __________ one twin from another.", answers: ["tell"] },
                { prompt: "5. Who __________ you I was married?", answers: ["told"] },
                { prompt: "6. I couldn't believe what he __________ to me.", answers: ["said"] },
                { prompt: "7. 'Go and tidy your room,' he __________ to his son.", answers: ["said"] }
            ]
        },
        {
            title: "Exercise 205 (p. 101). Turn from Direct speech into Reported speech.",
            questions: [
                { prompt: "1. 'Why are you looking at me like that?' she asked him. -> She asked him why __________ at her like that.", answers: ["he was looking"] },
                { prompt: "2. 'Don't play with matches,' his mother said. -> His mother told him __________ with matches.", answers: ["not to play"] },
                { prompt: "3. 'I've forgotten to bring my lunch with me,' he said. -> He said that he __________ to bring his lunch with him.", answers: ["had forgotten"] },
                { prompt: "4. 'Will you be home soon?' she asked her husband. -> She asked her husband if __________ home soon.", answers: ["he would be"] },
                { prompt: "5. 'I'll clean the car tomorrow,' Tim said to his father. -> Tim told his father that he __________ the car the next day.", answers: ["would clean"] },
                { prompt: "6. 'Where have you been?' Gary asked his wife. -> Gary asked his wife where __________.", answers: ["she had been"] }
            ]
        },
        {
            title: "Exercise 202 (p. 99). Report the tourists' questions to the tour guide.",
            questions: [
                { prompt: "1. 'Did you find my suitcase?' -> The old man asked the tour guide if __________ his suitcase.", answers: ["he had found", "she had found"] },
                { prompt: "2. 'How long have you worked here?' -> The woman asked the tour guide how long __________ there.", answers: ["he had worked", "she had worked", "he had been working", "she had been working"] },
                { prompt: "3. 'What are we going to do today?' -> The woman with the glasses asked what __________ that day.", answers: ["they were going to do"] },
                { prompt: "4. 'What time do we leave tomorrow?' -> The tall man asked what time __________ the next day.", answers: ["they left"] },
                { prompt: "5. 'What time do the shops open?' -> The man with the moustache asked what time __________.", answers: ["the shops opened"] },
                { prompt: "6. 'Is there a shopping centre near here?' -> The old woman asked if __________ a shopping centre near there.", answers: ["there was"] }
            ]
        },
        {
            title: "Exercise 203 (p. 100). Report Mrs Baxton's instructions to her cleaner.",
            questions: [
                { prompt: "1. 'Make the beds.' -> She told her __________ the beds.", answers: ["to make"] },
                { prompt: "2. 'Don't forget to tidy the bedroom.' -> She told her __________ to tidy the bedroom.", answers: ["not to forget"] },
                { prompt: "3. 'Feed the dogs.' -> She told her __________ the dogs.", answers: ["to feed"] },
                { prompt: "4. 'Don't leave the rubbish in the kitchen.' -> She told her __________ the rubbish in the kitchen.", answers: ["not to leave"] },
                { prompt: "5. 'Remember to water the plants.' -> She told her __________ to water the plants.", answers: ["to remember"] },
                { prompt: "6. 'Don't let anyone into the house.' -> She told her __________ anyone into the house.", answers: ["not to let"] }
            ]
        },
        {
            title: "Exercise 208 (p. 103). Complete the Reported speech using the introductory verb in brackets.",
            questions: [
                { prompt: "1. 'It wasn't me who stole the car,' said Henry. (denied) -> Henry __________ the car.", answers: ["denied stealing", "denied having stolen"] },
                { prompt: "2. 'May I have a piece of cake please?' she said. (asked) -> She __________ a piece of cake.", answers: ["asked to have", "asked for"] },
                { prompt: "3. 'I'll never be naughty again,' Ted said to his father. (promised) -> Ted __________ naughty again.", answers: ["promised never to be", "promised not to be"] },
                { prompt: "4. 'Let's play chess,' he said. (suggested) -> He __________ chess.", answers: ["suggested playing"] },
                { prompt: "5. 'I'm sorry I forgot to phone you,' he said to her. (apologised) -> He __________ to phone her.", answers: ["apologised for forgetting", "apologized for forgetting", "apologised for having forgotten", "apologized for having forgotten"] },
                { prompt: "6. 'You should relax more,' the doctor said to him. (advised) -> The doctor __________ more.", answers: ["advised him to relax"] }
            ]
        }, 
        {
            title: "IT Translation Practice (5 sentences). Translate into English using Reported Speech.",
            questions: [
                { prompt: "1. Системный администратор сказал, что перезагрузит главный сервер через десять минут.", answers: ["the system administrator said that he would reboot the main server in ten minutes", "the system administrator said he would reboot the main server in ten minutes", "the system administrator said that he would restart the main server in ten minutes", "the system administrator said he would restart the main server in ten minutes"] },
                { prompt: "2. Тестировщик сообщил, что нашёл три новых бага в форме регистрации.", answers: ["the tester reported that he had found three new bugs in the registration form", "the tester reported he had found three new bugs in the registration form", "the tester said that he had found three new bugs in the registration form", "the tester said he had found three new bugs in the registration form"] },
                { prompt: "3. Менеджер проекта спросил меня, закончил ли я работу над модулем авторизации.", answers: ["the project manager asked me if i had finished working on the authorization module", "the project manager asked me whether i had finished working on the authorization module", "the project manager asked me if i had finished work on the authorization module", "the project manager asked me whether i had finished work on the authorization module"] },
                { prompt: "4. Тимлид посоветовал нам не использовать устаревшие библиотеки в новом проекте.", answers: ["the team lead advised us not to use outdated libraries in the new project", "the team lead advised us not to use deprecated libraries in the new project", "the team lead advised us not to use legacy libraries in the new project"] },
                { prompt: "5. Разработчик объяснил, что система упала из-за ошибки в конфигурации сети.", answers: ["the developer explained that the system had crashed because of a network configuration error", "the developer explained the system had crashed because of a network configuration error", "the developer explained that the system had crashed due to a network configuration error"] }
            ]
        }
    ]
    
};

// Apply saved theme immediately to prevent white flash
const savedTheme = localStorage.getItem("theme") || "light";
if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
}

document.addEventListener("DOMContentLoaded", () => {
    // Theme toggle logic (works on all pages)
    const themeToggleBtn = document.getElementById("theme-toggle");
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const currentTheme = document.documentElement.getAttribute("data-theme");
            const nextTheme = currentTheme === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", nextTheme);
            localStorage.setItem("theme", nextTheme);
        });
    }

    // Stop here if we are on the Main Menu (index.html)
    if (typeof CURRENT_TOPIC === "undefined") return;

    const theorySection = document.getElementById("theory-section");
    const exercisesSection = document.getElementById("exercises-section");
    const resultsSection = document.getElementById("results-section");
    const startBtn = document.getElementById("start-btn");
    const submitBtn = document.getElementById("submit-btn");
    const exercisesContainer = document.getElementById("exercises-container");

    const topicExercises = EXERCISES_DATA[CURRENT_TOPIC] || [];

    function renderExercises() {
        exercisesContainer.innerHTML = "";
        topicExercises.forEach((ex, exIndex) => {
            const box = document.createElement("div");
            box.className = "exercise-box";

            const title = document.createElement("div");
            title.className = "exercise-title";
            title.textContent = ex.title;
            box.appendChild(title);

            ex.questions.forEach((q, qIndex) => {
                const qItem = document.createElement("div");
                qItem.className = "question-item";

                const qText = document.createElement("div");
                qText.className = "question-text";
                qText.textContent = q.prompt;

                const input = document.createElement("input");
                input.type = "text";
                input.className = "answer-input";
                input.placeholder = "Type your answer here...";
                input.dataset.exIndex = exIndex;
                input.dataset.qIndex = qIndex;

                qItem.appendChild(qText);
                qItem.appendChild(input);
                box.appendChild(qItem);
            });

            exercisesContainer.appendChild(box);
        });
    }

    startBtn.addEventListener("click", () => {
        theorySection.classList.add("hidden");
        renderExercises();
        exercisesSection.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    function normalize(str) {
        return str
            .trim()
            .toLowerCase()
            .replace(/’/g, "'")
            .replace(/\bwon't\b/g, "will not")
            .replace(/\bcan't\b/g, "cannot")
            .replace(/n't\b/g, " not")
            .replace(/'ll\b/g, " will")
            .replace(/'d\b/g, " would")
            .replace(/'re\b/g, " are")
            .replace(/'m\b/g, " am")
            .replace(/'ve\b/g, " have")
            .replace(/,/g, "")
            .replace(/\s+/g, " ")
            .replace(/[.!?]+$/, "");
    }

    function getEightPointGrade(percent) {
        if (percent >= 90) return 8;
        if (percent >= 80) return 7;
        if (percent >= 70) return 6;
        if (percent >= 60) return 5;
        if (percent >= 50) return 4;
        if (percent >= 35) return 3;
        if (percent >= 20) return 2;
        return 1;
    }

    submitBtn.addEventListener("click", () => {
        const inputs = document.querySelectorAll(".answer-input");
        let totalQuestions = 0;
        let correctCount = 0;

        const userResponses = {};
        inputs.forEach(input => {
            const key = input.dataset.exIndex + "-" + input.dataset.qIndex;
            userResponses[key] = input.value;
        });

        const reviewContainer = document.getElementById("answers-review");
        reviewContainer.innerHTML = "";

        topicExercises.forEach((ex, exIndex) => {
            const groupDiv = document.createElement("div");
            groupDiv.className = "review-exercise-group";

            const groupTitle = document.createElement("h3");
            groupTitle.textContent = ex.title;
            groupDiv.appendChild(groupTitle);

            ex.questions.forEach((q, qIndex) => {
                totalQuestions++;
                const rawUserAns = userResponses[exIndex + "-" + qIndex] || "";
                const cleanUserAns = normalize(rawUserAns);
                const isCorrect = q.answers.some(ans => normalize(ans) === cleanUserAns);

                if (isCorrect) correctCount++;

                const itemDiv = document.createElement("div");
                itemDiv.className = "review-item " + (isCorrect ? "correct" : "incorrect");

                const displayUser = rawUserAns.trim() === "" ? "(no answer)" : rawUserAns.trim();
                const statusIcon = isCorrect ? "✓" : "✗";
                const correctionHtml = !isCorrect
                    ? '<div>Correct answer: <span class="correct-ans">' + q.answers[0] + '</span></div>'
                    : "";

                itemDiv.innerHTML =
                    "<div><strong>" + q.prompt + "</strong></div>" +
                    '<div>' + statusIcon + ' Your answer: <span class="user-ans">' + displayUser + "</span></div>" +
                    correctionHtml;

                groupDiv.appendChild(itemDiv);
            });

            reviewContainer.appendChild(groupDiv);
        });

        const percentage = Math.round((correctCount / totalQuestions) * 100);
        const grade = getEightPointGrade(percentage);

        document.getElementById("score-text").innerHTML =
            "Your Score: " + correctCount + " out of " + totalQuestions +
            " (" + percentage + "%) &mdash; <strong>Grade: " + grade + " / 8</strong>";

        exercisesSection.classList.add("hidden");
        resultsSection.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});
