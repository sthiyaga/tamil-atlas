// Estimated dates for catalogue entries. The catalogue itself gives no composition dates, so these come from
// widely accepted scholarly estimates for specific texts, or from the documented lifetime of a credited author.
// Anything disputed, attributed to a name borne by several poets, or not covered here resolves to "unknown".
// Translations, commentaries and editions are dated only through a dated original text, never by the translator.
(function () {
  const ERAS = [
    { id: "sangam", ta: "சங்க காலம்", en: "Sangam age", from: -300, to: 300 },
    { id: "post", ta: "சங்கம் மருவிய காலம்", en: "Post-Sangam", from: 300, to: 600 },
    { id: "bhakti", ta: "பக்தி காலம்", en: "Bhakti age", from: 600, to: 900 },
    { id: "chola", ta: "சோழர் காலம்", en: "Chola age", from: 900, to: 1300 },
    { id: "late", ta: "பிற்கால இடைக்காலம்", en: "Later medieval", from: 1300, to: 1800 },
    { id: "c19", ta: "19ஆம் நூற்றாண்டு", en: "19th century", from: 1800, to: 1900 },
    { id: "modern", ta: "நவீன காலம்", en: "1900 – today", from: 1900, to: 2026 },
    { id: "unknown", ta: "காலம் அறியப்படாதவை", en: "Date unknown", from: null, to: null }
  ];

  // [title pattern, from, to, basis]. from === null means "known to be disputed": stop and mark unknown.
  const TEXTS = [
    [/^திருக்குறள்/, -100, 500, "Thirukkural. Scholarly estimates range from about the 1st c. BCE to the 5th c. CE."],
    [/நற்றிணை|குறுந்தொகை|ஐங்குறு ?நூறு|பதிற்றுப்பத்து|அகநானூ?று|புற ?நானூறு|பொருந[ா]?ராற்றுப்படை|பொருநாறாற்றுப்படை|சிறுபாணாற்றுப்படை|பெரும்பாணாற்றுப்படை|முல்லைப் ?பாட்டு|மதுரைக் ?காஞ்சி|நெடுநல் ?வாடை|குறிஞ்சிப் ?பாட்டு|பட்டினப்பாலை|மலைபடு ?கடாம்/, -300, 300, "Sangam anthologies (Ettuthokai / Pattuppattu), generally dated c. 3rd c. BCE – 3rd c. CE."],
    [/பரிபாடல்|கலித்தொகை|திருமுருகாற்றுப்படை/, null, null, "Usually considered a later layer of the Sangam corpus; its date is uncertain."],
    [/நாலடியார்|நான்மணிக்கடிகை|இன்னா நாற்பது|இனியவை நாற்பது|கார் நாற்பது|களவழி நாற்பது|ஐந்திணை ஐம்பது|ஐந்திணை எழுபது|திணைமொழி ஐம்பது|திணைமாலை நூற்றைம்பது|திரிகடுகம்|ஆசாரக் ?கோவை|பழமொழி நானூறு|சிறு ?பஞ்ச ?மூலம்|முது ?மொழிக் ?காஞ்சி|ஏலாதி|கைந்நிலை|இன்னிலை/, 200, 600, "One of the Eighteen Minor Works (Pathinenkilkanakku), generally placed in the post-Sangam period, c. 200–600 CE."],
    [/சிலப்பதிகாரம்/, 400, 600, "Silappathikaram. Commonly placed c. 5th–6th c. CE; earlier dates have also been proposed."],
    [/மணிமேகலை/, 400, 600, "Manimekalai. Commonly placed c. 5th–6th c. CE, close to Silappathikaram."],
    [/சீவக ?சிந்தாமணி/, 900, 1000, "Seevaka Chintamani by Thiruthakka Thevar, generally dated to the 10th c."],
    [/^சூளாமணி/, 850, 1000, "Soolamani by Tholamozhi Thevar, generally dated c. 9th–10th c."],
    [/வளையாபதி|குண்டலகேசி|நீலகேசி|பழைய இராமயணம்|யசோதர காவியம்|நாக குமார காவியம்|உதயணகுமார காவியம்/, null, null, "Minor or fragmentary epic whose date is not securely established."],
    [/கந்த புராணம்/, null, null, "Kanda Puranam. The date of Kachiyappa Sivachariyar is disputed."],
    [/நாலாயிர திவ்ய பிரபந்தம்/, 600, 900, "Hymns of the Alvars, generally dated c. 6th–9th c.; compiled by Nathamuni in the 10th c."],
    [/திருவாசகம்|திருக்கோவையார்/, null, null, "Manikkavasagar's date is disputed among scholars."],
    [/திருமந்திரம்|திருமுறை 10/, null, null, "Thirumanthiram. Thirumoolar's date is disputed among scholars."],
    [/திருமுறை 9/, 850, 1100, "Ninth Thirumurai (Thiruvisaippa), hymns generally dated c. 9th–11th c."],
    [/திருமுறை 11/, 550, 1100, "Eleventh Thirumurai, a mixed collection spanning poets from c. 6th to 11th c."],
    [/திருத்தொண்டர் புராணம்|பெரிய ?புராணம்/, 1130, 1160, "Periya Puranam by Sekkizhar, written under Kulottunga II (12th c.)."],
    [/திருவிளையாடற் ?புராணம்/, 1600, 1700, "Thiruvilaiyadal Puranam by Paranjothi Munivar, 17th c."],
    [/காஞ்சிப் ?புராணம் ?\/ ?காண்டம் 1/, 1700, 1785, "Kanchi Puranam, first kandam, by Sivagnana Swamigal (d. 1785)."],
    [/காஞ்சிப் ?புராணம் ?\/ ?காண்டம் 2/, 1700, 1790, "Kanchi Puranam, second kandam, by Kachiyappa Munivar (d. 1790)."],
    [/^இராமாயணம்/, 1100, 1200, "Kamba Ramayanam. Most scholars place Kambar in the 12th c.", "கம்பர்"],
    [/கலிங்கத்துப் ?பரணி/, 1070, 1125, "Kalingathu Parani by Jayamkondar, court poet of Kulottunga I."],
    [/நந்திக் ?கலம்பகம்/, 846, 869, "Nandikkalambakam, on the Pallava king Nandivarman III (r. c. 846–869)."],
    [/நளவெண்பா/, 1100, 1300, "Nalavenba by Pugazhendi, late Chola period (c. 12th–13th c.)."],
    [/நன்னூல்/, 1200, 1300, "Nannool by Pavanandi Munivar, 13th c."],
    [/யாப்பெருங்கலக் ?காரிகை/, 950, 1100, "Yapperunkalakkarigai by Amitasagarar, c. 10th–11th c."],
    [/தண்டி ?அலங்காரம்/, 1100, 1200, "Thandi Alankaram, 12th c."],
    [/சூடாமணி நிகண்டு/, 1500, 1600, "Choodamani Nigandu by Mandala Purudar, 16th c."],
    [/திருக்களிற்றுப்படியார்/, 1100, 1200, "Thirukkalitruppadiyar, 12th c. Saiva Siddhanta text."],
    [/தொல்காப்பியம்|இறையனார் அகப்பொருள்|கல்லாடம்|விவேக சிந்தாமணி|முத்தொள்ளாயிரம்|பாரதம் \(பொழிப்புரையுடன்\)/, null, null, "Date disputed or not securely established."],
    [/ஆத்திச?சூடி|கொன்றை வேந்தன்|நல்வழி|மூதுரை|ஞானக்குறள்|குறள்மூலம்|ஔவையார் பாடல்கள்|ஒளவையார் தனிப்பாடல்கள்/, null, null, "Several poets bore the name Avvaiyar; dating of these works is disputed."],
    [/உண்மை நெறி விளக்கம்/, null, null, "Attribution of this Siddhanta text is disputed, so it is not dated through its credited author."],
    [/குலோத்துங்கசோழன் கோவை/, null, null, "The catalogue credit may be an editor's; the composition date is not securely established."],
    [/விவிலியம்/, null, null, "Tamil Bible translation; the catalogue does not say which edition."],
    [/பொன்னியின் செல்வன்/, 1950, 1954, "Ponniyin Selvan by Kalki, serialised 1950–1954."],
    [/சிவகாமியின் சபதம்/, 1944, 1946, "Sivagamiyin Sabatham by Kalki, serialised 1944–1946."],
    [/பார்த்திபன் கனவு/, 1941, 1943, "Parthiban Kanavu by Kalki, serialised 1941–1943."],
    [/பிரதாப முதலியார் சரித்திரம்/, 1879, 1879, "Prathapa Mudaliar Charithram by Vedanayagam Pillai, published 1879."],
    [/மனோன்மணீயம்/, 1891, 1891, "Manonmaniyam by P. Sundaram Pillai, published 1891."],
    [/பாரதியார் பாடல்கள்/, 1882, 1921, "Poems of Subramania Bharati (1882–1921)."]
  ];

  // Works about a text (studies, abridgements, histories) are not that text.
  const ABOUT = /ஆராய்ச்சி|ஆய்வு|சுருக்கம்|வரலாறு|சரித்திரச் சுருக்கம்|விளக்கம்$/;
  const TRANSLATION = /மொழிபெயர்ப்பு|மொழியாக்கம்|தமிழாக்கம்|translation/i;
  const EDITION = /உரை|மூலமும்|பதிப்பு/;

  // Credited people whose dates are well documented. role "a" dates any of their entries;
  // role "s" (scholars, editors, translators) dates only their own prose and modern-genre entries.
  const P = (match, from, to, note, role = "a") => ({ match, from, to, note, role });
  const PEOPLE = [
    P(["திருஞான சம்பந்தர்"], 600, 700, "Thirugnana Sambandar, 7th c."),
    P(["திருநாவுக்கரசர்"], 600, 700, "Thirunavukkarasar (Appar), 7th c."),
    P(["சுந்தரமூர்த்தி சுவாமிகள்"], 700, 800, "Sundaramurthy Nayanar, 8th c."),
    P(["பெரியாழ்வார்", "ஆண்டாள்", "குலசேகரப் பெருமாள்", "திருமழிசைபிரான்", "திருமழிசை ஆழ்வார்", "தொண்டரடிப்பொடி ஆழ்வார்", "திருப்பாணாழ்வார்", "திருமங்கை ஆழ்வார்", "பொய்கையாழ்வார்", "பூதத்தாழ்வார்", "பேயாழ்வார்", "நம்மாழ்வார்"], 600, 900, "One of the Alvars, generally dated c. 6th–9th c."),
    P(["திருவரங்கத்து அமுதனார்"], 1017, 1137, "Thiruvarangathu Amudhanar, a contemporary of Ramanuja (trad. 1017–1137)."),
    P(["வேதாந்த தேசிகர்"], 1268, 1369, "Vedanta Desikar (1268–1369)."),
    P(["உய்யவந்ததேவ நாயனார்"], 1100, 1200, "Uyyavandadeva Nayanar, 12th c."),
    P(["மெய்கண்ட தேவர்", "அருணந்தி சிவாச்சாரியார்", "மணவாசகங் கடனார்"], 1200, 1300, "Saiva Siddhanta teacher of the 13th c."),
    P(["உமாபதி சிவம்", "உமாபதி சிவாச்சாரியார்"], 1300, 1350, "Umapathi Sivachariyar, early 14th c."),
    P(["சேக்கிழார்"], 1130, 1160, "Sekkizhar, minister of Kulottunga II (12th c.)."),
    P(["ஒட்டக்கூத்தர்"], 1100, 1200, "Ottakoothar, Chola court poet of the 12th c."),
    P(["புகழேந்திப் புலவர்"], 1100, 1300, "Pugazhendi, late Chola period (c. 12th–13th c.)."),
    P(["அருணகிரிநாதர்"], 1400, 1500, "Arunagirinathar, 15th c."),
    P(["காளமேகம்", "காளமேகப் புலவர்"], 1400, 1500, "Kalamegam, 15th c."),
    P(["அதிவீரராம பாண்டியன்"], 1564, 1604, "Athiveerarama Pandiyan, ruled c. 1564–1604."),
    P(["குருஞான சம்பந்தர்"], 1500, 1600, "Gurugnana Sambandar, founder of the Dharmapuram Adheenam, 16th c."),
    P(["மண்டல புருடர்"], 1500, 1600, "Mandala Purudar, 16th c."),
    P(["பரஞ்சோதி முனிவர்"], 1600, 1700, "Paranjothi Munivar, 17th c."),
    P(["குமரகுருபரர்"], 1625, 1688, "Kumaragurubarar (1625–1688)."),
    P(["துறைமங்கலம் சிவப்பிரகாச சுவாமிகள்", "துறைமங்கலம் சிவப்பிரகாச முனிவர்"], 1600, 1700, "Thuraimangalam Sivaprakasar, 17th c."),
    P(["உமறுப் புலவர்"], 1642, 1703, "Umaru Pulavar (1642–1703)."),
    P(["வீரமாமுனிவர்"], 1680, 1747, "Veeramamunivar (Constanzo Beschi, 1680–1747)."),
    P(["தாயுமான சுவாமிகள்", "தாயுமானவர்"], 1705, 1742, "Thayumanavar (1705–1742)."),
    P(["அபிராமி பட்டர்"], 1700, 1800, "Abhirami Bhattar, 18th c."),
    P(["திருக்கூட ராசப்பக் கவிராயர்"], 1700, 1800, "Thirikooda Rasappa Kavirayar, 18th c."),
    P(["அருணாசலக் கவிராயர்", "அருணாசலக்கவிராயர்"], 1711, 1779, "Arunachala Kavirayar (1711–1779)."),
    P(["சிவஞான சுவாமிகள்", "சிவஞான முனிவர்"], 1700, 1785, "Sivagnana Swamigal (d. 1785)."),
    P(["கச்சியப்ப முனிவர்", "கவிராட்சச கச்சியப்ப முனிவர்"], 1700, 1790, "Kachiyappa Munivar (d. 1790)."),
    P(["பெர்சிவால்"], 1803, 1882, "Peter Percival (1803–1882).", "s"),
    P(["கோபாலகிருஷ்ண பாரதியார்"], 1811, 1896, "Gopalakrishna Bharathi (1811–1896)."),
    P(["தி. மீனாட்சிசுந்தரம் பிள்ளை"], 1815, 1876, "Mahavidwan Meenakshisundaram Pillai (1815–1876)."),
    P(["ஜி.யூ. போப்"], 1820, 1908, "G. U. Pope (1820–1908).", "s"),
    P(["ஆறுமுக நாவலர்"], 1822, 1879, "Arumuga Navalar (1822–1879)."),
    P(["இராமலிங்க அடிகள்"], 1823, 1874, "Ramalinga Adigal, Vallalar (1823–1874)."),
    P([/வேதநாயகம் பிள்ளை/], 1826, 1889, "Vedanayagam Pillai (1826–1889)."),
    P(["தண்டபாணி சுவாமிகள்"], 1839, 1898, "Dhandapani Swamigal (1839–1898)."),
    P(["பாம்பன் குமரகுருதாச சுவாமிகள்"], 1850, 1929, "Pamban Swamigal (1850–1929)."),
    P([/சாமிநாத அய்யர்|சாமிநாதையர்|சாமி நாத அய்யர்/], 1855, 1942, "U. V. Swaminatha Iyer (1855–1942).", "s"),
    P([/பரிதிமாற் கலைஞர்/], 1870, 1903, "Parithimar Kalaignar (1870–1903)."),
    P(["வ.உ. சிதம்பரம் பிள்ளை"], 1872, 1936, "V. O. Chidambaram Pillai (1872–1936)."),
    P(["பம்மல் சம்பந்த முதலியார்"], 1873, 1964, "Pammal Sambandha Mudaliar (1873–1964)."),
    P(["மறைமலை அடிகள்"], 1876, 1950, "Maraimalai Adigal (1876–1950)."),
    P(["மு. இராகவயங்கார்", "மு. இராகவ ஐயங்கார்"], 1878, 1960, "M. Raghava Iyengar (1878–1960).", "s"),
    P(["சோமசுந்தர பாரதியார்"], 1879, 1959, "Somasundara Bharathiyar (1879–1959)."),
    P(["வடுவூர் கே. துரைசாமி ஐயங்கார்"], 1880, 1942, "Vaduvur Duraisamy Iyengar (1880–1942)."),
    P(["சி. சுப்ரமணிய பாரதியார்"], 1882, 1921, "Subramania Bharati (1882–1921)."),
    P(["வி. கலியாணசுந்தரனார்", "திரு. வி. கலியாண சுந்தரனர்", "திரு வி. கலியாணசுந்தர முதலியார்"], 1883, 1953, "Thiru. Vi. Kalyanasundaram (1883–1953)."),
    P(["வ. சு. செங்கல்வராய பிள்ளை"], 1883, 1971, "Va. Su. Chengalvaraya Pillai (1883–1971).", "s"),
    P([/வேங்கடசாமி நாட்டார்/], 1884, 1944, "Navalar N. M. Venkatasamy Nattar (1884–1944).", "s"),
    P([/நாமக்கல்/], 1888, 1972, "Namakkal Kavignar V. Ramalingam Pillai (1888–1972)."),
    P([/பாரதிதாசன்/], 1891, 1964, "Bharathidasan (1891–1964)."),
    P([/வையாபுரி/], 1891, 1956, "S. Vaiyapuri Pillai (1891–1956).", "s"),
    P([/சதாசிவ பண்டாரத்தார்/], 1892, 1960, "T. V. Sadasiva Pandarathar (1892–1960).", "s"),
    P(["ரா.பி. சேதுப்பிள்ளை", "ரா.பி. சேதுபிள்ளை"], 1896, 1961, "Ra. Pi. Sethu Pillai (1896–1961)."),
    P([/^கல்கி/], 1899, 1954, "Kalki R. Krishnamurthy (1899–1954)."),
    P(["கி. ஆ. பெ. விசுவநாதம்"], 1899, 1994, "Ki. A. Pe. Viswanatham (1899–1994)."),
    P([/சீனி\.? ?வேங்கடசாமி/], 1900, 1980, "Mayilai Seeni Venkatasamy (1900–1980).", "s"),
    P([/கோதைநாயகி/], 1901, 1960, "Vai. Mu. Kothainayaki Ammal (1901–1960)."),
    P([/துரைசாமி ?ப்?பிள்ளை|ஒளவை துரைசாமி|ஔவை துரைசாமி/], 1903, 1981, "Avvai Duraisamy Pillai (1903–1981).", "s"),
    P([/கி\. ?வா\. ?ஜக/], 1906, 1988, "Ki. Va. Jagannathan (1906–1988).", "s"),
    P(["புதுமைப்பித்தன்"], 1906, 1948, "Pudhumaipithan (1906–1948)."),
    P(["ம.பொ. சிவஞானம்"], 1906, 1995, "Ma. Po. Sivagnanam (1906–1995)."),
    P(["மா. இராசமாணிக்கனார்"], 1907, 1967, "Ma. Rasamanickanar (1907–1967).", "s"),
    P(["ப. ஜீவானந்தம்"], 1907, 1963, "P. Jeevanandham (1907–1963)."),
    P([/தூரன்/], 1908, 1987, "Periyasamy Thooran (1908–1987)."),
    P([/அண்ணாதுரை/], 1909, 1969, "C. N. Annadurai (1909–1969)."),
    P([/சோமசுந்தரனார்/], 1909, 1972, "Po. Ve. Somasundaranar (1909–1972).", "s"),
    P([/மு\. ?வரதராசன/], 1912, 1974, "Mu. Varadarasanar (1912–1974)."),
    P([/அவ்வை (டி கே|தி\.க)\. சண்முகம்/], 1912, 1973, "Avvai T. K. Shanmugam (1912–1973)."),
    P(["கவிஞர் வாணிதாசன்"], 1915, 1974, "Vanidasan (1915–1974)."),
    P([/லா\. ச\. (இ)?ராமாமிருதம்/], 1916, 2007, "La. Sa. Ramamirtham (1916–2007)."),
    P([/^சாவி/], 1916, 2001, "Saavi (1916–2001)."),
    P(["அ. ச. ஞானசம்பந்தன்"], 1916, 2002, "A. S. Gnanasambandan (1916–2002).", "s"),
    P([/வானமாமலை/], 1917, 1980, "Na. Vanamamalai (1917–1980).", "s"),
    P([/நாரா\. நாச்சியப்பன்/], 1920, 2001, "Na. Nachiappan (1920–2001)."),
    P(["வல்லிக்கண்ணன்"], 1920, 2006, "Vallikkannan (1920–2006)."),
    P(["அகிலன்"], 1922, 1988, "Akilan (1922–1988)."),
    P([/அழ\. ?வள்ளியப்பா/], 1922, 1989, "Azha. Valliappa (1922–1989)."),
    P([/கருணாநிதி/], 1924, 2018, "M. Karunanidhi (1924–2018)."),
    P([/குன்றக்குடி அடிகள/], 1925, 1995, "Kundrakudi Adigalar (1925–1995)."),
    P(["ராஜம் கிருஷ்ணன்"], 1925, 2014, "Rajam Krishnan (1925–2014)."),
    P(["கண்ணதாசன்"], 1927, 1981, "Kannadasan (1927–1981)."),
    P([/தமிழண்ணல்/], 1928, 2015, "Thamizhannal (1928–2015).", "s"),
    P(["பட்டுக்கோட்டை கல்யாணசுந்தரம்"], 1930, 1959, "Pattukkottai Kalyanasundaram (1930–1959)."),
    P(["இந்திரா பார்த்தசாரதி"], 1930, 2026, "Indira Parthasarathy (b. 1930)."),
    P(["அசோகமித்திரன்"], 1931, 2017, "Asokamitran (1931–2017)."),
    P(["தீபம் நா. பார்த்தசாரதி"], 1932, 1987, "Na. Parthasarathy (1932–1987)."),
    P(["கே. கைலாசபதி"], 1933, 1982, "K. Kailasapathy (1933–1982).", "s"),
    P(["ஜெயகாந்தன்"], 1934, 2015, "Jayakanthan (1934–2015)."),
    P(["மு. தளையசிங்கம்"], 1935, 1973, "Mu. Thalayasingam (1935–1973)."),
    P(["அ. முத்துலிங்கம்"], 1937, 2026, "A. Muttulingam (b. 1937)."),
    P(["சு. சமுத்திரம்"], 1941, 2003, "Su. Samuthiram (1941–2003)."),
    P(["வைரமுத்து"], 1953, 2026, "Vairamuthu (b. 1953).")
  ];
  // Credited names whose dating is disputed: an entry crediting them is never dated through someone else.
  const HALT = new Set(["மாணிக்க வாசகர்", "திருமூலர்", "திருமூல நாயனார்", "ஒளவையார்", "ஔவையார்", "பட்டினத்துப் பிள்ளையார்", "ஸ்ரீ பட்டணத்துப்பிள்ளையார்", "கம்பர்", "கச்சியப்ப சிவாச்சாரியார்"]);
  const MODERN = new Set(["novel", "story", "drama", "poetry", "essays", "history", "other"]);

  const personRule = (name) => PEOPLE.find((r) => r.match.some((m) => (typeof m === "string" ? m === name : m.test(name))));
  const eraOf = (from, to) => {
    const mid = (from + to) / 2;
    return ERAS.find((e) => e.from !== null && mid >= e.from && mid < e.to) || ERAS[ERAS.length - 2];
  };
  const unknown = (note) => ({ era: "unknown", note });
  const dated = (from, to, note) => ({ from, to, note, era: eraOf(from, to).id });

  function dateWork(title, genre, family, names) {
    const about = ABOUT.test(title);
    if (!about) {
      for (const [re, from, to, note, needs] of TEXTS) {
        if (!re.test(title) || (needs && !names.includes(needs))) continue;
        if (from === null) return unknown(note);
        const tr = TRANSLATION.test(title + " " + genre);
        return dated(from, to, tr ? note + " (Translation; dated by the original text.)" : note);
      }
    }
    if (TRANSLATION.test(title + " " + genre)) return unknown("Translation of a text that isn't securely dated here; the translator's lifetime is not used as the work's date.");
    if (!about && EDITION.test(title)) return unknown("Edition or commentary of a text that isn't securely dated here.");
    if (names.some((n) => HALT.has(n))) return unknown("Credited to a poet whose date is disputed.");
    let best = null;
    for (const n of names) {
      const r = personRule(n);
      if (!r || (r.role === "s" && !MODERN.has(family) && !about)) continue;
      if (!best || r.from < best.from) best = r;
    }
    if (best) return dated(best.from, best.to, "Dated by the credited author's lifetime: " + best.note);
    return unknown(names.length ? "No well-documented date for the credited author." : "No author is credited and no established date for this text.");
  }

  const api = { ERAS, dateWork };
  if (typeof window !== "undefined") window.DATING = api;
  if (typeof module !== "undefined") module.exports = api;
})();
