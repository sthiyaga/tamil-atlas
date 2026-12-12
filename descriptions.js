// Editorial descriptions of classical works (eras up to 1800), in English and Tamil. Not from Project Madurai.
// Rules are [title regex, text, optional author regex]; the first match wins.
// text is a pair { en, ta } built with T() or cat(); null means "no description" (essays, criticism, modern retellings).
(function () {
  const T = (en, ta) => ({ en, ta });
  const cat = (...parts) => ({ en: parts.map((p) => p.en).join(" "), ta: parts.map((p) => p.ta).join(" ") });

  const PRABANDHAM = T(
    "Part of the Nalayira Divya Prabandham, the 4,000 Tamil hymns of the twelve Alvars to Vishnu, gathered by Nathamuni around the 10th century.",
    "பன்னிரு ஆழ்வார்கள் திருமாலைப் போற்றிப் பாடிய நாலாயிரம் தமிழ்ப் பாசுரங்களின் தொகுப்பான நாலாயிர திவ்ய பிரபந்தத்தின் ஒரு பகுதி. ஏறத்தாழ 10ஆம் நூற்றாண்டில் நாதமுனிகள் இவற்றைத் தொகுத்தார்."
  );
  const TEVARAM = T(
    "Tevaram: hymns to Shiva sung at temples across the Tamil country. The hymns of Sambandar (Tirumurai 1–3), Appar (4–6) and Sundarar (7) form the first seven books of the Saiva canon, the Tirumurai.",
    "தேவாரம்: தமிழகமெங்கும் உள்ள கோயில்களில் சிவபெருமானைப் போற்றிப் பாடப்பட்ட பதிகங்கள். சம்பந்தர் (திருமுறை 1–3), அப்பர் (4–6), சுந்தரர் (7) ஆகியோரின் பதிகங்கள் சைவத் திருமுறைகளின் முதல் ஏழு நூல்களாக அமைகின்றன."
  );
  const MEYKANDA = T(
    "One of the fourteen Meykanda Sastras, the canonical treatises of Saiva Siddhanta philosophy.",
    "சைவ சித்தாந்தத்தின் அடிப்படை நூல்களான பதினான்கு மெய்கண்ட சாத்திரங்களுள் ஒன்று."
  );
  const UMAPATHI = cat(MEYKANDA, T(
    "Umapathi Sivacharya of Chidambaram (14th century) wrote eight of the fourteen.",
    "இவற்றுள் எட்டு நூல்களைச் சிதம்பரத்து உமாபதி சிவாச்சாரியார் (14ஆம் நூற்றாண்டு) இயற்றினார்."
  ));
  const KILKANAKKU = T(
    "One of the Eighteen Minor Classics (Patinenkilkanakku), short post-Sangam works mostly on ethics, with a few on love and war.",
    "பதினெண்கீழ்க்கணக்கு நூல்களுள் ஒன்று. சங்கம் மருவிய காலத்தைச் சேர்ந்த இச்சிறு நூல்கள் பெரும்பாலும் அறம் உரைப்பவை; சில அகத்தையும் ஒன்று போரையும் பாடுகின்றன."
  );
  const KUMARAGURUPARAR = T(
    "Kumaraguruparar (17th century), a Saiva poet-saint from Srivaikuntam, wrote in many of the minor prabandham genres.",
    "ஸ்ரீவைகுண்டத்தில் பிறந்த சைவ அருளாளர் குமரகுருபரர் (17ஆம் நூற்றாண்டு) பல சிற்றிலக்கிய வகைகளில் நூல்கள் இயற்றினார்."
  );
  const SIVAPRAKASAR = T(
    "Turaimangalam Sivaprakasa Swamigal (17th century) was a Veerashaiva poet who wrote many short devotional prabandhams.",
    "துறைமங்கலம் சிவப்பிரகாச சுவாமிகள் (17ஆம் நூற்றாண்டு) வீரசைவப் புலவர்; பல சிறு பக்திப் பிரபந்தங்களை இயற்றினார்."
  );
  const PATTU = T(
    "One of the Ten Idylls (Pattuppattu), the long poems of the Sangam corpus.",
    "சங்க இலக்கியத்தின் நீண்ட பாடல்களான பத்துப்பாட்டுள் ஒன்று."
  );
  const ETTU = T(
    "One of the Eight Anthologies (Ettuthokai) of Sangam poetry.",
    "சங்க இலக்கியத்தின் எட்டுத்தொகை நூல்களுள் ஒன்று."
  );
  const ARRU = T(
    "An arruppadai (guide poem), in which a performer who has been rewarded directs a poor fellow performer to the same patron.",
    "ஆற்றுப்படை நூல்: பரிசு பெற்ற ஒரு கலைஞன், வறுமையில் வாடும் மற்றொரு கலைஞனை அதே வள்ளலிடம் வழிப்படுத்துகிறான்."
  );
  const ULA = T(
    "In an ula the hero rides in procession and women of every age fall in love with him.",
    "உலாவில் பாட்டுடைத் தலைவன் வீதியுலா வர, எல்லாப் பருவப் பெண்களும் அவன்மேல் காதல் கொள்கின்றனர்."
  );
  const MADAL = T(
    "a lovesick woman threatens to ride the palmyra 'horse' (madal) in public to shame her lover.",
    "காதலனை ஊரறிய நாணச் செய்யப் பனைமடல் 'குதிரை' ஏறுவேன் என்று காதல் கொண்ட தலைவி அறிவிக்கிறாள்."
  );

  const RULES = [
    // Works about the classics, and later retellings: no description of their own.
    [/கட்டுரைகள்|திறனாய்வு|வாழ்க்கை வரலாறு|மணிமேகலை வெண்பா/, null],

    // Sangam
    [/திருக்குறள்/, cat(T(
      "1,330 couplets (kural) in 133 chapters of ten, in three books: virtue (aram), wealth and statecraft (porul), and love (inbam). The most widely read work of Tamil ethics; it speaks of conduct in general terms rather than in the name of any one creed.",
      "அதிகாரத்துக்குப் பத்தாக 133 அதிகாரங்களில் அமைந்த 1,330 குறள் வெண்பாக்கள்; அறத்துப்பால், பொருட்பால், இன்பத்துப்பால் என மூன்று பால்கள். தமிழில் மிகுதியாகப் படிக்கப்படும் அறநூல்; எந்த ஒரு சமயத்தின் பெயராலும் அன்றிப் பொதுவாக ஒழுக்கத்தை உரைக்கிறது."
    ), KILKANAKKU)],
    [/புற\s*நானூறு/, cat(T(
      "400 poems by more than 150 poets on puram (public) themes: war, kings and chieftains, generosity, praise, grief and death. A major source for early Tamil history.",
      "150க்கும் மேற்பட்ட புலவர்கள் பாடிய 400 புறப் பாடல்கள்: போர், மன்னர்கள், குறுநில மன்னர்கள், கொடை, புகழ், துயரம், இறப்பு. பண்டைத் தமிழக வரலாற்றுக்கு முதன்மைச் சான்று."
    ), ETTU)],
    [/அகநானூறு/, cat(T(
      "400 akam (love) poems of 13 to 31 lines. The number of each poem fixes its landscape, so every odd-numbered poem is set in the wasteland (palai). It has three sections: Kalitriyanai nirai (1–120), Manimidai pavalam (121–300) and Nittilakkovai (301–400).",
      "13 முதல் 31 அடிகள் கொண்ட 400 அகப் பாடல்கள். பாடலின் எண்ணே அதன் திணையைத் தீர்மானிக்கிறது; ஒற்றைப்படை எண் கொண்ட பாடல்கள் அனைத்தும் பாலைத் திணை. களிற்றியானை நிரை (1–120), மணிமிடை பவளம் (121–300), நித்திலக் கோவை (301–400) என மூன்று பிரிவுகள்."
    ), ETTU)],
    [/நற்றிணை/, cat(T(
      "400 love poems of 9 to 12 lines by about 175 poets, each set in one of the five landscapes (tinai) of Tamil love poetry.",
      "ஏறத்தாழ 175 புலவர்கள் பாடிய, 9 முதல் 12 அடிகள் கொண்ட 400 அகப் பாடல்கள்; ஒவ்வொன்றும் ஐந்திணைகளுள் ஒன்றில் அமைந்தது."
    ), ETTU)],
    [/குறுந்தொகை/, cat(T(
      "About 400 short love poems of four to eight lines, among the oldest and most quoted in Sangam poetry.",
      "4 முதல் 8 அடிகள் கொண்ட ஏறத்தாழ 400 சிறு அகப் பாடல்கள்; சங்கப் பாடல்களுள் மிகப் பழமையானவையும் மிகுதியாக மேற்கோள் காட்டப்படுபவையும் இவற்றுள் அடங்கும்."
    ), ETTU)],
    [/ஐங்குறு\s*நூறு/, cat(T(
      "500 very short love poems of three to six lines: a hundred for each of the five landscapes, each hundred by a single poet.",
      "3 முதல் 6 அடிகள் கொண்ட 500 மிகச் சிறிய அகப் பாடல்கள்: ஐந்திணைக்கும் திணைக்கு நூறு; ஒவ்வொரு நூறையும் ஒரே புலவர் பாடினார்."
    ), ETTU)],
    [/பதிற்றுப்பத்து/, cat(T(
      "'The ten tens': ten poems in praise of each of ten Chera kings. The first and last tens are lost.",
      "'பத்துப் பத்து': சேர மன்னர்கள் பதின்மர் ஒவ்வொருவரையும் போற்றும் பத்துப் பத்துப் பாடல்கள். முதல் பத்தும் இறுதிப் பத்தும் கிடைக்கவில்லை."
    ), ETTU)],
    [/பொருந[ா]?ராற்றுப்படை|பொருநாறாற்றுப்படை/, cat(T(
      "A war bard (porunan) guides another to the Chola king Karikalan.",
      "போர்க்களம் பாடும் பொருநன் ஒருவன் மற்றொருவனைச் சோழன் கரிகாலனிடம் வழிப்படுத்துகிறான்."
    ), ARRU, PATTU)],
    [/சிறுபாணாற்றுப்படை/, cat(T(
      "A bard guides another to the generous chieftain Nalliyakodan.",
      "பாணன் ஒருவன் மற்றொரு பாணனை வள்ளல் நல்லியக்கோடனிடம் வழிப்படுத்துகிறான்."
    ), ARRU, PATTU)],
    [/பெரும்பாணாற்றுப்படை/, cat(T(
      "A bard guides another to Tondaiman Ilantiraiyan of Kanchi, describing the lands and peoples along the way.",
      "பாணன் ஒருவன் மற்றொருவனைக் காஞ்சி மன்னன் தொண்டைமான் இளந்திரையனிடம் வழிப்படுத்துகிறான்; வழியில் உள்ள நிலங்களையும் மக்களையும் விவரிக்கிறது."
    ), ARRU, PATTU)],
    [/முல்லைப்\s*பாட்டு/, cat(T(
      "A wife waits through the rainy season for her husband, who is away at war. The shortest of the Ten Idylls, at 103 lines.",
      "போருக்குச் சென்ற கணவனுக்காகக் கார்காலம் முழுதும் தலைவி காத்திருக்கிறாள். பத்துப்பாட்டில் மிகச் சிறியது (103 அடிகள்)."
    ), PATTU)],
    [/மதுரைக்\s*காஞ்சி/, cat(T(
      "The longest of the Ten Idylls (782 lines). Addressed to the Pandya king Nedunchezhiyan, it describes Madurai through a day and a night and reminds the king that worldly glory passes.",
      "பத்துப்பாட்டில் மிக நீளமானது (782 அடிகள்). பாண்டியன் நெடுஞ்செழியனை முன்னிலைப்படுத்தி, மதுரையின் ஒரு பகலையும் இரவையும் விவரித்து, உலகப் பெருமை நிலையாதது என மன்னனுக்கு நினைவூட்டுகிறது."
    ), PATTU)],
    [/நெடுநல்\s*வாடை/, cat(T(
      "'The long good north wind': a queen pines in the cold season while her king is away in a war camp.",
      "'நெடுநல் வாடை': மன்னன் போர்ப் பாசறையில் இருக்க, குளிர்காலத்தில் அரசி பிரிவால் வருந்துகிறாள்."
    ), PATTU)],
    [/குறிஞ்சிப்\s*பாட்டு/, cat(T(
      "A love poem by Kapilar, said to have been written to teach a northern king about Tamil love poetry. It is known for its list of 99 flowers.",
      "கபிலர் பாடிய அகப் பாடல்; வடநாட்டு மன்னன் பிரகத்தனுக்குத் தமிழ் அகத்திணை மரபை அறிவிக்கப் பாடியதாகக் கூறப்படுகிறது. இதில் வரும் 99 மலர்களின் பட்டியல் புகழ்பெற்றது."
    ), PATTU)],
    [/பட்டினப்\s*பாலை/, cat(T(
      "Praise of Kaveripumpattinam, the Chola port of Karikalan's time, framed as a lover who will not leave his beloved even for that great city.",
      "கரிகாலன் காலச் சோழர் துறைமுக நகரான காவிரிப்பூம்பட்டினத்தின் புகழ்; அப்பெருநகரையே பெறுவதாயினும் காதலியைப் பிரிய மாட்டேன் என்னும் தலைவனின் கூற்றாக அமைந்தது."
    ), PATTU)],
    [/மலைபடு\s*கடாம்/, cat(T(
      "'The echoes of the mountain': a guide poem leading a performer (kuttar) to the hill chieftain Nannan, full of the sounds and sights of the hills.",
      "'மலைபடுகடாம்': கூத்தன் ஒருவனை மலைநாட்டுத் தலைவன் நன்னனிடம் வழிப்படுத்தும் ஆற்றுப்படை; மலைகளின் ஓசைகளும் காட்சிகளும் நிறைந்தது."
    ), ARRU, PATTU)],

    // Post-Sangam: the Eighteen Minor Classics
    [/நாலடியார்/, cat(T(
      "400 quatrains (venba) on ethics, traditionally said to be by Jain monks, arranged like the Thirukkural into virtue, wealth and love.",
      "அறம் உரைக்கும் 400 வெண்பாக்கள்; சமண முனிவர்கள் பாடியவை என்பது மரபு. திருக்குறளைப் போல அறம், பொருள், இன்பம் எனப் பகுக்கப்பட்டது."
    ), KILKANAKKU)],
    [/ஆசாரக்\s*கோவை/, cat(T(
      "About 100 verses on right personal conduct: daily routine, cleanliness, food and ritual.",
      "தனிமனித ஒழுக்கம் பற்றிய ஏறத்தாழ 100 பாடல்கள்: நாள் ஒழுக்கம், தூய்மை, உணவு, சடங்கு."
    ), KILKANAKKU)],
    [/இன்னா நாற்பது/, cat(T(
      "40 verses, each naming four things that are painful or harmful (inna).",
      "40 பாடல்கள்; ஒவ்வொன்றும் துன்பம் தரும் (இன்னா) நான்கைக் கூறுகிறது."
    ), KILKANAKKU)],
    [/இனியவை நாற்பது/, cat(T(
      "40 verses, each naming things that are sweet and good (iniyavai).",
      "40 பாடல்கள்; ஒவ்வொன்றும் இனிமையும் நன்மையும் தருவனவற்றைக் (இனியவை) கூறுகிறது."
    ), KILKANAKKU)],
    [/களவழி நாற்பது/, cat(T(
      "40 verses describing a battlefield after the Chola Senganan's victory over the Chera Kanaikkal Irumporai. The only war poem among the eighteen.",
      "சேரன் கணைக்கால் இரும்பொறையைச் சோழன் செங்கணான் வென்ற பின் போர்க்களத்தை விவரிக்கும் 40 பாடல்கள். பதினெட்டு நூல்களுள் போரைப் பாடும் ஒரே நூல்."
    ), KILKANAKKU)],
    [/முது\s*மொழிக்?\s*காஞ்சி/, cat(T(
      "100 short aphorisms in ten groups of ten, each line stating one piece of practical wisdom.",
      "பத்துப் பத்தாக அமைந்த 100 சிறு அறவுரைகள்; ஒவ்வோர் அடியும் ஒரு நடைமுறை அறிவுரையைக் கூறுகிறது."
    ), KILKANAKKU)],
    [/இன்னிலை/, cat(T(
      "Ethical verses attributed to Poigaiyar. Its place among the eighteen is disputed; some lists count Kainnilai instead.",
      "பொய்கையார் பாடியதாகக் கருதப்படும் அறப் பாடல்கள். பதினெட்டு நூல்களுள் இதன் இடம் சர்ச்சைக்குரியது; சில பட்டியல்கள் இதற்குப் பதிலாகக் கைந்நிலையைச் சேர்க்கின்றன."
    ), KILKANAKKU)],
    [/கைந்நிலை/, cat(T(
      "60 love poems, twelve for each of the five landscapes.",
      "ஐந்திணைக்கும் திணைக்குப் பன்னிரண்டாக 60 அகப் பாடல்கள்."
    ), KILKANAKKU)],
    [/ஐந்திணை ஐம்பது/, cat(T(
      "50 love poems, ten for each of the five landscapes.",
      "ஐந்திணைக்கும் திணைக்குப் பத்தாக 50 அகப் பாடல்கள்."
    ), KILKANAKKU)],
    [/ஐந்திணை எழுபது/, cat(T(
      "70 love poems, fourteen for each of the five landscapes.",
      "ஐந்திணைக்கும் திணைக்குப் பதினான்காக 70 அகப் பாடல்கள்."
    ), KILKANAKKU)],
    [/திணைமொழி ஐம்பது/, cat(T(
      "50 love poems, ten for each of the five landscapes.",
      "ஐந்திணைக்கும் திணைக்குப் பத்தாக 50 அகப் பாடல்கள்."
    ), KILKANAKKU)],
    [/திணைமாலை/, cat(T(
      "About 150 love poems on the five landscapes.",
      "ஐந்திணைகளைப் பாடும் ஏறத்தாழ 150 அகப் பாடல்கள்."
    ), KILKANAKKU)],
    [/ஏலாதி/, cat(T(
      "Named after a medicine of six spices led by cardamom (elam): each verse gives six pieces of advice.",
      "ஏலம் முதலான ஆறு பொருள்களால் ஆன மருந்தின் பெயர் கொண்டது: ஒவ்வொரு பாடலும் ஆறு அறிவுரைகளைத் தருகிறது."
    ), KILKANAKKU)],
    [/சிறு பஞ்ச மூலம்/, cat(T(
      "Named after a medicine of five small roots: each verse gives five pieces of advice.",
      "ஐந்து சிறு வேர்களால் ஆன மருந்தின் பெயர் கொண்டது: ஒவ்வொரு பாடலும் ஐந்து அறிவுரைகளைத் தருகிறது."
    ), KILKANAKKU)],
    [/கார் நாற்பது/, cat(T(
      "40 love poems set in the rainy season (kar), when the heroine waits for her husband to return as he promised.",
      "கார்காலத்தில், வாக்களித்தபடி கணவன் திரும்புவான் எனத் தலைவி காத்திருக்கும் 40 அகப் பாடல்கள்."
    ), KILKANAKKU)],
    [/பழமொழி/, cat(T(
      "400 verses, each ending with a proverb that it illustrates, often with a story.",
      "400 பாடல்கள்; ஒவ்வொன்றும் ஒரு பழமொழியில் முடிந்து, பெரும்பாலும் ஒரு கதையின் வழியாக அதை விளக்குகிறது."
    ), KILKANAKKU)],
    [/நான்மணிக்கடிகை/, cat(T(
      "About 100 verses, each setting out four 'gems' of advice.",
      "ஏறத்தாழ 100 பாடல்கள்; ஒவ்வொன்றும் நான்கு அறிவுரை 'மணிகளை'க் கூறுகிறது."
    ), KILKANAKKU)],
    [/திரிகடுகம்/, cat(T(
      "Named after a remedy of three pungent spices (dry ginger, pepper and long pepper): each verse names three things that help or harm.",
      "சுக்கு, மிளகு, திப்பிலி ஆகிய மூன்று காரப் பொருள்களால் ஆன மருந்தின் பெயர் கொண்டது: ஒவ்வொரு பாடலும் நன்மை அல்லது தீமை தரும் மூன்றைக் கூறுகிறது."
    ), KILKANAKKU)],

    // Post-Sangam epics
    [/சிலப்பதிகாரம்/, T(
      "'The tale of the anklet' by Ilango Adigal, one of the Five Great Epics. Kovalan is wrongly executed in Madurai as a thief, and his wife Kannagi proves his innocence with her anklet and burns the city. Its three books are named for the Chola, Pandya and Chera capitals: Puhar, Madurai and Vanji.",
      "இளங்கோவடிகள் இயற்றிய 'சிலம்பின் கதை'; ஐம்பெருங்காப்பியங்களுள் ஒன்று. கள்வன் எனத் தவறாகக் கருதப்பட்டுக் கோவலன் மதுரையில் கொல்லப்படுகிறான்; அவன் மனைவி கண்ணகி தன் சிலம்பால் அவன் குற்றமற்றவன் என நிறுவி நகரை எரிக்கிறாள். சோழ, பாண்டிய, சேரத் தலைநகரங்களின் பெயரால் புகார், மதுரை, வஞ்சி என மூன்று காண்டங்கள்."
    )],
    [/மணிமேகலை/, T(
      "Sattanar's sequel to the Silappathikaram and one of the Five Great Epics. Manimekalai, daughter of Kovalan and the dancer Madhavi, renounces the world and becomes a Buddhist nun. It includes an exposition of Buddhist thought.",
      "சீத்தலைச் சாத்தனார் இயற்றிய சிலப்பதிகாரத்தின் தொடர்ச்சி; ஐம்பெருங்காப்பியங்களுள் ஒன்று. கோவலனுக்கும் நடனமாது மாதவிக்கும் பிறந்த மணிமேகலை உலகைத் துறந்து பௌத்தத் துறவியாகிறாள். பௌத்தக் கொள்கை விளக்கமும் இதில் உள்ளது."
    )],

    // Vaishnava: Divya Prabandham
    [/இராமானுஜ நூற்றந்தாதி/, T(
      "108 verses by Tiruvarangathu Amudanar in praise of the teacher Ramanuja. It is included in the Divya Prabandham.",
      "ஆசாரியர் இராமானுசரைப் போற்றித் திருவரங்கத்தமுதனார் பாடிய 108 பாடல்கள். திவ்ய பிரபந்தத்தில் சேர்க்கப்பட்டுள்ளது."
    )],
    [/திருப்பல்லாண்டு/, cat(T(
      "12 verses by Periyalvar blessing Vishnu with 'many years' (pallandu). They open the whole collection.",
      "திருமாலைப் 'பல்லாண்டு' வாழ்க என வாழ்த்தும் பெரியாழ்வாரின் 12 பாசுரங்கள். முழுத் தொகுப்பும் இவற்றுடன் தொடங்குகிறது."
    ), PRABANDHAM)],
    [/நாச்சியார் திருமொழி/, cat(T(
      "143 verses in which Andal longs to marry Vishnu, including the famous dream of her wedding (Varanam ayiram).",
      "திருமாலை மணக்க ஆண்டாள் ஏங்கும் 143 பாசுரங்கள்; தன் திருமணத்தைக் கனவில் கண்டதாகப் பாடும் புகழ்பெற்ற 'வாரணம் ஆயிரம்' இதில் உள்ளது."
    ), PRABANDHAM)],
    [/திருப்பாவை/, cat(T(
      "30 verses by Andal in which girls keep a vow in the month of Margazhi and go at dawn to wake Krishna. It is still recited every December and January.",
      "மார்கழி நோன்பு நோற்கும் சிறுமியர் விடியலில் கண்ணனை எழுப்பச் செல்வதாக ஆண்டாள் பாடிய 30 பாசுரங்கள். இன்றும் ஒவ்வொரு மார்கழியிலும் ஓதப்படுகின்றன."
    ), PRABANDHAM)],
    [/பெருமாள் திருமொழி/, cat(T(
      "105 verses by the Chera king Kulasekhara Alvar, including songs in the voice of Devaki and of Dasaratha grieving for Rama.",
      "சேர மன்னர் குலசேகர ஆழ்வாரின் 105 பாசுரங்கள்; தேவகியின் குரலிலும், இராமனைப் பிரிந்து வருந்தும் தசரதனின் குரலிலும் அமைந்த பாடல்கள் இதில் அடங்கும்."
    ), PRABANDHAM)],
    [/பெரிய திருமொழி/, cat(T(
      "1,084 verses by Tirumangai Alvar on his pilgrimages to many Vishnu shrines; the largest single work in the canon.",
      "திருமங்கையாழ்வார் பல திருமால் தலங்களுக்குச் சென்று பாடிய 1,084 பாசுரங்கள்; தொகுப்பில் மிகப் பெரிய தனி நூல்."
    ), PRABANDHAM)],
    [/திருமொழி/, cat(T(
      "Periyalvar's Tirumozhi, about 460 verses, best known for its tender songs on Krishna's childhood.",
      "பெரியாழ்வார் திருமொழி: ஏறத்தாழ 460 பாசுரங்கள்; கண்ணனின் குழந்தைப் பருவத்தைப் பாடும் கனிவான பாடல்களுக்குப் பெயர்பெற்றது."
    ), PRABANDHAM), /பெரியாழ்வார்/],
    [/திருச்சந்த விருத்தம்/, cat(T(
      "120 verses by Tirumazhisai Alvar on the supremacy of Vishnu.",
      "திருமாலின் மேன்மையைப் பாடும் திருமழிசையாழ்வாரின் 120 பாசுரங்கள்."
    ), PRABANDHAM)],
    [/திருப்பள்ளியெழுச்சி/, cat(T(
      "10 verses by Tondaradippodi Alvar waking the god of Srirangam at dawn.",
      "திருவரங்கப் பெருமானை விடியலில் துயிலெழுப்பும் தொண்டரடிப்பொடியாழ்வாரின் 10 பாசுரங்கள்."
    ), PRABANDHAM), /தொண்டரடிப்பொடி/],
    [/அமலநாதிபிரான்|அமலனாதிபிரான்/, cat(T(
      "10 verses by Tiruppan Alvar describing the image of Ranganatha at Srirangam from feet to head.",
      "திருவரங்கநாதனின் திருமேனியைத் திருவடி முதல் திருமுடி வரை வருணிக்கும் திருப்பாணாழ்வாரின் 10 பாசுரங்கள்."
    ), PRABANDHAM)],
    [/கண்ணி/, cat(T(
      "11 verses (Kanninun siruttambu) by Madhurakavi Alvar, praising not God but his teacher Nammalvar.",
      "இறைவனை அன்றித் தம் ஆசாரியர் நம்மாழ்வாரைப் போற்றும் மதுரகவியாழ்வாரின் 11 பாசுரங்கள் (கண்ணிநுண் சிறுத்தாம்பு)."
    ), PRABANDHAM)],
    [/திருமாலை/, cat(T(
      "45 verses by Tondaradippodi Alvar on devotion to Ranganatha of Srirangam.",
      "திருவரங்கநாதன்பால் கொண்ட பக்தியைப் பாடும் தொண்டரடிப்பொடியாழ்வாரின் 45 பாசுரங்கள்."
    ), PRABANDHAM)],
    [/சிறிய திரு/, cat(
      T("Tirumangai Alvar's shorter madal poem, in which", "திருமங்கையாழ்வாரின் சிறிய திருமடல்:"),
      MADAL, PRABANDHAM
    )],
    [/திருக்குறுந்தாண்டகம்/, cat(T(
      "20 verses by Tirumangai Alvar in the short tandakam metre.",
      "குறுந்தாண்டக யாப்பில் திருமங்கையாழ்வார் பாடிய 20 பாசுரங்கள்."
    ), PRABANDHAM)],
    [/திருநெடுந்தாண்டகம்/, cat(T(
      "30 verses by Tirumangai Alvar in the long tandakam metre.",
      "நெடுந்தாண்டக யாப்பில் திருமங்கையாழ்வார் பாடிய 30 பாசுரங்கள்."
    ), PRABANDHAM)],
    [/நான்முகன் திருவந்தாதி/, cat(T(
      "About 96 venba verses by Tirumazhisai Alvar in andadi form, where each verse begins with the last word of the one before.",
      "ஒரு பாடலின் இறுதிச் சொல்லால் அடுத்த பாடல் தொடங்கும் அந்தாதி வடிவில் திருமழிசையாழ்வார் பாடிய ஏறத்தாழ 96 வெண்பாக்கள்."
    ), PRABANDHAM)],
    [/பெரிய திருவந்தாதி/, cat(T(
      "87 verses by Nammalvar in andadi form.",
      "அந்தாதி வடிவில் நம்மாழ்வார் பாடிய 87 பாசுரங்கள்."
    ), PRABANDHAM)],
    [/திருவந்தாதி/, cat(T(
      "100 venba verses in andadi form by one of the first three Alvars (Poigai, Bhutam and Pey). Tradition says the three met by chance one rainy night in a narrow shelter at Tirukkovalur and sang these works.",
      "முதலாழ்வார்கள் மூவருள் (பொய்கை, பூதம், பேய்) ஒருவர் அந்தாதி வடிவில் பாடிய 100 வெண்பாக்கள். ஒரு மழை இரவில் திருக்கோவலூரில் ஒரு குறுகிய இடைகழியில் மூவரும் தற்செயலாகச் சந்தித்து இவற்றைப் பாடினர் என்பது மரபு."
    ), PRABANDHAM)],
    [/திருவாசிரியம்/, cat(T(
      "7 long verses by Nammalvar in the asiriyam metre.",
      "ஆசிரியப்பாவில் நம்மாழ்வார் பாடிய 7 நீண்ட பாசுரங்கள்."
    ), PRABANDHAM)],
    [/திருவிருத்தம்/, cat(T(
      "100 verses by Nammalvar using the conventions of akam love poetry to express longing for God.",
      "அகத்திணை மரபுகளைக் கொண்டு இறைவன்பால் கொண்ட ஏக்கத்தைப் பாடும் நம்மாழ்வாரின் 100 பாசுரங்கள்."
    ), PRABANDHAM)],
    [/திருவெழுகூற்றிருக்கை/, cat(T(
      "A single poem by Tirumangai Alvar whose lines are built on a number pattern that can be drawn as a chariot.",
      "தேர் வடிவில் வரையக்கூடிய எண் அமைப்பில் அடிகள் அமைந்த, திருமங்கையாழ்வாரின் ஒரே பாடல்."
    ), PRABANDHAM)],
    [/பெரிய திருமடல்/, cat(
      T("Tirumangai Alvar's longer madal poem, in which", "திருமங்கையாழ்வாரின் பெரிய திருமடல்:"),
      MADAL, PRABANDHAM
    )],
    [/திருவாய்மொழி/, cat(T(
      "Nammalvar's 1,102 verses in ten 'hundreds', the heart of the Divya Prabandham, revered in Sri Vaishnavism as the Tamil Veda.",
      "ஏறத்தாழ நூறு நூறாகப் பத்துப் பிரிவுகளில் அமைந்த நம்மாழ்வாரின் 1,102 பாசுரங்கள்; திவ்ய பிரபந்தத்தின் உயிர்நாடி; ஸ்ரீவைணவத்தில் 'திராவிட வேதம்' எனப் போற்றப்படுகிறது."
    ), PRABANDHAM)],
    [/நாலாயிர திவ்ய பிரபந்தம்/, PRABANDHAM],
    [/தேசிக பிரபந்தம்/, T(
      "The Tamil poems of Vedanta Desika (14th century), the Sri Vaishnava philosopher who also wrote widely in Sanskrit.",
      "ஸ்ரீவைணவத் தத்துவ ஆசிரியர் வேதாந்த தேசிகரின் (14ஆம் நூற்றாண்டு) தமிழ்ப் பாடல்கள்; இவர் வடமொழியிலும் விரிவாக எழுதினார்."
    )],

    // Saiva canon (Tirumurai)
    [/தேவாரம்|திருக்குற்றாலப் பதிகம்|திருக்குறும்பாலப் பதிகம்/, TEVARAM],
    [/திருமுறை 9|திருஇசைப்பா/, T(
      "The Ninth Tirumurai: Tiruvisaippa, hymns to Shiva by nine poets of the Chola period (one of them the king Gandaraditya), with Sendanar's Tiruppallandu.",
      "ஒன்பதாம் திருமுறை: சோழர் காலப் புலவர்கள் ஒன்பதின்மர் (அவர்களுள் ஒருவர் மன்னர் கண்டராதித்தர்) சிவபெருமான் மீது பாடிய திருவிசைப்பாவும், சேந்தனாரின் திருப்பல்லாண்டும்."
    )],
    [/திருமுறை 11/, T(
      "The Eleventh Tirumurai: about 40 works by twelve poets. They range from Karaikkal Ammaiyar, the earliest Saiva poet-saint, to Nambiyandar Nambi, who compiled the Tirumurai.",
      "பதினோராம் திருமுறை: பன்னிரு புலவர்களின் ஏறத்தாழ 40 நூல்கள். காலத்தால் முந்திய சைவ அருளாளரான காரைக்கால் அம்மையார் முதல், திருமுறைகளைத் தொகுத்த நம்பியாண்டார் நம்பி வரை."
    )],
    [/திருமுறைகண்ட புராணம்/, T(
      "Umapathi Sivacharya's account of how the Tevaram hymns were recovered and arranged into books by Nambiyandar Nambi under the Chola king Rajaraja.",
      "சோழ மன்னர் இராசராசன் காலத்தில் நம்பியாண்டார் நம்பி தேவாரப் பதிகங்களை மீட்டு நூல்களாக வகுத்த வரலாற்றைக் கூறும் உமாபதி சிவாச்சாரியாரின் நூல்."
    )],
    [/சேக்கிழார் சுவாமிகள் புராணம்|திருத்தொண்டர் புராண வரலாறு/, T(
      "Umapathi Sivacharya's verse life of Sekkizhar, author of the Periya Puranam.",
      "பெரிய புராண ஆசிரியர் சேக்கிழாரின் வரலாற்றைச் செய்யுளில் கூறும் உமாபதி சிவாச்சாரியாரின் நூல்."
    )],
    [/பெரிய புராணம்|திருத்தொண்டர் புராணம்/, T(
      "Sekkizhar's 12th-century lives of the 63 Nayanmars, the Saiva saints, in about 4,250 verses. It forms the Twelfth Tirumurai, the last book of the Saiva canon.",
      "சைவ அடியார்களான அறுபத்து மூன்று நாயன்மார்களின் வரலாற்றை ஏறத்தாழ 4,250 பாடல்களில் கூறும் சேக்கிழாரின் 12ஆம் நூற்றாண்டு நூல். சைவத் திருமுறைகளின் இறுதி நூலான பன்னிரண்டாம் திருமுறை."
    )],

    // Saiva Siddhanta
    [/சிவஞான போதம்/, cat(T(
      "12 short sutras by Meykandar (13th century), the founding text of Saiva Siddhanta, on God, souls and the bonds that bind them.",
      "சைவ சித்தாந்தத்தின் முதல் நூலாக, பதி, பசு, பாசம் பற்றி மெய்கண்டார் (13ஆம் நூற்றாண்டு) இயற்றிய 12 சிறு நூற்பாக்கள்."
    ), MEYKANDA)],
    [/சிவஞான சித்தியார்/, cat(T(
      "Arulnandi Sivacharya's major exposition of Meykandar's teaching. Its first part (Parapakkam) refutes rival schools and the second (Supakkam) sets out Saiva Siddhanta.",
      "மெய்கண்டாரின் கொள்கையை விரித்துரைக்கும் அருணந்தி சிவாச்சாரியாரின் பெருநூல். முதற்பகுதியான பரபக்கம் பிற சமயங்களை மறுக்கிறது; இரண்டாம் பகுதியான சுபக்கம் சைவ சித்தாந்தத்தை நிறுவுகிறது."
    ), MEYKANDA)],
    [/இருபா இருபஃது/, cat(T(
      "20 verses by Arulnandi Sivacharya, alternating two metres, as a disciple's questions to his teacher.",
      "இரண்டு யாப்புகள் மாறி மாறி வர, மாணவன் ஆசிரியரிடம் கேட்கும் வினாக்களாக அருணந்தி சிவாச்சாரியார் பாடிய 20 பாடல்கள்."
    ), MEYKANDA)],
    [/உண்மை விளக்கம்/, cat(T(
      "54 verses by Manavasagam Kadandar explaining the 36 tattvas (constituents of existence) and the path to liberation.",
      "36 தத்துவங்களையும் வீடுபேற்று நெறியையும் விளக்கும் மனவாசகம் கடந்தாரின் 54 பாடல்கள்."
    ), MEYKANDA)],
    [/திருஉந்தியார்/, cat(T(
      "45 verses by Uyyavanda Devar (12th century), the earliest of the Meykanda Sastras.",
      "மெய்கண்ட சாத்திரங்களுள் காலத்தால் முந்தியதான, உய்யவந்த தேவநாயனாரின் (12ஆம் நூற்றாண்டு) 45 பாடல்கள்."
    ), MEYKANDA)],
    [/திருக்களிற்றுப்படியார்/, cat(T(
      "100 verses by a disciple of Uyyavanda Devar, expanding on the Tiruvundiyar.",
      "திருவுந்தியாரை விரித்துரைக்கும், உய்யவந்த தேவநாயனாரின் மாணவர் ஒருவர் இயற்றிய 100 பாடல்கள்."
    ), MEYKANDA)],
    [/திருவருட்பயன்/, cat(T(
      "100 couplets in the kural metre on God's grace, the soul and liberation.",
      "இறையருள், உயிர், வீடுபேறு பற்றிக் குறள் வெண்பா யாப்பில் அமைந்த 100 பாடல்கள்."
    ), UMAPATHI)],
    [/சங்கற்ப நிராகரணம்/, cat(T(
      "A refutation of rival philosophical schools.",
      "பிற தத்துவச் சமயங்களை மறுக்கும் நூல்."
    ), UMAPATHI)],
    [/கொடிக்கவி/, cat(T(
      "4 verses. Tradition says they were sung when the festival flag at Chidambaram would not rise.",
      "4 பாடல்கள். சிதம்பரத்தில் திருவிழாக் கொடி ஏறாதபோது பாடப்பட்டவை என்பது மரபு."
    ), UMAPATHI)],
    [/நெஞ்சு விடு தூது/, cat(T(
      "A messenger poem (tutu) in which the poet sends his own heart as messenger.",
      "புலவர் தம் நெஞ்சையே தூதாக அனுப்பும் தூது இலக்கியம்."
    ), UMAPATHI), /உமாபதி/],
    [/சிவப்பிரகாசம்|உண்மை நெறி விளக்கம்|போற்றீப்பஃறொடை|வினா வெண்பா/, UMAPATHI],
    [/கோயிற்புராணம்/, T(
      "Umapathi Sivacharya's sthala purana (temple legend) of Chidambaram and its dancing Shiva.",
      "சிதம்பரத்தையும் அங்கு ஆடும் நடராசப் பெருமானையும் பாடும் உமாபதி சிவாச்சாரியாரின் தல புராணம்."
    )],

    // Chola-age epics and court poetry
    [/இராமாயணம்/, T(
      "Kambar's 12th-century Tamil Ramayana (Ramavataram), over 10,000 verses in six books: Bala, Ayodhya, Aranya, Kishkindha, Sundara and Yuddha. It is the best-loved retelling of the Rama story in Tamil.",
      "கம்பரின் 12ஆம் நூற்றாண்டுத் தமிழ் இராமாயணம் (இராமாவதாரம்): பால, அயோத்தியா, ஆரணிய, கிட்கிந்தா, சுந்தர, யுத்த என ஆறு காண்டங்களில் 10,000க்கும் மேற்பட்ட பாடல்கள். தமிழில் இராமகதையின் மிகவும் விரும்பப்படும் வடிவம்."
    )],
    [/சீவக\s*சிந்தாமணி/, T(
      "Tiruttakka Thevar's 10th-century Jain epic, one of the Five Great Epics. The prince Jivaka wins kingdoms and eight wives, then renounces everything.",
      "திருத்தக்க தேவரின் 10ஆம் நூற்றாண்டுச் சமணக் காப்பியம்; ஐம்பெருங்காப்பியங்களுள் ஒன்று. இளவரசன் சீவகன் நாட்டையும் எட்டு மனைவியரையும் அடைந்து, இறுதியில் அனைத்தையும் துறக்கிறான்."
    )],
    [/சூளாமணி/, T(
      "Tolamozhi Thevar's Jain epic of the hero Tivittan (Triprishtha), counted among the Five Minor Epics.",
      "திவிட்டன் (திரிபிருஷ்டன்) என்ற வீரனைப் பற்றிய தோலாமொழித் தேவரின் சமணக் காப்பியம்; ஐஞ்சிறுகாப்பியங்களுள் ஒன்றாகக் கொள்ளப்படுகிறது."
    )],
    [/நளவெண்பா/, T(
      "Pugazhendi's retelling, in venba verses, of the story of Nala and Damayanti from the Mahabharata.",
      "மகாபாரதத்தில் வரும் நளன்–தமயந்தி கதையை வெண்பாக்களில் கூறும் புகழேந்திப் புலவரின் நூல்."
    )],
    [/கலிங்கத்துப்\s*பரணி/, T(
      "Jayankondar's parani (war poem) on the Chola Kulottunga I's campaign in Kalinga. It is famous for its scene of ghouls feasting on the battlefield.",
      "முதலாம் குலோத்துங்க சோழனின் கலிங்கப் படையெடுப்பைப் பாடும் சயங்கொண்டாரின் பரணி (போர் இலக்கியம்). போர்க்களத்தில் பேய்கள் விருந்துண்ணும் காட்சிக்குப் புகழ்பெற்றது."
    )],
    [/மூவருலா|சோழனுலா/, cat(T(
      "Ottakkuttar's three ula poems on the Chola kings Vikrama, Kulottunga II and Rajaraja II.",
      "சோழ மன்னர்கள் விக்கிரமன், இரண்டாம் குலோத்துங்கன், இரண்டாம் இராசராசன் ஆகியோர் மீது ஒட்டக்கூத்தர் பாடிய மூன்று உலாக்கள்."
    ), ULA)],
    [/குலோத்துங்கன் பிள்ளைத்தமிழ்/, T(
      "Ottakkuttar's pillaitamil on the Chola king Kulottunga II, an early example of a genre that celebrates its subject as a child through ten stages.",
      "சோழ மன்னர் இரண்டாம் குலோத்துங்கன் மீது ஒட்டக்கூத்தர் பாடிய பிள்ளைத்தமிழ்; பாட்டுடைத் தலைவரைக் குழந்தையாகப் பத்துப் பருவங்களில் போற்றும் இவ்வகையின் தொடக்ககால எடுத்துக்காட்டு."
    )],
    [/ஈட்டியெழுபது/, T(
      "70 verses traditionally attributed to Ottakkuttar, in praise of the Sengunthar community.",
      "செங்குந்தர் சமூகத்தைப் போற்றும் 70 பாடல்கள்; ஒட்டக்கூத்தர் பாடியதாக மரபு கூறுகிறது."
    )],
    [/நந்திக்கலம்பகம்/, T(
      "An anonymous 9th-century kalambakam (poem in mixed metres) praising the Pallava king Nandivarman III. It is the earliest surviving work in the genre.",
      "பல்லவ மன்னர் மூன்றாம் நந்திவர்மனைப் போற்றும், ஆசிரியர் பெயர் அறியப்படாத 9ஆம் நூற்றாண்டுக் கலம்பகம் (பல யாப்புகள் கலந்த நூல்). இவ்வகையில் கிடைக்கும் மிகப் பழைய நூல்."
    )],

    // Grammar and lexicons
    [/நன்னூல்/, T(
      "Pavanandi's 13th-century grammar of letters and words. It replaced the Tolkappiyam as the standard grammar for teaching.",
      "எழுத்து, சொல் ஆகியவற்றைக் கூறும் பவணந்தி முனிவரின் 13ஆம் நூற்றாண்டு இலக்கண நூல். கற்பித்தலில் தொல்காப்பியத்துக்குப் பதிலாக நிலையான இலக்கண நூலானது."
    )],
    [/யாப்பெருங்கலக்?\s*காரிகை/, T(
      "Amitasagara's handbook of Tamil prosody in kalitturai verses, by a Jain scholar.",
      "சமண அறிஞர் அமிதசாகரர் கட்டளைக் கலித்துறைப் பாடல்களில் இயற்றிய தமிழ் யாப்பிலக்கணக் கையேடு."
    )],
    [/தண்டி அலங்காரம்/, T(
      "A treatise on poetics and figures of speech, modelled on Dandin's Sanskrit Kavyadarsha.",
      "தண்டியின் வடமொழி நூலான காவ்யாதர்சத்தைத் தழுவிய அணியிலக்கண நூல்."
    )],
    [/சூடாமணி நிகண்டு/, T(
      "Mandala Purudar's 16th-century lexicon in verse, by a Jain scholar. Students learnt it by heart for centuries.",
      "சமண அறிஞர் மண்டலபுருடர் இயற்றிய 16ஆம் நூற்றாண்டுச் செய்யுள் வடிவ நிகண்டு (அகராதி). பல நூற்றாண்டுகள் மாணவர்கள் இதை மனப்பாடம் செய்தனர்."
    )],
    [/தொன்னூல் விளக்கம்/, T(
      "A grammar covering all five divisions of Tamil grammar (letters, words, meaning, prosody and rhetoric), by the Italian Jesuit Costanzo Beschi (Veeramamunivar, 18th century).",
      "எழுத்து, சொல், பொருள், யாப்பு, அணி என ஐந்திலக்கணத்தையும் கூறும், இத்தாலிய இயேசு சபைத் துறவி கான்ஸ்டான்சோ பெஸ்கி (வீரமாமுனிவர், 18ஆம் நூற்றாண்டு) இயற்றிய இலக்கண நூல்."
    )],

    // Later medieval: Murugan, Devi, Kumaraguruparar
    [/திருப்புகழ்/, T(
      "Arunagirinathar's songs (15th century) to Murugan, about 1,300 of them, known for their intricate rhythms (chandam).",
      "முருகன் மீது அருணகிரிநாதர் (15ஆம் நூற்றாண்டு) பாடிய ஏறத்தாழ 1,300 பாடல்கள்; நுட்பமான சந்த அமைப்புக்குப் பெயர்பெற்றவை."
    )],
    [/கந்தர் அலங்காரம்/, T(
      "About 100 verses by Arunagirinathar praising Murugan.",
      "முருகனைப் போற்றும் அருணகிரிநாதரின் ஏறத்தாழ 100 பாடல்கள்."
    )],
    [/கந்தர் அநுபூதி/, T(
      "51 verses by Arunagirinathar on the mystical experience of Murugan.",
      "முருகனை உணரும் அருள் அனுபவத்தைப் பாடும் அருணகிரிநாதரின் 51 பாடல்கள்."
    )],
    [/வேல் விருத்தம்/, T(
      "Three sets of verses by Arunagirinathar on Murugan's spear (vel), peacock (mayil) and rooster banner (seval).",
      "முருகனின் வேல், மயில், சேவல் ஆகியவற்றின் மீது அருணகிரிநாதர் பாடிய மூன்று விருத்தங்கள்."
    )],
    [/அபிராமி அந்தாதி/, T(
      "100 verses by Abhirami Bhattar (18th century) to the goddess Abirami at Tirukkadavur, in andadi form. Legend says the goddess made the moon rise on a new-moon night to save his word.",
      "திருக்கடவூர் அபிராமி அம்மை மீது அபிராமி பட்டர் (18ஆம் நூற்றாண்டு) அந்தாதி வடிவில் பாடிய 100 பாடல்கள். அவர் சொல்லைக் காக்க அம்மை அமாவாசை இரவில் நிலவைத் தோன்றச் செய்தாள் என்பது மரபுக் கதை."
    )],
    [/அபிராமி அம்மைப் பதிகம்|திருக்கடவூர் பதிகங்கள்/, T(
      "Hymns by Abhirami Bhattar (18th century) to the goddess Abirami at Tirukkadavur.",
      "திருக்கடவூர் அபிராமி அம்மை மீது அபிராமி பட்டர் (18ஆம் நூற்றாண்டு) பாடிய பதிகங்கள்."
    )],
    [/மீனாட்சிஅம்மை பிள்ளைத்தமிழ்/, cat(T(
      "Kumaraguruparar's pillaitamil on the goddess Meenakshi of Madurai, praising her as a child through ten stages. Tradition says the goddess came as a girl to hear it before the Nayak king.",
      "மதுரை மீனாட்சியம்மையைக் குழந்தையாகப் பத்துப் பருவங்களில் போற்றும் குமரகுருபரரின் பிள்ளைத்தமிழ். நாயக்க மன்னர் முன் இது அரங்கேறியபோது அம்மையே சிறுமியாக வந்து கேட்டாள் என்பது மரபு."
    ), KUMARAGURUPARAR)],
    [/சகலகலாவல்லி/, cat(T(
      "10 verses by Kumaraguruparar to Saraswati, goddess of learning.",
      "கல்வித் தெய்வமான கலைமகள் மீது குமரகுருபரர் பாடிய 10 பாடல்கள்."
    ), KUMARAGURUPARAR)],
    [/கந்தர் கலிவெண்பா/, cat(T(
      "A long kalivenba by Kumaraguruparar to Murugan of Tiruchendur.",
      "திருச்செந்தூர் முருகன் மீது குமரகுருபரர் பாடிய நீண்ட கலிவெண்பா."
    ), KUMARAGURUPARAR)],
    [/நீதி நெறி விளக்கம்/, cat(T(
      "About 100 verses by Kumaraguruparar on ethics and conduct.",
      "அறமும் ஒழுக்கமும் பற்றிய குமரகுருபரரின் ஏறத்தாழ 100 பாடல்கள்."
    ), KUMARAGURUPARAR)],
    [/கலம்பகம்/, cat(T(
      "A kalambakam: a poem in mixed metres and themes.",
      "கலம்பகம்: பல யாப்புகளும் பொருள்களும் கலந்த நூல்."
    ), KUMARAGURUPARAR), /குமரகுருபரர்/],
    [/பிள்ளைத்தமிழ்/, cat(T(
      "A pillaitamil, which praises its subject as a child through ten stages.",
      "பிள்ளைத்தமிழ்: பாட்டுடைத் தலைவரைக் குழந்தையாகப் பத்துப் பருவங்களில் போற்றும் நூல்."
    ), KUMARAGURUPARAR), /குமரகுருபரர்/],
    [/குறம்/, cat(T(
      "A kuram, in which a fortune-teller woman (kuratti) reads the future of someone in love.",
      "குறம்: காதல் கொண்ட ஒருவருக்குக் குறத்தி குறி சொல்லும் நூல்."
    ), KUMARAGURUPARAR), /குமரகுருபரர்/],
    [/மாலை|கோவை/, cat(T(
      "A devotional prabandham: a malai ('garland' of verses) or kovai (sequence of verses).",
      "பக்திப் பிரபந்தம்: மாலை (பாடல்களால் ஆன 'மாலை') அல்லது கோவை (தொடர்நிலைப் பாடல்கள்)."
    ), KUMARAGURUPARAR), /குமரகுருபரர்/],

    // Later medieval: Saiva poets
    [/திருக்குற்றாலக் குறவஞ்சி/, T(
      "Tirikuta Rasappa Kavirayar's 18th-century kuravanji (dance-drama). A fortune-teller reads the palm of Vasantavalli, who has fallen in love with Shiva of Kutralam. Still performed in dance.",
      "திரிகூடராசப்பக் கவிராயரின் 18ஆம் நூற்றாண்டுக் குறவஞ்சி (நாட்டிய நாடகம்). குற்றாலநாதர் மீது காதல் கொண்ட வசந்தவல்லிக்குக் குறத்தி குறி சொல்கிறாள். இன்றும் நடனமாக அரங்கேறுகிறது."
    )],
    [/திருக்குற்றால மாலை/, T(
      "A malai ('garland' of verses) on Kutralam and its Shiva temple, by Tirikuta Rasappa Kavirayar (18th century).",
      "குற்றாலத்தையும் அதன் சிவன் கோயிலையும் பாடும் திரிகூடராசப்பக் கவிராயரின் (18ஆம் நூற்றாண்டு) மாலை."
    )],
    [/திருவிளையாடற்? புராணம்/, T(
      "Paranjothi Munivar's 17th-century account of the 64 'divine sports' of Shiva at Madurai, in three books: Madurai, Koodal and Tiruvalavay.",
      "மதுரையில் சிவபெருமான் நிகழ்த்திய 64 திருவிளையாடல்களைக் கூறும் பரஞ்சோதி முனிவரின் 17ஆம் நூற்றாண்டு நூல்; மதுரை, கூடல், திருவாலவாய் என மூன்று காண்டங்கள்."
    )],
    [/காஞ்சிப் புராணம்/, T(
      "The sthala purana (temple legend) of Kanchipuram. Sivagnana Munivar (18th century) wrote the first book, and his disciple Kachiyappa Munivar the second.",
      "காஞ்சிபுரத்தின் தல புராணம். முதல் காண்டத்தைச் சிவஞான முனிவரும் (18ஆம் நூற்றாண்டு), இரண்டாம் காண்டத்தை அவர் மாணவர் கச்சியப்ப முனிவரும் இயற்றினர்."
    )],
    [/பேரூர்ப் புராணம்/, T(
      "Kachiyappa Munivar's sthala purana (temple legend) of Perur near Coimbatore.",
      "கோயம்புத்தூர் அருகே உள்ள பேரூரின் தல புராணம்; இயற்றியவர் கச்சியப்ப முனிவர்."
    )],
    [/திருத்தணிகையாற்றுப்படை/, T(
      "Kachiyappa Munivar's guide poem (arruppadai) leading devotees to Murugan at Tiruttani, after the Sangam pattern.",
      "சங்க மரபைப் பின்பற்றி, அடியார்களைத் திருத்தணிகை முருகனிடம் வழிப்படுத்தும் கச்சியப்ப முனிவரின் ஆற்றுப்படை."
    )],
    [/கச்சியப்பமுனிவர் பிரபந்தங்கள்/, T(
      "Short devotional prabandhams by Kachiyappa Munivar (18th century), a disciple of Sivagnana Munivar.",
      "சிவஞான முனிவரின் மாணவர் கச்சியப்ப முனிவர் (18ஆம் நூற்றாண்டு) இயற்றிய சிறு பக்திப் பிரபந்தங்கள்."
    )],
    [/சோமேசர் முதுமொழி வெண்பா/, T(
      "Verses by Sivagnana Munivar (18th century), each illustrating a Thirukkural couplet with a story, addressed to Shiva as Somesar.",
      "சோமேசர் எனும் சிவபெருமானை விளித்து, ஒவ்வொன்றும் ஒரு திருக்குறளை ஒரு கதையால் விளக்கும் சிவஞான முனிவரின் (18ஆம் நூற்றாண்டு) வெண்பாக்கள்."
    )],
    [/குளத்தூர் அமுதாம்பிகை/, T(
      "A pillaitamil by Sivagnana Munivar (18th century) on the goddess Amudambigai of Kulathur.",
      "குளத்தூர் அமுதாம்பிகை மீது சிவஞான முனிவர் (18ஆம் நூற்றாண்டு) பாடிய பிள்ளைத்தமிழ்."
    )],
    [/சொக்கநாத/, T(
      "Verses by Gurugnana Sambandar (16th century), founder of the Dharmapuram monastery, to Shiva as Sokkanathar of Madurai.",
      "தருமபுர ஆதீனத்தை நிறுவிய குருஞானசம்பந்தர் (16ஆம் நூற்றாண்டு) மதுரைச் சொக்கநாதர் மீது பாடிய பாடல்கள்."
    )],
    [/திருப்பாடற்றிரட்டு|தாயுமானவர் பாடல்கள்/, T(
      "The songs of Tayumanavar (18th century), a mystic poet who joined Saiva Siddhanta with Vedanta in simple, intense verse.",
      "சைவ சித்தாந்தத்தையும் வேதாந்தத்தையும் எளிய, உணர்ச்சிமிக்க பாடல்களில் இணைத்த அருளாளர் தாயுமானவரின் (18ஆம் நூற்றாண்டு) பாடல்கள்."
    )],
    [/ஆனைக்கா உலா/, cat(T(
      "An ula by Kalamegam (15th century) on Shiva of Tiruvanaikkaval.",
      "திருவானைக்காச் சிவபெருமான் மீது காளமேகப் புலவர் (15ஆம் நூற்றாண்டு) பாடிய உலா."
    ), ULA, T(
      "Kalamegam is famous for witty verses with double meanings (slesha).",
      "காளமேகம் இரட்டுற மொழிதல் (சிலேடை) பாடல்களுக்குப் புகழ்பெற்றவர்."
    ))],
    [/காளமேக/, T(
      "Kalamegam (15th century), a poet famous for witty verses with double meanings (slesha).",
      "இரட்டுற மொழிதல் (சிலேடை) பாடல்களுக்குப் புகழ்பெற்ற புலவர் காளமேகம் (15ஆம் நூற்றாண்டு)."
    )],
    [/சீகாழித் தலபுராணம்/, T(
      "Arunachala Kavirayar's 18th-century sthala purana (temple legend) of Sirkazhi, birthplace of Sambandar.",
      "சம்பந்தர் பிறந்த சீர்காழியின் தல புராணம்; அருணாசலக் கவிராயர் (18ஆம் நூற்றாண்டு) இயற்றியது."
    )],
    [/சேது பர்வதவர்த்தனி/, T(
      "A pillaitamil by Arunachala Kavirayar (18th century) on the goddess Parvathavardhini of Rameswaram.",
      "இராமேசுவரம் பர்வதவர்த்தனி அம்மை மீது அருணாசலக் கவிராயர் (18ஆம் நூற்றாண்டு) பாடிய பிள்ளைத்தமிழ்."
    )],
    [/சீறாப்புராணம்/, T(
      "Umaru Pulavar's 17th-century life of the Prophet Muhammad in about 5,000 verses, in three books. It is the best-known work of Tamil Islamic literature.",
      "நபிகள் நாயகத்தின் வாழ்க்கையை மூன்று காண்டங்களில் ஏறத்தாழ 5,000 பாடல்களில் கூறும் உமறுப் புலவரின் 17ஆம் நூற்றாண்டு நூல். தமிழ் இஸ்லாமிய இலக்கியத்தில் மிகவும் புகழ்பெற்றது."
    )],

    // Turaimangalam Sivaprakasar and others
    [/நால்வர் நான்மணி மாலை/, cat(T(
      "Sivaprakasar's verses in praise of the four great Saiva saints: Sambandar, Appar, Sundarar and Manikkavasagar.",
      "சைவ சமயக் குரவர் நால்வரான சம்பந்தர், அப்பர், சுந்தரர், மாணிக்கவாசகர் ஆகியோரைப் போற்றும் சிவப்பிரகாசரின் பாடல்கள்."
    ), SIVAPRAKASAR)],
    [/நன்னெறி/, cat(T(
      "40 venba verses by Sivaprakasar on ethics, each built on a simple image.",
      "ஒவ்வொன்றும் ஓர் எளிய உவமையில் அமைந்த, அறம் உரைக்கும் சிவப்பிரகாசரின் 40 வெண்பாக்கள்."
    ), SIVAPRAKASAR)],
    [/பிரபுலிங்க லீலை/, cat(T(
      "Sivaprakasar's Tamil version of a Kannada Veerashaiva work on the life of the saint Allama Prabhu.",
      "அல்லமப் பிரபுவின் வாழ்க்கையைக் கூறும் கன்னட வீரசைவ நூலின் சிவப்பிரகாசர் இயற்றிய தமிழ் வடிவம்."
    ), SIVAPRAKASAR)],
    [/திருக்கூவப்புராணம்/, cat(T(
      "Sivaprakasar's sthala purana (temple legend) of Tirukkuvam.",
      "சிவப்பிரகாசர் இயற்றிய திருக்கூவத்தின் தல புராணம்."
    ), SIVAPRAKASAR)],
    [/./, cat(T("A short devotional prabandham.", "சிறு பக்திப் பிரபந்தம்."), SIVAPRAKASAR), /சிவப்பிரகாச/],
    [/வெற்றிவேற்கை/, T(
      "Short maxims by the Pandya king Athiveerarama Pandiyan (16th century), also called Naruntokai, long used to teach children.",
      "பாண்டிய மன்னர் அதிவீரராம பாண்டியன் (16ஆம் நூற்றாண்டு) இயற்றிய சிறு நீதிமொழிகள்; நறுந்தொகை எனவும் அழைக்கப்படுகிறது. நெடுங்காலமாகச் சிறுவர்களுக்குக் கற்பிக்கப்பட்டு வருகிறது."
    )],
  ];

  const DERIVED = /உரை|மொழிபெயர்ப்பு|மொழியாக்கம்|translation|வசனம்|மூலமும்|கௌசல்யா ஹார்ட்|Kausalya Hart/i;

  window.DESCRIPTIONS = {
    // returns { text: { en, ta }, original } or null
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
