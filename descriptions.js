// Editorial descriptions of classical works (eras up to 1800). Not from Project Madurai.
// Rules are [title regex, text, optional author regex]; the first match wins.
// A rule with text null means "no description" (essays, criticism, modern retellings).
(function () {
  const PRABANDHAM = "Part of the Nalayira Divya Prabandham, the 4,000 Tamil hymns of the twelve Alvars to Vishnu, gathered by Nathamuni around the 10th century.";
  const TEVARAM = "Tevaram: hymns to Shiva sung at temples across the Tamil country. The hymns of Sambandar (Tirumurai 1–3), Appar (4–6) and Sundarar (7) form the first seven books of the Saiva canon, the Tirumurai.";
  const MEYKANDA = "One of the fourteen Meykanda Sastras, the canonical treatises of Saiva Siddhanta philosophy.";
  const UMAPATHI = MEYKANDA + " Umapathi Sivacharya of Chidambaram (14th century) wrote eight of the fourteen.";
  const KILKANAKKU = "One of the Eighteen Minor Classics (Patinenkilkanakku), short post-Sangam works mostly on ethics, with a few on love and war.";
  const KUMARAGURUPARAR = "Kumaraguruparar (17th century), a Saiva poet-saint from Srivaikuntam, wrote in many of the minor prabandham genres.";
  const SIVAPRAKASAR = "Turaimangalam Sivaprakasa Swamigal (17th century) was a Veerashaiva poet who wrote many short devotional prabandhams.";
  const PATTU = "One of the Ten Idylls (Pattuppattu), the long poems of the Sangam corpus.";
  const ETTU = "One of the Eight Anthologies (Ettuthokai) of Sangam poetry.";
  const ARRU = "An arruppadai (guide poem), in which a bard who has been rewarded directs a poor fellow bard to the same patron.";

  const RULES = [
    // Works about the classics, and later retellings: no description of their own.
    [/கட்டுரைகள்|திறனாய்வு|வாழ்க்கை வரலாறு|மணிமேகலை வெண்பா/, null],

    // Sangam
    [/திருக்குறள்/, "1,330 couplets (kural) in 133 chapters of ten, in three books: virtue (aram), wealth and statecraft (porul), and love (inbam). The most widely read work of Tamil ethics; it speaks of conduct in general terms rather than in the name of any one creed. " + KILKANAKKU],
    [/புற\s*நானூறு/, "400 poems by more than 150 poets on puram (public) themes: war, kings and chieftains, generosity, praise, grief and death. A major source for early Tamil history. " + ETTU],
    [/அகநானூறு/, "400 akam (love) poems of 13 to 31 lines. The number of each poem fixes its landscape, so every odd-numbered poem is set in the wasteland (palai). It has three sections: Kalitriyanai nirai (1–120), Manimidai pavalam (121–300) and Nittilakkovai (301–400). " + ETTU],
    [/நற்றிணை/, "400 love poems of 9 to 12 lines by about 175 poets, each set in one of the five landscapes (tinai) of Tamil love poetry. " + ETTU],
    [/குறுந்தொகை/, "About 400 short love poems of four to eight lines, among the oldest and most quoted in Sangam poetry. " + ETTU],
    [/ஐங்குறு\s*நூறு/, "500 very short love poems of three to six lines: a hundred for each of the five landscapes, each hundred by a single poet. " + ETTU],
    [/பதிற்றுப்பத்து/, "'The ten tens': ten poems in praise of each of ten Chera kings. The first and last tens are lost. " + ETTU],
    [/பொருந[ா]?ராற்றுப்படை|பொருநாறாற்றுப்படை/, "A war bard (porunan) guides another to the Chola king Karikalan. " + ARRU + " " + PATTU],
    [/சிறுபாணாற்றுப்படை/, "A bard guides another to the generous chieftain Nalliyakodan. " + ARRU + " " + PATTU],
    [/பெரும்பாணாற்றுப்படை/, "A bard guides another to Tondaiman Ilantiraiyan of Kanchi, describing the lands and peoples along the way. " + ARRU + " " + PATTU],
    [/முல்லைப்\s*பாட்டு/, "A wife waits through the rainy season for her husband, who is away at war. The shortest of the Ten Idylls, at 103 lines. " + PATTU],
    [/மதுரைக்\s*காஞ்சி/, "The longest of the Ten Idylls (782 lines). Addressed to the Pandya king Nedunchezhiyan, it describes Madurai from dawn to dawn and reminds the king that worldly glory passes. " + PATTU],
    [/நெடுநல்\s*வாடை/, "'The long good north wind': a queen pines in the cold season while her king is away in a war camp. " + PATTU],
    [/குறிஞ்சிப்\s*பாட்டு/, "A love poem by Kapilar, said to have been written to teach a northern king about Tamil love poetry. It is known for its list of 99 flowers. " + PATTU],
    [/பட்டினப்\s*பாலை/, "Praise of Kaveripumpattinam, the Chola port of Karikalan's time, framed as a lover who will not leave his beloved even for that great city. " + PATTU],
    [/மலைபடு\s*கடாம்/, "'The echoes of the mountain': a guide poem leading a bard to the hill chieftain Nannan, full of the sounds and sights of the hills. " + ARRU + " " + PATTU],

    // Post-Sangam: the Eighteen Minor Classics
    [/நாலடியார்/, "400 quatrains (venba) on ethics, traditionally said to be by Jain monks, arranged like the Thirukkural into virtue, wealth and love. " + KILKANAKKU],
    [/ஆசாரக்\s*கோவை/, "About 100 verses on right personal conduct: daily routine, cleanliness, food and ritual. " + KILKANAKKU],
    [/இன்னா நாற்பது/, "40 verses, each naming four things that are painful or harmful (inna). " + KILKANAKKU],
    [/இனியவை நாற்பது/, "40 verses, each naming things that are sweet and good (iniyavai). " + KILKANAKKU],
    [/களவழி நாற்பது/, "40 verses describing a battlefield after the Chola Senganan's victory over the Chera Kanaikkal Irumporai. The only war poem among the eighteen. " + KILKANAKKU],
    [/முது\s*மொழிக்?\s*காஞ்சி/, "100 short aphorisms in ten groups of ten, each line stating one piece of practical wisdom. " + KILKANAKKU],
    [/இன்னிலை/, "Ethical verses attributed to Poigaiyar. Its place among the eighteen is disputed; some lists count Kainnilai instead. " + KILKANAKKU],
    [/கைந்நிலை/, "60 love poems, twelve for each of the five landscapes. " + KILKANAKKU],
    [/ஐந்திணை ஐம்பது/, "50 love poems, ten for each of the five landscapes. " + KILKANAKKU],
    [/ஐந்திணை எழுபது/, "70 love poems, fourteen for each of the five landscapes. " + KILKANAKKU],
    [/திணைமொழி ஐம்பது/, "50 love poems, ten for each of the five landscapes. " + KILKANAKKU],
    [/திணைமாலை/, "About 150 love poems on the five landscapes. " + KILKANAKKU],
    [/ஏலாதி/, "Named after a medicine of six spices: each verse gives six pieces of advice. " + KILKANAKKU],
    [/சிறு பஞ்ச மூலம்/, "Named after a medicine of five small roots: each verse gives five pieces of advice. " + KILKANAKKU],
    [/கார் நாற்பது/, "40 love poems set in the rainy season (kar), when the heroine waits for her husband to return as he promised. " + KILKANAKKU],
    [/பழமொழி/, "400 verses, each ending with a proverb that it illustrates, often with a story. " + KILKANAKKU],
    [/நான்மணிக்கடிகை/, "About 100 verses, each setting out four 'gems' of advice. " + KILKANAKKU],
    [/திரிகடுகம்/, "Named after a remedy of three pungent spices (dry ginger, pepper and long pepper): each verse names three things that help or harm. " + KILKANAKKU],

    // Post-Sangam epics
    [/சிலப்பதிகாரம்/, "'The tale of the anklet' by Ilango Adigal, one of the Five Great Epics. Kovalan is wrongly executed in Madurai as a thief, and his wife Kannagi proves his innocence with her anklet and burns the city. Its three books are named for the Chola, Pandya and Chera capitals: Puhar, Madurai and Vanji."],
    [/மணிமேகலை/, "Sattanar's sequel to the Silappathikaram and one of the Five Great Epics. Manimekalai, daughter of Kovalan and the dancer Madhavi, renounces the world and becomes a Buddhist nun. It includes an exposition of Buddhist thought."],

    // Vaishnava: Divya Prabandham
    [/இராமானுஜ நூற்றந்தாதி/, "108 verses by Tiruvarangathu Amudanar in praise of the teacher Ramanuja. It is included in the Divya Prabandham."],
    [/திருப்பல்லாண்டு/, "12 verses by Periyalvar blessing Vishnu with 'many years' (pallandu). They open the whole collection. " + PRABANDHAM],
    [/நாச்சியார் திருமொழி/, "143 verses in which Andal longs to marry Vishnu, including the famous dream of her wedding (Varanam ayiram). " + PRABANDHAM],
    [/திருப்பாவை/, "30 verses by Andal in which girls keep a vow in the month of Margazhi and go at dawn to wake Krishna. It is still recited every December and January. " + PRABANDHAM],
    [/பெருமாள் திருமொழி/, "105 verses by the Chera king Kulasekhara Alvar, including songs in the voice of Devaki and of Dasaratha grieving for Rama. " + PRABANDHAM],
    [/பெரிய திருமொழி/, "1,084 verses by Tirumangai Alvar on his pilgrimages to many Vishnu shrines; the largest single work in the canon. " + PRABANDHAM],
    [/திருமொழி/, "Periyalvar's Tirumozhi, about 460 verses, best known for its tender songs on Krishna's childhood. " + PRABANDHAM, /பெரியாழ்வார்/],
    [/திருச்சந்த விருத்தம்/, "120 verses by Tirumazhisai Alvar on the supremacy of Vishnu. " + PRABANDHAM],
    [/திருப்பள்ளியெழுச்சி/, "10 verses by Tondaradippodi Alvar waking the god of Srirangam at dawn. " + PRABANDHAM, /தொண்டரடிப்பொடி/],
    [/அமலநாதிபிரான்|அமலனாதிபிரான்/, "10 verses by Tiruppan Alvar describing the image of Ranganatha at Srirangam from feet to head. " + PRABANDHAM],
    [/கண்ணி/, "11 verses (Kanninun siruttambu) by Madhurakavi Alvar, praising not God but his teacher Nammalvar. " + PRABANDHAM],
    [/திருமாலை/, "45 verses by Tondaradippodi Alvar on devotion to Ranganatha of Srirangam. " + PRABANDHAM],
    [/சிறிய திரு/, "Tirumangai Alvar's shorter madal poem, in which a lovesick woman threatens to ride the palmyra 'horse' in public to shame her lover. " + PRABANDHAM],
    [/திருக்குறுந்தாண்டகம்/, "20 verses by Tirumangai Alvar in the short tandakam metre. " + PRABANDHAM],
    [/திருநெடுந்தாண்டகம்/, "30 verses by Tirumangai Alvar in the long tandakam metre. " + PRABANDHAM],
    [/நான்முகன் திருவந்தாதி/, "About 96 venba verses by Tirumazhisai Alvar in andadi form, where each verse begins with the last word of the one before. " + PRABANDHAM],
    [/பெரிய திருவந்தாதி/, "87 verses by Nammalvar in andadi form. " + PRABANDHAM],
    [/திருவந்தாதி/, "100 venba verses in andadi form by one of the first three Alvars (Poigai, Bhutam and Pey). Tradition says the three met by chance one rainy night in a narrow shelter at Tirukkovalur and sang these works. " + PRABANDHAM],
    [/திருவாசிரியம்/, "7 long verses by Nammalvar in the asiriyam metre. " + PRABANDHAM],
    [/திருவிருத்தம்/, "100 verses by Nammalvar using the conventions of akam love poetry to express longing for God. " + PRABANDHAM],
    [/திருவெழுகூற்றிருக்கை/, "A single poem by Tirumangai Alvar whose lines are built on a number pattern that can be drawn as a chariot. " + PRABANDHAM],
    [/பெரிய திருமடல்/, "Tirumangai Alvar's longer madal poem, in which a lovesick woman threatens to ride the palmyra 'horse' in public to shame her lover. " + PRABANDHAM],
    [/திருவாய்மொழி/, "Nammalvar's 1,102 verses in ten 'hundreds', the heart of the Divya Prabandham, revered in Sri Vaishnavism as the Tamil Veda. " + PRABANDHAM],
    [/நாலாயிர திவ்ய பிரபந்தம்/, PRABANDHAM],
    [/தேசிக பிரபந்தம்/, "The Tamil poems of Vedanta Desika (14th century), the Sri Vaishnava philosopher who also wrote widely in Sanskrit."],

    // Saiva canon (Tirumurai)
    [/தேவாரம்|திருக்குற்றாலப் பதிகம்|திருக்குறும்பாலப் பதிகம்/, TEVARAM],
    [/திருமுறை 9|திருஇசைப்பா/, "The Ninth Tirumurai: Tiruvisaippa, hymns to Shiva by nine poets of the Chola period (one of them the king Gandaraditya), with Sendanar's Tiruppallandu."],
    [/திருமுறை 11/, "The Eleventh Tirumurai: about 40 works by twelve poets. They range from Karaikkal Ammaiyar, the earliest Saiva poet-saint, to Nambiyandar Nambi, who compiled the Tirumurai."],
    [/திருமுறைகண்ட புராணம்/, "Umapathi Sivacharya's account of how the Tevaram hymns were recovered and arranged into books by Nambiyandar Nambi under the Chola king Rajaraja."],
    [/சேக்கிழார் சுவாமிகள் புராணம்|திருத்தொண்டர் புராண வரலாறு/, "Umapathi Sivacharya's verse life of Sekkizhar, author of the Periya Puranam."],
    [/பெரிய புராணம்|திருத்தொண்டர் புராணம்/, "Sekkizhar's 12th-century lives of the 63 Nayanmars, the Saiva saints, in about 4,250 verses. It forms the Twelfth Tirumurai, the last book of the Saiva canon."],

    // Saiva Siddhanta
    [/சிவஞான போதம்/, "12 short sutras by Meykandar (13th century), the founding text of Saiva Siddhanta, on God, souls and the bonds that bind them. " + MEYKANDA],
    [/சிவஞான சித்தியார்/, "Arulnandi Sivacharya's major exposition of Meykandar's teaching. Its first part (Parapakkam) refutes rival schools and the second (Supakkam) sets out Saiva Siddhanta. " + MEYKANDA],
    [/இருபா இருபஃது/, "20 verses by Arulnandi Sivacharya, alternating two metres, as a disciple's questions to his teacher. " + MEYKANDA],
    [/உண்மை விளக்கம்/, "54 verses by Manavasagam Kadandar explaining the 36 tattvas (constituents of existence) and the path to liberation. " + MEYKANDA],
    [/திருஉந்தியார்/, "45 verses by Uyyavanda Devar (12th century), the earliest of the Meykanda Sastras. " + MEYKANDA],
    [/திருக்களிற்றுப்படியார்/, "100 verses by a disciple of Uyyavanda Devar, expanding on the Tiruvundiyar. " + MEYKANDA],
    [/திருவருட்பயன்/, "100 couplets in the kural metre on God's grace, the soul and liberation. " + UMAPATHI],
    [/சங்கற்ப நிராகரணம்/, "A refutation of rival philosophical schools. " + UMAPATHI],
    [/கொடிக்கவி/, "4 verses. Tradition says they were sung when the festival flag at Chidambaram would not rise. " + UMAPATHI],
    [/நெஞ்சு விடு தூது/, "A messenger poem (tutu) in which the poet sends his own heart as messenger. " + UMAPATHI, /உமாபதி/],
    [/சிவப்பிரகாசம்|உண்மை நெறி விளக்கம்|போற்றீப்பஃறொடை|வினா வெண்பா/, UMAPATHI],
    [/கோயிற்புராணம்/, "Umapathi Sivacharya's sthala purana (temple legend) of Chidambaram and its dancing Shiva."],

    // Chola-age epics and court poetry
    [/இராமாயணம்/, "Kambar's 12th-century Tamil Ramayana (Ramavataram), over 10,000 verses in six books: Bala, Ayodhya, Aranya, Kishkindha, Sundara and Yuddha. It is the best-loved retelling of the Rama story in Tamil."],
    [/சீவக\s*சிந்தாமணி/, "Tiruttakka Thevar's 10th-century Jain epic, one of the Five Great Epics. The prince Jivaka wins kingdoms and eight wives, then renounces everything."],
    [/சூளாமணி/, "Tolamozhi Thevar's Jain epic of the hero Tivittan (Triprishtha), counted among the Five Minor Epics."],
    [/நளவெண்பா/, "Pugazhendi's retelling, in venba verses, of the story of Nala and Damayanti from the Mahabharata."],
    [/கலிங்கத்துப்\s*பரணி/, "Jayankondar's parani (war poem) on the Chola Kulottunga I's campaign in Kalinga. It is famous for its scene of ghouls feasting on the battlefield."],
    [/மூவருலா|சோழனுலா/, "Ottakkuttar's three ula poems on the Chola kings Vikrama, Kulottunga II and Rajaraja II. In an ula the king rides in procession and women of every age fall in love with him."],
    [/குலோத்துங்கன் பிள்ளைத்தமிழ்/, "Ottakkuttar's pillaitamil on the Chola king Kulottunga II, an early example of a genre that celebrates its subject as a child through ten stages."],
    [/ஈட்டியெழுபது/, "70 verses traditionally attributed to Ottakkuttar, in praise of the Sengunthar community."],
    [/நந்திக்கலம்பகம்/, "An anonymous 9th-century kalambakam (poem in mixed metres) praising the Pallava king Nandivarman III. It is the earliest surviving work in the genre."],

    // Grammar and lexicons
    [/நன்னூல்/, "Pavanandi's 13th-century grammar of letters and words. It replaced the Tolkappiyam as the standard grammar for teaching."],
    [/யாப்பெருங்கலக்?\s*காரிகை/, "Amitasagara's handbook of Tamil prosody in kalitturai verses, by a Jain scholar."],
    [/தண்டி அலங்காரம்/, "A treatise on poetics and figures of speech, modelled on Dandin's Sanskrit Kavyadarsha."],
    [/சூடாமணி நிகண்டு/, "Mandala Purudar's 16th-century lexicon in verse, by a Jain scholar. Students learnt it by heart for centuries."],
    [/தொன்னூல் விளக்கம்/, "A grammar covering all five divisions of Tamil grammar (letters, words, meaning, prosody and rhetoric), by the Italian Jesuit Constanzo Beschi (Veeramamunivar, 18th century)."],

    // Later medieval: Murugan, Devi, Kumaraguruparar
    [/திருப்புகழ்/, "Arunagirinathar's songs (15th century) to Murugan, about 1,300 of them, known for their intricate rhythms (chandam)."],
    [/கந்தர் அலங்காரம்/, "About 100 verses by Arunagirinathar praising Murugan."],
    [/கந்தர் அநுபூதி/, "51 verses by Arunagirinathar on the mystical experience of Murugan."],
    [/வேல் விருத்தம்/, "Three sets of verses by Arunagirinathar on Murugan's spear (vel), peacock (mayil) and rooster banner (seval)."],
    [/அபிராமி அந்தாதி/, "100 verses by Abhirami Bhattar (18th century) to the goddess Abirami at Tirukkadavur, in andadi form. Legend says the goddess made the moon rise on a new-moon night to save his word."],
    [/அபிராமி அம்மைப் பதிகம்|திருக்கடவூர் பதிகங்கள்/, "Hymns by Abhirami Bhattar (18th century) to the goddess Abirami at Tirukkadavur."],
    [/மீனாட்சிஅம்மை பிள்ளைத்தமிழ்/, "Kumaraguruparar's pillaitamil on the goddess Meenakshi of Madurai, praising her as a child through ten stages. Tradition says the goddess came as a girl to hear it before the Nayak king. " + KUMARAGURUPARAR],
    [/சகலகலாவல்லி/, "10 verses by Kumaraguruparar to Saraswati, goddess of learning. " + KUMARAGURUPARAR],
    [/கந்தர் கலிவெண்பா/, "A long kalivenba by Kumaraguruparar to Murugan of Tiruchendur. " + KUMARAGURUPARAR],
    [/நீதி நெறி விளக்கம்/, "About 100 verses by Kumaraguruparar on ethics and conduct. " + KUMARAGURUPARAR],
    [/கலம்பகம்/, "A kalambakam: a poem in mixed metres and themes. " + KUMARAGURUPARAR, /குமரகுருபரர்/],
    [/பிள்ளைத்தமிழ்/, "A pillaitamil, which praises its subject as a child through ten stages. " + KUMARAGURUPARAR, /குமரகுருபரர்/],
    [/குறம்/, "A kuram, in which a fortune-teller woman (kuratti) reads the future of someone in love. " + KUMARAGURUPARAR, /குமரகுருபரர்/],
    [/மாலை|கோவை/, "A devotional prabandham: a malai ('garland' of verses) or kovai (sequence of verses). " + KUMARAGURUPARAR, /குமரகுருபரர்/],

    // Later medieval: Saiva poets
    [/திருக்குற்றாலக் குறவஞ்சி/, "Tirikuta Rasappa Kavirayar's 18th-century kuravanji (dance-drama). A fortune-teller reads the palm of Vasantavalli, who has fallen in love with Shiva of Kutralam. Still performed in dance."],
    [/திருக்குற்றால மாலை/, "A malai ('garland' of verses) on Kutralam and its Shiva temple, by Tirikuta Rasappa Kavirayar (18th century)."],
    [/திருவிளையாடற்? புராணம்/, "Paranjothi Munivar's 17th-century account of the 64 'divine sports' of Shiva at Madurai, in three books: Madurai, Koodal and Tiruvalavay."],
    [/காஞ்சிப் புராணம்/, "The sthala purana (temple legend) of Kanchipuram. Sivagnana Munivar (18th century) wrote the first book, and his disciple Kachiyappa Munivar the second."],
    [/பேரூர்ப் புராணம்/, "Kachiyappa Munivar's sthala purana (temple legend) of Perur near Coimbatore."],
    [/திருத்தணிகையாற்றுப்படை/, "Kachiyappa Munivar's guide poem (arruppadai) leading devotees to Murugan at Tiruttani, after the Sangam pattern."],
    [/கச்சியப்பமுனிவர் பிரபந்தங்கள்/, "Short devotional prabandhams by Kachiyappa Munivar (18th century), a disciple of Sivagnana Munivar."],
    [/சோமேசர் முதுமொழி வெண்பா/, "Verses by Sivagnana Munivar (18th century), each illustrating a Thirukkural couplet with a story, addressed to Shiva as Somesar."],
    [/குளத்தூர் அமுதாம்பிகை/, "A pillaitamil by Sivagnana Munivar (18th century) on the goddess Amudambigai of Kulathur."],
    [/சொக்கநாத/, "Verses by Gurugnana Sambandar (16th century), founder of the Dharmapuram monastery, to Shiva as Sokkanathar of Madurai."],
    [/திருப்பாடற்றிரட்டு|தாயுமானவர் பாடல்கள்/, "The songs of Tayumanavar (18th century), a mystic poet who joined Saiva Siddhanta with Vedanta in simple, intense verse."],
    [/ஆனைக்கா உலா/, "An ula by Kalamegam (15th century) on Shiva of Tiruvanaikkaval. In an ula the god rides in procession and women of every age fall in love with him. Kalamegam is famous for witty verses with double meanings (slesha)."],
    [/காளமேக/, "Kalamegam (15th century), a poet famous for witty verses with double meanings (slesha)."],
    [/சீகாழித் தலபுராணம்/, "Arunachala Kavirayar's 18th-century sthala purana (temple legend) of Sirkazhi, birthplace of Sambandar."],
    [/சேது பர்வதவர்த்தனி/, "A pillaitamil by Arunachala Kavirayar (18th century) on the goddess Parvathavardhini of Rameswaram."],
    [/சீறாப்புராணம்/, "Umaru Pulavar's 17th-century life of the Prophet Muhammad in about 5,000 verses, in three books. It is the best-known work of Tamil Islamic literature."],

    // Turaimangalam Sivaprakasar and others
    [/நால்வர் நான்மணி மாலை/, "Sivaprakasar's verses in praise of the four great Saiva saints: Sambandar, Appar, Sundarar and Manikkavasagar. " + SIVAPRAKASAR],
    [/நன்னெறி/, "40 venba verses by Sivaprakasar on ethics, each built on a simple image. " + SIVAPRAKASAR],
    [/பிரபுலிங்க லீலை/, "Sivaprakasar's Tamil version of a Kannada Veerashaiva work on the life of the saint Allama Prabhu. " + SIVAPRAKASAR],
    [/திருக்கூவப்புராணம்/, "Sivaprakasar's sthala purana (temple legend) of Tirukkuvam. " + SIVAPRAKASAR],
    [/./, "A short devotional prabandham. " + SIVAPRAKASAR, /சிவப்பிரகாச/],
    [/வெற்றிவேற்கை/, "Short maxims by the Pandya king Athiveerarama Pandiyan (16th century), also called Naruntokai, long used to teach children."],
  ];

  const DERIVED = /உரை|மொழிபெயர்ப்பு|மொழியாக்கம்|translation|வசனம்|மூலமும்|கௌசல்யா ஹார்ட்|Kausalya Hart/i;

  window.DESCRIPTIONS = {
    lookup(title, author) {
      const who = author || "";
      for (const [re, text, needs] of RULES) {
        if (!re.test(title) || (needs && !needs.test(who))) continue;
        if (!text) return null;
        return { text, original: DERIVED.test(title + " " + who) };
      }
      return null;
    },
  };
})();
