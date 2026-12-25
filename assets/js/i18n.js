/* Telugu / Hindi by exact English string. Unlisted text stays in English. */
(function () {
  'use strict';
  const KEY = 'farmconnect.lang';
  let lang = 'en'; try { lang = localStorage.getItem(KEY) || 'en'; } catch (e) { /* blocked */ }
  const T = `Home|హోమ్|होम
Search|వెతకండి|खोजें
How it works|ఇది ఎలా పనిచేస్తుంది|यह कैसे काम करता है
Log in|లాగిన్|लॉग इन
Log out|లాగ్ అవుట్|लॉग आउट
Register|నమోదు|रजिस्टर
Dashboard|డాష్‌బోర్డ్|डैशबोर्ड
Messages|సందేశాలు|संदेश
Profile|ప్రొఫైల్|प्रोफ़ाइल
Bookings|బుకింగ్‌లు|बुकिंग
My bookings|నా బుకింగ్‌లు|मेरी बुकिंग
Notifications|నోటిఫికేషన్‌లు|सूचनाएँ
Favourites|ఇష్టమైనవి|पसंदीदा
Help|సహాయం|सहायता
Contact|సంప్రదించండి|संपर्क
About|మా గురించి|हमारे बारे में
Machinery|యంత్రాలు|मशीनरी
Category|వర్గం|श्रेणी
Location|ప్రాంతం|स्थान
Date|తేదీ|तारीख
Sort by|క్రమం|क्रमबद्ध करें
Relevance|సంబంధితం|प्रासंगिकता
Nearest (needs location)|దగ్గరివి (లొకేషన్ అవసరం)|निकटतम (लोकेशन ज़रूरी)
Use my location|నా లొకేషన్ వాడండి|मेरी लोकेशन लें
Filters|ఫిల్టర్‌లు|फ़िल्टर
Compare|పోల్చండి|तुलना करें
View & book|చూసి బుక్ చేయండి|देखें और बुक करें
Book now|ఇప్పుడే బుక్ చేయండి|अभी बुक करें
Request booking|బుకింగ్ కోరండి|बुकिंग का अनुरोध करें
Save|సేవ్|सेव करें
Available|అందుబాటులో ఉంది|उपलब्ध
Operator available|ఆపరేటర్ ఉన్నారు|ऑपरेटर उपलब्ध
Tractor|ట్రాక్టర్|ट्रैक्टर
Harvester|హార్వెస్టర్|हार्वेस्टर
Sprayer|స్ప్రేయర్|स्प्रेयर
Plough|నాగలి|हल
Trailer|ట్రైలర్|ट्रेलर
Continue|కొనసాగించండి|आगे बढ़ें
Back|వెనుకకు|वापस
Cancel|రద్దు చేయండి|रद्द करें
Close|మూసివేయండి|बंद करें
Accept|అంగీకరించండి|स्वीकार करें
Reject|తిరస్కరించండి|अस्वीकार करें
Mark completed|పూర్తయినట్లు గుర్తించండి|पूरा हुआ चिह्नित करें
Print receipt|రసీదు ప్రింట్ చేయండి|रसीद प्रिंट करें
Confirmed|నిర్ధారించబడింది|पुष्टि हो गई
Completed|పూర్తయింది|पूरा हुआ
Cancelled|రద్దయింది|रद्द
Rejected|తిరస్కరించబడింది|अस्वीकृत
Awaiting owner|యజమాని కోసం వేచి ఉంది|मालिक की प्रतीक्षा
Email|ఇమెయిల్|ईमेल
Password|పాస్‌వర్డ్|पासवर्ड
Enter a valid email address.|సరైన ఇమెయిల్ ఇవ్వండి.|सही ईमेल पता लिखें।
Request accepted (demo).|అభ్యర్థన అంగీకరించబడింది (డెమో).|अनुरोध स्वीकार हुआ (डेमो)।
This booking can no longer be cancelled.|ఈ బుకింగ్‌ను ఇక రద్దు చేయలేరు.|यह बुकिंग अब रद्द नहीं हो सकती।
That date is in the past.|ఆ తేదీ గడిచిపోయింది.|वह तारीख बीत चुकी है।
Location is not available on this device.|ఈ పరికరంలో లొకేషన్ అందుబాటులో లేదు.|इस डिवाइस पर लोकेशन उपलब्ध नहीं है।
Could not get your location. Search by village or district instead.|మీ లొకేషన్ దొరకలేదు. గ్రామం లేదా జిల్లా పేరుతో వెతకండి.|आपकी लोकेशन नहीं मिली। गाँव या ज़िले से खोजें।
Spending by month (completed)|నెలవారీ ఖర్చు (పూర్తయినవి)|महीनेवार खर्च (पूरे हुए)
Bookings by status|స్థితి వారీగా బుకింగ్‌లు|स्थिति के अनुसार बुकिंग
Pending requests|పెండింగ్ అభ్యర్థనలు|लंबित अनुरोध
Earnings by month (completed)|నెలవారీ ఆదాయం (పూర్తయినవి)|महीनेवार कमाई (पूरे हुए)
Earnings by machine|యంత్రం వారీగా ఆదాయం|मशीन के अनुसार कमाई
Assigned jobs|కేటాయించిన పనులు|सौंपे गए काम
Completed jobs|పూర్తయిన పనులు|पूरे हुए काम
Jobs by status|స్థితి వారీగా పనులు|स्थिति के अनुसार काम
Hours worked by month (from time slots)|నెలవారీ పని గంటలు (టైమ్ స్లాట్ల నుండి)|महीनेवार काम के घंटे (समय स्लॉट से)
Total bookings|మొత్తం బుకింగ్‌లు|कुल बुकिंग
Users by role|పాత్ర వారీగా వినియోగదారులు|भूमिका के अनुसार उपयोगकर्ता
Machines by category|వర్గం వారీగా యంత్రాలు|श्रेणी के अनुसार मशीनें
No data yet.|ఇంకా డేటా లేదు.|अभी कोई डेटा नहीं।
Previous month|మునుపటి నెల|पिछला महीना
Next month|తదుపరి నెల|अगला महीना
Service date|సేవా తేదీ|सेवा की तारीख
Close dialog|డైలాగ్ మూసివేయండి|डायलॉग बंद करें
Keep it|ఉంచండి|रहने दें
Grid view|గ్రిడ్ వీక్షణ|ग्रिड दृश्य
List view|జాబితా వీక్షణ|सूची दृश्य
Tap a chart value for details.|వివరాల కోసం చార్ట్ విలువను నొక్కండి.|विवरण के लिए चार्ट का मान दबाएँ।
Show as table|పట్టికగా చూపించు|तालिका में देखें
Terms|నిబంధనలు|शर्तें
Support|మద్దతు|सहायता
Privacy|గోప్యత|गोपनीयता
Policies|విధానాలు|नीतियाँ
Marketplace|మార్కెట్|बाज़ार
Help centre|సహాయ కేంద్రం|सहायता केंद्र
Find machinery|యంత్రాలు వెతకండి|मशीन खोजें
Skip to content|విషయానికి వెళ్ళండి|सामग्री पर जाएँ
List your machine|మీ యంత్రాన్ని చేర్చండి|अपनी मशीन जोड़ें
Cancellation policy|రద్దు విధానం|रद्दीकरण नीति
Profile & settings|ప్రొఫైల్ & సెట్టింగ్‌లు|प्रोफ़ाइल और सेटिंग
Baler|బేలర్|बेलर
Reviews|సమీక్షలు|समीक्षाएँ
Details|వివరాలు|विवरण
Thresher|నూర్పిడి యంత్రం|थ्रेशर
Operator|ఆపరేటర్|ऑपरेटर
Overview|అవలోకనం|सारांश
Rotavator|రోటవేటర్|रोटावेटर
Transport|రవాణా|परिवहन
Agri drone|వ్యవసాయ డ్రోన్|कृषि ड्रोन
Seed drill|విత్తన డ్రిల్|सीड ड्रिल
Cultivator|కల్టివేటర్|कल्टीवेटर
Power tiller|పవర్ టిల్లర్|पावर टिलर
Service date|సేవ తేదీ|सेवा की तारीख
Availability|లభ్యత|उपलब्धता
All categories|అన్ని వర్గాలు|सभी श्रेणियाँ
No ratings yet|ఇంకా రేటింగ్‌లు లేవు|अभी कोई रेटिंग नहीं
I am a|నేను|मैं हूँ
Farmer|రైతు|किसान
Owner|యజమాని|मालिक
Saved|సేవ్ చేసినవి|सेव की हुई
Rating|రేటింగ్|रेटिंग
Brand|బ్రాండ్|ब्रांड
Day|రోజు|दिन
Hour|గంట|घंटा
Acre|ఎకరం|एकड़
List|జాబితా|सूची
Apply|వర్తింపజేయండి|लागू करें
Review|సమీక్ష|समीक्षा
See all|అన్నీ చూడండి|सभी देखें
See more|మరిన్ని చూడండి|और देखें
Machine|యంత్రం|मशीन
Request|అభ్యర్థన|अनुरोध
Options|ఎంపికలు|विकल्प
Sowing|విత్తడం|बुवाई
Spraying|పిచికారీ|छिड़काव
Threshing|నూర్పిడి|थ्रेशिंग
Harvesting|కోత|कटाई
Land preparation|భూమి తయారీ|खेत की तैयारी
Any unit|ఏ యూనిట్ అయినా|कोई भी इकाई
Any service|ఏ సేవ అయినా|कोई भी सेवा
Upcoming|రాబోయేవి|आगामी
Listings|లిస్టింగ్‌లు|लिस्टिंग
Simulated|అనుకరణ|सिम्युलेटेड
Priced per|ధర యూనిట్|कीमत प्रति
Create one|కొత్తది సృష్టించండి|नया बनाएँ
For farmers|రైతుల కోసం|किसानों के लिए
Date & time|తేదీ & సమయం|तारीख और समय
My listings|నా లిస్టింగ్‌లు|मेरी लिस्टिंग
Service type|సేవ రకం|सेवा का प्रकार
Available on|ఈ తేదీన అందుబాటు|इस तारीख को उपलब्ध
Machine name|యంత్రం పేరు|मशीन का नाम
Last service|చివరి సర్వీస్|पिछली सर्विस
All bookings|అన్ని బుకింగ్‌లు|सभी बुकिंग
All requests|అన్ని అభ్యర్థనలు|सभी अनुरोध
Clear filters|ఫిల్టర్‌లు తొలగించండి|फ़िल्टर हटाएँ
Farm & amount|పొలం & పరిమాణం|खेत और मात्रा
Cost estimate|ఖర్చు అంచనా|लागत अनुमान
Next bookings|తదుపరి బుకింగ్‌లు|अगली बुकिंग
List a machine|యంత్రాన్ని చేర్చండి|मशीन जोड़ें
Quick estimate|త్వరిత అంచనా|त्वरित अनुमान
Book this date|ఈ తేదీని బుక్ చేయండి|यह तारीख बुक करें
Specifications|స్పెసిఫికేషన్లు|विशेष विवरण
Preferred time|కావలసిన సమయం|पसंदीदा समय
Show|చూపించు|दिखाएँ
All statuses|అన్ని స్థితులు|सभी स्थितियाँ
When do you need it?|మీకు ఎప్పుడు కావాలి?|आपको कब चाहिए?
Request a booking|బుకింగ్ అభ్యర్థించండి|बुकिंग का अनुरोध करें
About this machine|ఈ యంత్రం గురించి|इस मशीन के बारे में
Rent the right farm machine, from an owner nearby.|దగ్గరలోని యజమాని నుండి సరైన వ్యవసాయ యంత్రాన్ని అద్దెకు తీసుకోండి.|पास के मालिक से सही कृषि मशीन किराए पर लें।
A job can be marked complete on or after its service date (|సేవా తేదీ రోజు లేదా తర్వాతే పని పూర్తయినట్లు గుర్తించవచ్చు (|काम को सेवा तारीख या उसके बाद ही पूरा चिह्नित करें (
Added to compare.|పోలికలో చేర్చబడింది.|तुलना में जोड़ा गया।
Availability updated.|లభ్యత నవీకరించబడింది.|उपलब्धता अपडेट हुई।
Booking cancelled.|బుకింగ్ రద్దయింది.|बुकिंग रद्द हुई।
Browser storage is blocked, so this booking will vanish on refresh.|బ్రౌజర్ స్టోరేజ్ నిరోధించబడింది; రిఫ్రెష్ చేస్తే ఈ బుకింగ్ పోతుంది.|ब्राउज़र स्टोरेज बंद है; रीफ़्रेश पर यह बुकिंग हट जाएगी।
Cannot accept: |అంగీకరించలేరు: |स्वीकार नहीं कर सकते: 
Cannot remove: |తొలగించలేరు: |हटा नहीं सकते: 
Date blocked.|తేదీ బ్లాక్ చేయబడింది.|तारीख ब्लॉक हुई।
Date unblocked.|తేదీ అన్‌బ్లాక్ చేయబడింది.|तारीख अनब्लॉक हुई।
Demo data reset.|డెమో డేటా రీసెట్ అయింది.|डेमो डेटा रीसेट हुआ।
Download is not available in this browser.|ఈ బ్రౌజర్‌లో డౌన్‌లోడ్ లేదు.|इस ब्राउज़र में डाउनलोड उपलब्ध नहीं।
Job marked completed.|పని పూర్తయినట్లు గుర్తించబడింది.|काम पूरा चिह्नित हुआ।
Listing removed.|లిస్టింగ్ తొలగించబడింది.|लिस्टिंग हटाई गई।
Log in to message (demo).|సందేశానికి లాగిన్ అవ్వండి (డెమో).|संदेश के लिए लॉग इन करें (डेमो)।
Logged in as |లాగిన్ అయినవారు: |लॉग इन: 
Logged out of the demo.|డెమో నుండి లాగ్ అవుట్ అయ్యారు.|डेमो से लॉग आउट हो गए।
Password set for this account.|ఈ ఖాతాకు పాస్‌వర్డ్ సెట్ అయింది.|इस खाते का पासवर्ड सेट हुआ।
Please fix the highlighted field and try again.|గుర్తించిన ఫీల్డ్‌ను సరిచేసి మళ్లీ ప్రయత్నించండి.|चिह्नित फ़ील्ड ठीक करके फिर कोशिश करें।
Please log in to continue (demo login).|కొనసాగడానికి లాగిన్ అవ్వండి (డెమో లాగిన్).|जारी रखने के लिए लॉग इन करें (डेमो लॉगिन)।
Profile saved.|ప్రొఫైల్ సేవ్ అయింది.|प्रोफ़ाइल सेव हुई।
Request rejected.|అభ్యర్థన తిరస్కరించబడింది.|अनुरोध अस्वीकार हुआ।
Review saved.|సమీక్ష సేవ్ అయింది.|समीक्षा सेव हुई।
Saved for this session only. Browser storage is full or blocked.|ఈ సెషన్‌కు మాత్రమే సేవ్ అయింది. బ్రౌజర్ స్టోరేజ్ నిండింది లేదా నిరోధించబడింది.|केवल इस सत्र के लिए सेव हुआ। ब्राउज़र स्टोरेज भरा या बंद है।
That area is for a different demo role. Switch role from the menu.|ఈ విభాగం మరో డెమో పాత్రకు. మెనూలో పాత్ర మార్చండి.|यह हिस्सा दूसरी डेमो भूमिका के लिए है। मेनू से भूमिका बदलें।
This booking cannot be reviewed.|ఈ బుకింగ్‌కు సమీక్ష ఇవ్వలేరు.|इस बुकिंग की समीक्षा नहीं हो सकती।
This is your own listing.|ఇది మీ స్వంత లిస్టింగ్.|यह आपकी अपनी लिस्टिंग है।
You can compare up to 3 machines.|3 యంత్రాల వరకు పోల్చవచ్చు.|अधिकतम 3 मशीनों की तुलना करें।
You can compare up to 3 machines. Remove one first.|3 యంత్రాల వరకే పోల్చవచ్చు. ముందు ఒకటి తీసేయండి.|अधिकतम 3 मशीनें। पहले एक हटाएँ।
Cancel this booking?|ఈ బుకింగ్ రద్దు చేయాలా?|यह बुकिंग रद्द करें?
Reject this request?|ఈ అభ్యర్థనను తిరస్కరించాలా?|यह अनुरोध अस्वीकार करें?
Remove this listing?|ఈ లిస్టింగ్ తొలగించాలా?|यह लिस्टिंग हटाएँ?
Reset all demo data?|డెమో డేటా మొత్తం రీసెట్ చేయాలా?|सारा डेमो डेटा रीसेट करें?
Choose a PNG, JPG or WebP image.|PNG, JPG లేదా WebP చిత్రం ఎంచుకోండి.|PNG, JPG या WebP चित्र चुनें।
Choose a rating from 1 to 5.|1 నుండి 5 వరకు రేటింగ్ ఎంచుకోండి.|1 से 5 तक रेटिंग चुनें।
Could not read that file.|ఆ ఫైల్ చదవలేకపోయాం.|वह फ़ाइल पढ़ी नहीं जा सकी।
Image is larger than 5 MB.|చిత్రం 5 MB కంటే పెద్దది.|चित्र 5 MB से बड़ा है।
That file is not a valid image.|అది సరైన చిత్ర ఫైల్ కాదు.|यह मान्य चित्र फ़ाइल नहीं है।
Type a message first.|ముందు సందేశం టైప్ చేయండి.|पहले संदेश लिखें।
Write at least 5 characters.|కనీసం 5 అక్షరాలు రాయండి.|कम से कम 5 अक्षर लिखें।
Pending|పెండింగ్‌లో|लंबित
Demo mode: all machines, people, prices and bookings are fictional and simulated.|డెమో: యంత్రాలు, వ్యక్తులు, ధరలు, బుకింగ్‌లు అన్నీ కల్పితం.|डेमो: सभी मशीनें, लोग, कीमतें और बुकिंग काल्पनिक हैं।
Browse all machinery|అన్ని యంత్రాలు చూడండి|सभी मशीनें देखें
I own machinery|నా దగ్గర యంత్రాలు ఉన్నాయి|मेरे पास मशीनें हैं
Popular machinery|ప్రముఖ యంత్రాలు|लोकप्रिय मशीनें
Top-rated this season|ఈ సీజన్‌లో ఉత్తమ రేటింగ్|इस सीज़न की शीर्ष रेटिंग
/ hour|/ గంట|/ घंटा
/ acre|/ ఎకరం|/ एकड़
/ day|/ రోజు|/ दिन
For machinery owners|యంత్ర యజమానుల కోసం|मशीन मालिकों के लिए
Why farmers and owners use it|రైతులు, యజమానులు ఎందుకు వాడతారు|किसान और मालिक इसे क्यों चुनते हैं
Clear pricing|స్పష్టమైన ధరలు|साफ़ कीमतें
Frequently asked questions|తరచూ అడిగే ప్రశ్నలు|अक्सर पूछे जाने वाले सवाल
Is this a real booking site?|ఇది నిజమైన బుకింగ్ సైటా?|क्या यह असली बुकिंग साइट है?
How is the price calculated?|ధర ఎలా లెక్కిస్తారు?|कीमत कैसे तय होती है?
Can I cancel a booking?|బుకింగ్ రద్దు చేయవచ్చా?|क्या बुकिंग रद्द कर सकते हैं?
Where is my data stored?|నా డేటా ఎక్కడ ఉంటుంది?|मेरा डेटा कहाँ रहता है?
Do I need a password?|పాస్‌వర్డ్ అవసరమా?|क्या पासवर्ड चाहिए?
More in the help centre|సహాయ కేంద్రంలో మరిన్ని|सहायता केंद्र में और देखें
Ready to try the demo?|డెమో ప్రయత్నిస్తారా?|डेमो आज़माएँ?
Demo login|డెమో లాగిన్|डेमो लॉगिन
Demo data tools|డెమో డేటా సాధనాలు|डेमो डेटा टूल
Demonstration build. Not a real marketplace.|ప్రదర్శన వెర్షన్ (డెమో). నిజమైన మార్కెట్ కాదు.|प्रदर्शन (डेमो) संस्करण। असली बाज़ार नहीं।
Village or district|గ్రామం లేదా జిల్లా|गाँव या ज़िला
Farmer login|రైతు లాగిన్|किसान लॉगिन
Demo login only. A salted password hash is kept in this browser. This is not real security.|డెమో లాగిన్ మాత్రమే. ఇది నిజమైన భద్రత కాదు.|केवल डेमो लॉगिन। यह असली सुरक्षा नहीं है।
Machinery owner|యంత్ర యజమాని|मशीन मालिक
Demo admin|డెమో అడ్మిన్|डेमो एडमिन
One-click demo farmer|ఒక క్లిక్ డెమో రైతు|एक क्लिक डेमो किसान
Create an account|ఖాతా సృష్టించండి|खाता बनाएँ
Create a demo profile|డెమో ప్రొఫైల్ సృష్టించండి|डेमो प्रोफ़ाइल बनाएँ
Create demo profile|డెమో ప్రొఫైల్ సృష్టించు|डेमो प्रोफ़ाइल बनाएँ
Create a demo farmer account|డెమో రైతు ఖాతా సృష్టించండి|डेमो किसान खाता बनाएँ
Full name|పూర్తి పేరు|पूरा नाम
Mobile number (optional)|మొబైల్ నంబర్ (ఐచ్ఛికం)|मोबाइल नंबर (वैकल्पिक)
10 digits. Stored in this browser only. No SMS is sent.|10 అంకెలు. ఈ బ్రౌజర్‌లోనే ఉంటుంది. SMS పంపబడదు.|10 अंक। केवल इसी ब्राउज़र में। SMS नहीं भेजा जाता।
Village / town|గ్రామం / పట్టణం|गाँव / कस्बा
District|జిల్లా|ज़िला
State|రాష్ట్రం|राज्य
Business name (optional)|వ్యాపారం పేరు (ఐచ్ఛికం)|व्यवसाय का नाम (वैकल्पिक)
Years of experience|అనుభవం (సంవత్సరాలు)|अनुभव (वर्ष)
Day rate (₹)|రోజు రేటు (₹)|दैनिक दर (₹)
At least 8 characters. Only a salted hash is saved in this browser. Do not reuse a real password.|కనీసం 8 అక్షరాలు. ఇది డెమో; మీ నిజమైన పాస్‌వర్డ్ వాడకండి.|कम से कम 8 अक्षर। यह डेमो है; असली पासवर्ड न दोहराएँ।
Confirm password|పాస్‌వర్డ్ నిర్ధారించండి|पासवर्ड की पुष्टि करें
I understand this is a demo and I accept the|ఇది డెమో అని అర్థమైంది, నేను అంగీకరిస్తున్నవి:|मैं समझता हूँ कि यह डेमो है और स्वीकार करता हूँ:
demo terms|డెమో నిబంధనలు|डेमो शर्तें
Already have one?|ఇప్పటికే ఖాతా ఉందా?|पहले से खाता है?
by location, machine and date.|— ప్రాంతం, యంత్రం, తేదీ ప్రకారం.|— जगह, मशीन और तारीख से।
price, ratings and availability.|— ధర, రేటింగ్‌లు, లభ్యత.|— कीमत, रेटिंग और उपलब्धता।
a booking with your acreage and farm location.|— మీ ఎకరాలు, పొలం స్థలంతో బుకింగ్.|— अपने एकड़ और खेत की जगह के साथ बुकिंग।
the owner's response in your dashboard.|— యజమాని స్పందన మీ డ్యాష్‌బోర్డ్‌లో.|— मालिक का जवाब आपके डैशबोर्ड में।
Track|గమనించండి|देखते रहें
your machine with price and photo.|— ధర, ఫోటోతో మీ యంత్రం.|— कीमत और फोटो के साथ अपनी मशीन।
the dates it is unavailable.|— అది అందుబాటులో లేని తేదీలు.|— जिन तारीखों पर वह उपलब्ध नहीं।
Set|నిర్ణయించండి|तय करें
booking requests.|— బుకింగ్ అభ్యర్థనలు.|— बुकिंग अनुरोध।
Accept or reject|అంగీకరించండి లేదా తిరస్కరించండి|स्वीकार या अस्वीकार करें
and see estimated earnings.|— అంచనా ఆదాయం చూడండి.|— अनुमानित कमाई देखें।
Mark jobs complete|పనులు పూర్తయినట్లు గుర్తించండి|काम पूरा चिह्नित करें
No. This is a demonstration build. Every owner, machine, review and price is fictional, and no real money, SMS or owner contact is involved.|కాదు. ఇది డెమో. యజమానులు, యంత్రాలు, సమీక్షలు, ధరలు అన్నీ కల్పితం; నిజమైన డబ్బు, SMS లేదా యజమాని సంప్రదింపు ఉండదు.|नहीं। यह डेमो है। हर मालिक, मशीन, समीक्षा और कीमत काल्पनिक है; असली पैसा, SMS या मालिक से संपर्क शामिल नहीं।
Price = machine rate × acres, hours or days, plus optional operator and transport charges, plus a small demo service fee. You see the full breakdown before you submit.|ధర = యంత్రం రేటు × ఎకరాలు, గంటలు లేదా రోజులు, ఐచ్ఛిక ఆపరేటర్, రవాణా ఛార్జీలు, చిన్న డెమో సేవా రుసుము. సమర్పించే ముందు పూర్తి వివరాలు కనిపిస్తాయి.|कीमत = मशीन दर × एकड़, घंटे या दिन, वैकल्पिक ऑपरेटर व परिवहन शुल्क और छोटा डेमो सेवा शुल्क। भेजने से पहले पूरा हिसाब दिखता है।
Yes. Open the booking in your farmer dashboard and choose Cancel. The status updates everywhere in the demo.|అవును. రైతు డ్యాష్‌బోర్డ్‌లో బుకింగ్ తెరిచి రద్దు ఎంచుకోండి. డెమో అంతటా స్థితి మారుతుంది.|हाँ। किसान डैशबोर्ड में बुकिंग खोलकर रद्द करें चुनें। पूरे डेमो में स्थिति बदल जाती है।
Only in this browser (localStorage). Nothing is sent to a server. You can wipe it any time from Demo data tools.|ఈ బ్రౌజర్‌లో మాత్రమే (localStorage). సర్వర్‌కు ఏదీ పంపబడదు. డెమో డేటా సాధనాల నుండి ఎప్పుడైనా తొలగించవచ్చు.|केवल इस ब्राउज़र में (localStorage)। सर्वर पर कुछ नहीं जाता। डेमो डेटा टूल से कभी भी मिटा सकते हैं।
No. Demo login lets you pick a sample profile or create a local one. Frontend-only login is not secure authentication.|అవసరం లేదు. నమూనా ప్రొఫైల్ ఎంచుకోవచ్చు లేదా స్థానికంగా సృష్టించవచ్చు. ఈ లాగిన్ సురక్షితమైన ధృవీకరణ కాదు.|नहीं। नमूना प्रोफ़ाइल चुनें या स्थानीय प्रोफ़ाइल बनाएँ। यह लॉगिन सुरक्षित प्रमाणीकरण नहीं है।
Recently viewed|ఇటీవల చూసినవి|हाल में देखी गई
pending or confirmed|పెండింగ్ లేదా ధృవీకరించబడినవి|लंबित या पुष्ट
Cancelled / rejected|రద్దు / తిరస్కరణ|रद्द / अस्वीकृत
Estimated spend|అంచనా ఖర్చు|अनुमानित खर्च
completed jobs, simulated|పూర్తయిన పనులు, అనుకరణ|पूरे हुए काम, सिमुलेटेड
estimated, simulated|అంచనా, అనుకరణ|अनुमानित, सिमुलेटेड
Demo data — simulated. No real payment, SMS or owner contact happens.|డెమో డేటా — అనుకరణ. నిజమైన చెల్లింపు, SMS, యజమాని సంప్రదింపు ఉండదు.|डेमो डेटा — सिमुलेटेड। कोई असली भुगतान, SMS या मालिक से संपर्क नहीं होता।
confirmed|ధృవీకరించబడింది|पुष्ट
pending|పెండింగ్|लंबित
completed|పూర్తయింది|पूर्ण
Rent the right machine, at the right time, from owners near your farm.|మీ పొలం దగ్గరి యజమానుల నుండి సరైన సమయానికి సరైన యంత్రం అద్దెకు తీసుకోండి.|अपने खेत के पास के मालिकों से सही समय पर सही मशीन किराए पर लें।
© FarmConnect demo. Prices, people and reviews are fictional. No payments are processed.|© FarmConnect డెమో. ధరలు, వ్యక్తులు, సమీక్షలు కల్పితం. చెల్లింపులు జరగవు.|© FarmConnect डेमो। कीमतें, लोग और समीक्षाएँ काल्पनिक हैं। कोई भुगतान नहीं होता।
Book again|మళ్లీ బుక్ చేయండి|फिर बुक करें
Saved machinery|సేవ్ చేసిన యంత్రాలు|सहेजी गई मशीनें
Nothing viewed yet|ఇంకా ఏమీ చూడలేదు|अभी कुछ नहीं देखा
Machines you open will show up here.|మీరు తెరిచిన యంత్రాలు ఇక్కడ కనిపిస్తాయి.|आपकी खोली मशीनें यहाँ दिखेंगी।
Browse machinery|యంత్రాలు చూడండి|मशीनें देखें
Search the demo marketplace. All listings are fictional.|డెమో మార్కెట్‌లో వెతకండి. అన్ని లిస్టింగ్‌లు కల్పితం.|डेमो बाज़ार में खोजें। सभी लिस्टिंग काल्पनिक हैं।
Price: low to high|ధర: తక్కువ నుండి ఎక్కువ|कीमत: कम से ज़्यादा
Price: high to low|ధర: ఎక్కువ నుండి తక్కువ|कीमत: ज़्यादा से कम
Max price (₹)|గరిష్ఠ ధర (₹)|अधिकतम कीमत (₹)
Compared with the listed rate for each unit.|ప్రతి యూనిట్ రేటుతో పోల్చబడుతుంది.|हर इकाई की दर से तुलना।
Available machines only|అందుబాటులో ఉన్నవి మాత్రమే|केवल उपलब्ध मशीनें
e.g. Mahindra, sprayer|ఉదా. Mahindra, స్ప్రేయర్|जैसे Mahindra, स्प्रेयर
Village, district or state|గ్రామం, జిల్లా లేదా రాష్ట్రం|गाँव, ज़िला या राज्य
No limit|పరిమితి లేదు|कोई सीमा नहीं
Back to marketplace|మార్కెట్‌కు తిరిగి|बाज़ार पर वापस
Images are illustrative and may not show the exact machine.|చిత్రాలు ఉదాహరణకే; అసలు యంత్రం కాకపోవచ్చు.|चित्र केवल उदाहरण हैं; असली मशीन अलग हो सकती है।
Year|సంవత్సరం|वर्ष
Condition|స్థితి|हालत
Excellent|అద్భుతం|उत्कृष्ट
Fuel / power|ఇంధనం / శక్తి|ईंधन / पावर
Diesel|డీజిల్|डीज़ल
Power|శక్తి|पावर
Engine|ఇంజిన్|इंजन
Drive|డ్రైవ్|ड्राइव
Lift capacity|లిఫ్ట్ సామర్థ్యం|लिफ़्ट क्षमता
Service types:|సేవా రకాలు:|सेवा के प्रकार:
Pick a green date to start a booking. Grey dates are unavailable.|బుకింగ్‌కు ఆకుపచ్చ తేదీ ఎంచుకోండి. బూడిద తేదీలు అందుబాటులో లేవు.|बुकिंग के लिए हरी तारीख चुनें। धूसर तारीखें उपलब्ध नहीं।
, available, book this date|, అందుబాటులో, ఈ తేదీ బుక్ చేయండి|, उपलब्ध, यह तारीख बुक करें
, unavailable|, అందుబాటులో లేదు|, अनुपलब्ध
per hour|గంటకు|प्रति घंटा
Available for requests|అభ్యర్థనలకు అందుబాటులో|अनुरोध के लिए उपलब्ध
Demo service fee: 2%|డెమో సేవా రుసుము: 2%|डेमो सेवा शुल्क: 2%
Quick estimate: how many hours?|త్వరిత అంచనా: ఎన్ని గంటలు?|त्वरित अनुमान: कितने घंटे?
Estimated:|అంచనా:|अनुमान:
(machine only, simulated)|(యంత్రం మాత్రమే, అనుకరణ)|(केवल मशीन, सिमुलेटेड)
Demo profile, not a real person|డెమో ప్రొఫైల్, నిజమైన వ్యక్తి కాదు|डेमो प्रोफ़ाइल, असली व्यक्ति नहीं
Message owner (demo)|యజమానికి సందేశం (డెమో)|मालिक को संदेश (डेमो)
Quantity (hours)|పరిమాణం (గంటలు)|मात्रा (घंटे)
Related machinery|సంబంధిత యంత్రాలు|मिलती-जुलती मशीनें
Simulated booking. No real payment, SMS or owner contact.|అనుకరణ బుకింగ్. నిజమైన చెల్లింపు, SMS, యజమాని సంప్రదింపు లేదు.|सिमुलेटेड बुकिंग। कोई असली भुगतान, SMS या मालिक से संपर्क नहीं।
Up to 180 days ahead. Unavailable dates are rejected.|180 రోజుల ముందు వరకు. అందుబాటులో లేని తేదీలు తిరస్కరించబడతాయి.|180 दिन आगे तक। अनुपलब्ध तारीखें अस्वीकार होंगी।
Demo service fee (2%)|డెమో సేవా రుసుము (2%)|डेमो सेवा शुल्क (2%)
Estimated total|అంచనా మొత్తం|अनुमानित कुल
No payment is taken. The final amount would be agreed with a real owner in the live product.|చెల్లింపు తీసుకోబడదు. అసలు ఉత్పత్తిలో తుది మొత్తం యజమానితో నిర్ణయించబడుతుంది.|कोई भुगतान नहीं लिया जाता। असली उत्पाद में अंतिम राशि मालिक से तय होगी।
Booking requests|బుకింగ్ అభ్యర్థనలు|बुकिंग अनुरोध
Earnings (simulated)|ఆదాయం (అనుకరణ)|कमाई (सिमुलेटेड)
Requests to answer|సమాధానం ఇవ్వాల్సిన అభ్యర్థనలు|जवाब देने योग्य अनुरोध
Confirmed upcoming|ధృవీకరించిన రాబోయేవి|पुष्ट आगामी
Estimated earnings|అంచనా ఆదాయం|अनुमानित कमाई
Waiting for your answer|మీ సమాధానం కోసం వేచి ఉన్నవి|आपके जवाब का इंतज़ार
Earnings are simulated from demo bookings. They are not real income.|ఆదాయం డెమో బుకింగ్‌ల అనుకరణ. ఇది నిజమైన ఆదాయం కాదు.|कमाई डेमो बुकिंग से सिमुलेटेड है। यह असली आय नहीं है।
Listings you add appear in the marketplace for this browser.|మీరు జోడించిన లిస్టింగ్‌లు ఈ బ్రౌజర్ మార్కెట్‌లో కనిపిస్తాయి.|आपकी जोड़ी लिस्टिंग इस ब्राउज़र के बाज़ार में दिखेंगी।
Add machine|యంత్రం జోడించండి|मशीन जोड़ें
Preview|ప్రివ్యూ|पूर्वावलोकन
Edit|సవరించండి|बदलें
Remove|తొలగించండి|हटाएँ
Status|స్థితి|स्थिति
Currently:|ప్రస్తుతం:|अभी:
Pause bookings|బుకింగ్‌లు నిలిపివేయండి|बुकिंग रोकें
Blocked dates|బ్లాక్ చేసిన తేదీలు|ब्लॉक तारीखें
Block a date|తేదీని బ్లాక్ చేయండి|तारीख ब्लॉक करें
Block date|తేదీ బ్లాక్ చేయి|तारीख ब्लॉक करें
Simulated earnings. They come only from demo bookings and are not real income or payouts.|అనుకరణ ఆదాయం. ఇది డెమో బుకింగ్‌ల నుండి మాత్రమే; నిజమైన ఆదాయం లేదా చెల్లింపు కాదు.|सिमुलेटेड कमाई। यह केवल डेमो बुकिंग से है; असली आय या भुगतान नहीं।
Simulated earnings|అనుకరణ ఆదాయం|सिमुलेटेड कमाई
machine + operator + transport|యంత్రం + ఆపరేటర్ + రవాణా|मशीन + ऑपरेटर + परिवहन
Reference|రిఫరెన్స్|संदर्भ
Amount|మొత్తం|राशि
No completed jobs yet.|ఇంకా పూర్తయిన పనులు లేవు.|अभी कोई पूरा काम नहीं।
This is not a secure admin system. Anyone using this browser can open it. It exists only to inspect and reset demo data.|ఇది సురక్షిత అడ్మిన్ వ్యవస్థ కాదు. ఈ బ్రౌజర్ వాడే ఎవరైనా తెరవగలరు. డెమో డేటా చూడటానికి, రీసెట్ చేయడానికే.|यह सुरक्षित एडमिन प्रणाली नहीं है। इस ब्राउज़र का कोई भी उपयोगकर्ता इसे खोल सकता है। यह केवल डेमो डेटा देखने और रीसेट करने के लिए है।
users|వినియోగదారులు|उपयोगकर्ता
machines|యంత్రాలు|मशीनें
bookings|బుకింగ్‌లు|बुकिंग
reviews|సమీక్షలు|समीक्षाएँ
notifications|నోటిఫికేషన్‌లు|सूचनाएँ
conversations|సంభాషణలు|बातचीत
messages|సందేశాలు|संदेश
contacts|పరిచయాలు|संपर्क
Stored size|నిల్వ పరిమాణం|संग्रहित आकार
Storage: localStorage OK|నిల్వ: localStorage సరిగా ఉంది|स्टोरेज: localStorage ठीक है
Inspect data|డేటా పరిశీలించండి|डेटा देखें
Collection|సేకరణ|संग्रह
Actions|చర్యలు|कार्रवाइयाँ
Download JSON|JSON డౌన్‌లోడ్|JSON डाउनलोड करें
Reset demo data|డెమో డేటా రీసెట్|डेमो डेटा रीसेट करें
Reset restores the original sample data and logs you out.|రీసెట్ అసలు నమూనా డేటాను తిరిగి తెచ్చి, లాగ్ అవుట్ చేస్తుంది.|रीसेट मूल नमूना डेटा लौटाता है और लॉग आउट करता है।
farmer|రైతు|किसान
owner|యజమాని|मालिक
operator|ఆపరేటర్|ऑपरेटर
admin|అడ్మిన్|एडमिन
tractor|ట్రాక్టర్|ट्रैक्टर
harvester|హార్వెస్టర్|हार्वेस्टर
rotavator|రోటవేటర్|रोटावेटर
cultivator|కల్టివేటర్|कल्टीवेटर
seed-drill|విత్తన డ్రిల్|सीड ड्रिल
plough|నాగలి|हल
sprayer|స్ప్రేయర్|स्प्रेयर
thresher|నూర్పిడి యంత్రం|थ्रेशर
trailer|ట్రైలర్|ट्रेलर
tiller|టిల్లర్|टिलर
baler|బేలర్|बेलर
drone|డ్రోన్|ड्रोन
Job requests|పని అభ్యర్థనలు|काम के अनुरोध
Experience:|అనుభవం:|अनुभव:
Service radius:|సేవా పరిధి:|सेवा दायरा:
Day rate:|రోజు రేటు:|दैनिक दर:
Skills:|నైపుణ్యాలు:|कौशल:
Available for work|పనికి అందుబాటులో|काम के लिए उपलब्ध
Edit profile|ప్రొఫైల్ సవరించండి|प्रोफ़ाइल बदलें
Mark unavailable|అందుబాటులో లేనట్లు గుర్తించండి|अनुपलब्ध चिह्नित करें
Accepted|అంగీకరించబడింది|स्वीकृत
accepted|అంగీకరించబడింది|स्वीकृत
cancelled|రద్దయింది|रद्द
Decline|తిరస్కరించండి|अस्वीकार करें
Machines from your jobs|మీ పనుల యంత్రాలు|आपके कामों की मशीनें
Machines that match your skills|మీ నైపుణ్యాలకు సరిపోయే యంత్రాలు|आपके कौशल से मेल खाती मशीनें
Mobile number|మొబైల్ నంబర్|मोबाइल नंबर
10 digits or empty.|10 అంకెలు లేదా ఖాళీ.|10 अंक या खाली।
Farm size (acres)|పొలం విస్తీర్ణం (ఎకరాలు)|खेत का आकार (एकड़)
Main crops|ప్రధాన పంటలు|मुख्य फ़सलें
Save changes|మార్పులు సేవ్ చేయండి|बदलाव सेव करें
Appearance|రూపం|दिखावट
Light|లైట్|लाइट
Dark|డార్క్|डार्क
Switch demo role|డెమో పాత్ర మార్చండి|डेमो भूमिका बदलें
Mark all read|అన్నీ చదివినట్లు గుర్తించండి|सब पढ़ा हुआ करें
Booking confirmed (demo)|బుకింగ్ ధృవీకరించబడింది (డెమో)|बुकिंग पुष्ट (डेमो)
Open|తెరవండి|खोलें
Mark read|చదివినట్లు గుర్తించు|पढ़ा हुआ करें
Mark unread|చదవనిదిగా గుర్తించు|अपठित करें
Welcome to the FarmConnect demo|FarmConnect డెమోకు స్వాగతం|FarmConnect डेमो में स्वागत है
Everything here is simulated. No real owners are contacted.|ఇక్కడ అంతా అనుకరణ. నిజమైన యజమానులను సంప్రదించరు.|यहाँ सब सिमुलेटेड है। किसी असली मालिक से संपर्क नहीं होता।
Demo messaging. Nothing is sent to real people.|డెమో సందేశాలు. నిజమైన వ్యక్తులకు ఏదీ వెళ్లదు.|डेमो संदेश। असली लोगों को कुछ नहीं जाता।
Choose a conversation|సంభాషణ ఎంచుకోండి|बातचीत चुनें
Select one from the list.|జాబితా నుండి ఒకటి ఎంచుకోండి.|सूची से एक चुनें।
Compare machinery|యంత్రాలు పోల్చండి|मशीनों की तुलना
Nothing to compare yet|పోల్చడానికి ఇంకా ఏమీ లేదు|अभी तुलना के लिए कुछ नहीं
Getting started|ప్రారంభం|शुरुआत
What is FarmConnect?|FarmConnect అంటే ఏమిటి?|FarmConnect क्या है?
Is anything real here?|ఇక్కడ ఏదైనా నిజమా?|क्या यहाँ कुछ असली है?
Where is my data kept?|నా డేటా ఎక్కడ ఉంటుంది?|मेरा डेटा कहाँ रहता है?
Booking|బుకింగ్|बुकिंग
How do I book a machine?|యంత్రాన్ని ఎలా బుక్ చేయాలి?|मशीन कैसे बुक करें?
Why can't I pick a date?|తేదీ ఎందుకు ఎంచుకోలేను?|तारीख क्यों नहीं चुन सकता?
How do I cancel?|ఎలా రద్దు చేయాలి?|रद्द कैसे करें?
Owners and operators|యజమానులు, ఆపరేటర్లు|मालिक और ऑपरेटर
How do I list a machine?|యంత్రాన్ని ఎలా నమోదు చేయాలి?|मशीन कैसे सूचीबद्ध करें?
What are simulated earnings?|అనుకరణ ఆదాయం అంటే ఏమిటి?|सिमुलेटेड कमाई क्या है?
A sum of completed demo jobs. They are not real income.|పూర్తయిన డెమో పనుల మొత్తం. నిజమైన ఆదాయం కాదు.|पूरे हुए डेमो कामों का योग। यह असली आय नहीं।
What do operators do?|ఆపరేటర్లు ఏం చేస్తారు?|ऑपरेटर क्या करते हैं?
Still stuck?|ఇంకా సమస్యా?|अब भी अटके हैं?
(demo form).|(డెమో ఫారం).|(डेमो फ़ॉर्म)।
Contact us|మమ్మల్ని సంప్రదించండి|संपर्क करें
Your name|మీ పేరు|आपका नाम
Topic|విషయం|विषय
General question|సాధారణ ప్రశ్న|सामान्य सवाल
Booking help|బుకింగ్ సహాయం|बुकिंग मदद
Listing a machine|యంత్రం నమోదు|मशीन सूचीबद्ध करना
Feedback on the demo|డెమోపై అభిప్రాయం|डेमो पर राय
Message|సందేశం|संदेश
At least 10 characters.|కనీసం 10 అక్షరాలు.|कम से कम 10 अक्षर।
Save message (demo)|సందేశం సేవ్ (డెమో)|संदेश सेव करें (डेमो)
Farmers|రైతులు|किसान
Search by location, machine and date.|ప్రాంతం, యంత్రం, తేదీతో వెతకండి.|जगह, मशीन और तारीख से खोजें।
Compare prices and ratings, then open a machine.|ధరలు, రేటింగ్‌లు పోల్చి యంత్రం తెరవండి.|कीमत और रेटिंग देखकर मशीन खोलें।
Review the estimated cost and send a simulated request.|అంచనా ఖర్చు చూసి అనుకరణ అభ్యర్థన పంపండి.|अनुमानित खर्च देखकर सिमुलेटेड अनुरोध भेजें।
Create a listing with price, details and a photo.|ధర, వివరాలు, ఫోటోతో లిస్టింగ్ సృష్టించండి.|कीमत, विवरण और फोटो से लिस्टिंग बनाएँ।
Block dates when the machine is unavailable.|యంత్రం అందుబాటులో లేని తేదీలు బ్లాక్ చేయండి.|मशीन अनुपलब्ध हो तो तारीखें ब्लॉक करें।
Operators|ఆపరేటర్లు|ऑपरेटर
What is simulated?|ఏవి అనుకరణ?|क्या सिमुलेटेड है?
About page|మా గురించి|हमारे बारे में
About FarmConnect|FarmConnect గురించి|FarmConnect के बारे में
Share feedback|అభిప్రాయం పంపండి|राय दें
Terms of use|వినియోగ నిబంధనలు|उपयोग की शर्तें
Demo data|డెమో డేటా|डेमो डेटा
What is stored|ఏమి నిల్వ అవుతుంది|क्या संग्रहित होता है
Removing data|డేటా తొలగింపు|डेटा हटाना
Page not found|పేజీ కనబడలేదు|पेज नहीं मिला
That page does not exist in the demo.|ఆ పేజీ డెమోలో లేదు.|वह पेज डेमो में नहीं है।
Back to home|హోమ్‌కు తిరిగి|होम पर वापस
For testing only. This simply logs you in as another sample profile.|పరీక్ష కోసం మాత్రమే. ఇది మరో నమూనా ప్రొఫైల్‌తో లాగిన్ చేస్తుంది.|केवल परीक्षण के लिए। यह दूसरी नमूना प्रोफ़ाइल से लॉग इन करता है।
In-app demo notifications only. No SMS, email or push messages are sent.|యాప్‌లోని డెమో నోటిఫికేషన్‌లు మాత్రమే. SMS, ఇమెయిల్, పుష్ పంపబడవు.|केवल ऐप के अंदर डेमो सूचनाएँ। कोई SMS, ईमेल या पुश नहीं।
A demonstration of a marketplace where farmers rent tractors, harvesters, sprayers and other machines from nearby owners.|సమీప యజమానుల నుండి రైతులు ట్రాక్టర్లు, హార్వెస్టర్లు, స్ప్రేయర్లు వంటి యంత్రాలు అద్దెకు తీసుకునే మార్కెట్ డెమో.|एक डेमो बाज़ार जहाँ किसान पास के मालिकों से ट्रैक्टर, हार्वेस्टर, स्प्रेयर आदि किराए पर लेते हैं।
No. People, machines, reviews, prices and bookings are fictional demo data. No real payment, SMS or owner contact happens.|కాదు. వ్యక్తులు, యంత్రాలు, సమీక్షలు, ధరలు, బుకింగ్‌లు కల్పిత డెమో డేటా. నిజమైన చెల్లింపు, SMS, యజమాని సంప్రదింపు లేదు.|नहीं। लोग, मशीनें, समीक्षाएँ, कीमतें और बुकिंग काल्पनिक हैं। कोई असली भुगतान, SMS या मालिक से संपर्क नहीं।
In your browser only (localStorage). Clear it from Demo data tools at any time.|మీ బ్రౌజర్‌లో మాత్రమే (localStorage). డెమో డేటా సాధనాల నుండి ఎప్పుడైనా తొలగించవచ్చు.|केवल आपके ब्राउज़र में (localStorage)। डेमो डेटा टूल से कभी भी मिटाएँ।
Open a machine, choose Request booking, pick a date, enter your farm and amount, choose extras, review and submit.|యంత్రం తెరిచి, బుకింగ్ అభ్యర్థన ఎంచుకుని, తేదీ, పొలం, పరిమాణం, అదనపు సేవలు ఇచ్చి, సమీక్షించి సమర్పించండి.|मशीन खोलें, बुकिंग अनुरोध चुनें, तारीख, खेत, मात्रा और अतिरिक्त सेवाएँ भरें, जाँचकर भेजें।
Past dates, dates the owner blocked, and dates with a confirmed booking are rejected.|గత తేదీలు, యజమాని బ్లాక్ చేసినవి, ధృవీకరించిన బుకింగ్ ఉన్నవి తిరస్కరించబడతాయి.|बीती, मालिक द्वारा ब्लॉक और पुष्ट बुकिंग वाली तारीखें अस्वीकार होती हैं।
Farmer dashboard, My bookings, Cancel. Both sides see the new status.|రైతు డ్యాష్‌బోర్డ్, నా బుకింగ్‌లు, రద్దు. ఇరుపక్షాలకూ కొత్త స్థితి కనిపిస్తుంది.|किसान डैशबोर्ड, मेरी बुकिंग, रद्द करें। दोनों पक्षों को नई स्थिति दिखती है।
Log in as an owner, open My listings, then Add machine. It appears in the marketplace immediately for this browser.|యజమానిగా లాగిన్ అయి, నా లిస్టింగ్‌లు తెరిచి, యంత్రం జోడించండి. ఈ బ్రౌజర్ మార్కెట్‌లో వెంటనే కనిపిస్తుంది.|मालिक के रूप में लॉग इन करें, मेरी लिस्टिंग खोलें और मशीन जोड़ें। वह इस ब्राउज़र के बाज़ार में तुरंत दिखेगी।
They accept or decline job requests that farmers attach to a booking.|రైతులు బుకింగ్‌కు జోడించిన పని అభ్యర్థనలను వారు అంగీకరిస్తారు లేదా తిరస్కరిస్తారు.|किसान बुकिंग के साथ जो काम जोड़ते हैं, उन्हें वे स्वीकार या अस्वीकार करते हैं।
Simulated form. Your message is saved in this browser only and is not sent to anyone.|అనుకరణ ఫారం. సందేశం ఈ బ్రౌజర్‌లోనే సేవ్ అవుతుంది; ఎవరికీ పంపబడదు.|सिमुलेटेड फ़ॉर्म। संदेश केवल इस ब्राउज़र में सेव होता है, किसी को नहीं जाता।
Choose a date, enter farm location and amount, add operator or transport.|తేదీ ఎంచుకుని, పొలం స్థలం, పరిమాణం ఇచ్చి, ఆపరేటర్ లేదా రవాణా జోడించండి.|तारीख चुनें, खेत की जगह और मात्रा भरें, ऑपरेटर या परिवहन जोड़ें।
Track the status, cancel if plans change, and review after the job.|స్థితి గమనించండి, ప్రణాళిక మారితే రద్దు చేయండి, పని తర్వాత సమీక్ష ఇవ్వండి.|स्थिति देखें, योजना बदले तो रद्द करें, काम के बाद समीक्षा दें।
Payments, SMS, owner contact, verification, earnings and login are all simulated in this frontend demo. See the|ఈ డెమోలో చెల్లింపులు, SMS, యజమాని సంప్రదింపు, ధృవీకరణ, ఆదాయం, లాగిన్ అన్నీ అనుకరణ. చూడండి:|इस डेमो में भुगतान, SMS, मालिक से संपर्क, सत्यापन, कमाई और लॉगिन सब सिमुलेटेड हैं। देखें:
Put idle machinery to work during the season. Set your own price and block the dates you need it yourself.|సీజన్‌లో ఖాళీగా ఉన్న యంత్రాలతో పని చేయించండి. మీ ధర పెట్టి, మీకు కావలసిన తేదీలు బ్లాక్ చేయండి.|खाली पड़ी मशीनों को काम पर लगाएँ। अपनी कीमत तय करें और ज़रूरत की तारीखें ब्लॉक करें।
Charge per acre, hour or day, with optional operator and transport charges.|ఎకరం, గంట లేదా రోజు చొప్పున; ఆపరేటర్, రవాణా ఛార్జీలు ఐచ్ఛికం.|प्रति एकड़, घंटा या दिन शुल्क, साथ में वैकल्पिक ऑपरेटर और परिवहन शुल्क।
Accept or reject each request. Nothing is booked without you.|ప్రతి అభ్యర్థనను అంగీకరించండి లేదా తిరస్కరించండి. మీ అనుమతి లేకుండా బుకింగ్ ఉండదు.|हर अनुरोध स्वीकार या अस्वीकार करें। आपके बिना कुछ बुक नहीं होता।
FarmConnect is a prototype for renting farm machinery from owners nearby.|FarmConnect సమీప యజమానుల నుండి వ్యవసాయ యంత్రాల అద్దెకు ఒక నమూనా.|FarmConnect पास के मालिकों से कृषि मशीन किराए पर लेने का प्रोटोटाइप है।
Small farmers often cannot afford a tractor or harvester, while owners' machines sit idle between seasons. This demo explores a simple, transparent way to match them.|చిన్న రైతులు ట్రాక్టర్ లేదా హార్వెస్టర్ కొనలేరు; యజమానుల యంత్రాలు సీజన్ల మధ్య ఖాళీగా ఉంటాయి. వారిని సులభంగా, పారదర్శకంగా కలపడాన్ని ఈ డెమో పరిశీలిస్తుంది.|छोटे किसान अक्सर ट्रैक्टर या हार्वेस्टर नहीं खरीद सकते, जबकि मालिकों की मशीनें खाली रहती हैं। यह डेमो दोनों को सरल, पारदर्शी ढंग से जोड़ने का तरीका आज़माता है।
This is a frontend-only demonstration for early user feedback. There is no server, real payment, SMS, identity check or real owner behind it. Backend features come later.|ఇది ముందస్తు అభిప్రాయం కోసం ఫ్రంటెండ్ డెమో మాత్రమే. సర్వర్, నిజమైన చెల్లింపు, SMS, గుర్తింపు తనిఖీ, యజమాని లేరు. బ్యాకెండ్ తర్వాత వస్తుంది.|यह शुरुआती राय के लिए केवल फ्रंटएंड डेमो है। पीछे कोई सर्वर, असली भुगतान, SMS, पहचान जाँच या मालिक नहीं। बैकएंड बाद में आएगा।
Placeholder text for the demo. Not legal advice. Replace with reviewed policies before launch.|డెమో కోసం తాత్కాలిక పాఠం. న్యాయ సలహా కాదు. ప్రారంభానికి ముందు సమీక్షించిన విధానాలు పెట్టాలి.|डेमो के लिए अस्थायी पाठ। कानूनी सलाह नहीं। लॉन्च से पहले जाँची हुई नीतियाँ लगाएँ।
This demonstration site is provided as is for testing. Listings, people, prices and reviews are fictional. No contract is formed with any owner, operator or farmer by using this demo.|ఈ డెమో సైట్ పరీక్ష కోసం యథాతథంగా అందించబడింది. లిస్టింగ్‌లు, వ్యక్తులు, ధరలు, సమీక్షలు కల్పితం. దీనిని వాడటం వల్ల ఏ యజమాని, ఆపరేటర్ లేదా రైతుతో ఒప్పందం ఏర్పడదు.|यह डेमो साइट परीक्षण के लिए जैसी है वैसी दी गई है। लिस्टिंग, लोग, कीमतें और समीक्षाएँ काल्पनिक हैं। इसके उपयोग से किसी मालिक, ऑपरेटर या किसान के साथ कोई अनुबंध नहीं बनता।
Information you enter is kept in your browser and can be removed by resetting the demo.|మీరు ఇచ్చే సమాచారం మీ బ్రౌజర్‌లోనే ఉంటుంది; డెమోను రీసెట్ చేసి తొలగించవచ్చు.|आपकी दी जानकारी आपके ब्राउज़र में रहती है और डेमो रीसेट करके हटाई जा सकती है।
This demo has no server. Everything you enter stays in your browser storage on this device. We do not collect, sell or share it.|ఈ డెమోకు సర్వర్ లేదు. మీరు ఇచ్చేది ఈ పరికరంలోని బ్రౌజర్ స్టోరేజ్‌లోనే ఉంటుంది. మేము సేకరించము, అమ్మము, పంచుకోము.|इस डेमो में सर्वर नहीं है। आपकी जानकारी इसी डिवाइस के ब्राउज़र में रहती है। हम उसे इकट्ठा, बेचते या साझा नहीं करते।
Demo profiles, bookings, listings, favourites, messages and preferences. Passwords are kept only as salted hashes in this browser. Payment details and government IDs are never stored.|డెమో ప్రొఫైల్‌లు, బుకింగ్‌లు, లిస్టింగ్‌లు, ఇష్టాలు, సందేశాలు, ప్రాధాన్యతలు. పాస్‌వర్డ్‌లు సాల్టెడ్ హాష్‌లుగా మాత్రమే ఉంటాయి. చెల్లింపు వివరాలు, ప్రభుత్వ IDలు ఎప్పుడూ నిల్వ చేయబడవు.|डेमो प्रोफ़ाइल, बुकिंग, लिस्टिंग, पसंदीदा, संदेश और प्राथमिकताएँ। पासवर्ड केवल सॉल्टेड हैश के रूप में रहते हैं। भुगतान विवरण और सरकारी ID कभी संग्रहित नहीं होते।
In the demo, a farmer can cancel a pending or confirmed booking at any time before completion. No fees apply because no payment is made.|డెమోలో రైతు పెండింగ్ లేదా ధృవీకరించిన బుకింగ్‌ను పూర్తయ్యేలోపు ఎప్పుడైనా రద్దు చేయవచ్చు. చెల్లింపు లేనందున రుసుము లేదు.|डेमो में किसान लंबित या पुष्ट बुकिंग पूरी होने से पहले कभी भी रद्द कर सकता है। भुगतान न होने से कोई शुल्क नहीं।
Free cancellation window, partial charges for late cancellation, and owner-side cancellation rules will be defined with real owners.|ఉచిత రద్దు గడువు, ఆలస్య రద్దుకు పాక్షిక ఛార్జీలు, యజమాని రద్దు నియమాలు నిజమైన యజమానులతో నిర్ణయించబడతాయి.|मुफ़्त रद्दीकरण अवधि, देर से रद्द करने पर आंशिक शुल्क और मालिक के रद्दीकरण नियम असली मालिकों के साथ तय होंगे।
Machinery owners|యంత్ర యజమానులు|मशीन मालिक
Accept or reject incoming requests.|వచ్చిన అభ్యర్థనలను అంగీకరించండి లేదా తిరస్కరించండి.|आए अनुरोध स्वीकार या अस्वीकार करें।
Mark jobs completed on or after the service date.|సేవా తేదీ రోజు లేదా తర్వాత పనిని పూర్తిగా గుర్తించండి.|सेवा तारीख को या बाद में काम पूरा चिह्नित करें।
See simulated earnings and farmer reviews.|అనుకరణ ఆదాయం, రైతుల సమీక్షలు చూడండి.|सिमुलेटेड कमाई और किसानों की समीक्षाएँ देखें।
Keep your skills and service area up to date.|నైపుణ్యాలు, సేవా ప్రాంతం తాజాగా ఉంచండి.|कौशल और सेवा क्षेत्र अपडेट रखें।
Receive job requests attached to bookings.|బుకింగ్‌లకు జోడించిన పని అభ్యర్థనలు పొందండి.|बुकिंग से जुड़े काम के अनुरोध पाएँ।
Accept or decline each job.|ప్రతి పనిని అంగీకరించండి లేదా తిరస్కరించండి.|हर काम स्वीकार या अस्वीकार करें।
Set your rate|మీ ధర నిర్ణయించండి|अपनी दर तय करें
Control your calendar|మీ క్యాలెండర్ మీ చేతిలో|अपना कैलेंडर संभालें
Pause bookings or block individual dates at any time.|ఎప్పుడైనా బుకింగ్‌లు నిలపండి లేదా తేదీలు బ్లాక్ చేయండి.|कभी भी बुकिंग रोकें या तारीखें ब्लॉक करें।
Approve every request|ప్రతి అభ్యర్థనను మీరే ఆమోదించండి|हर अनुरोध खुद मंज़ूर करें
Create demo owner profile|డెమో యజమాని ప్రొఫైల్ సృష్టించండి|डेमो मालिक प्रोफ़ाइल बनाएँ
Try as demo owner|డెమో యజమానిగా ప్రయత్నించండి|डेमो मालिक बनकर देखें
In this demo a listing is stored in your browser only.|ఈ డెమోలో లిస్టింగ్ మీ బ్రౌజర్‌లో మాత్రమే ఉంటుంది.|इस डेमो में लिस्टिंग केवल आपके ब्राउज़र में रहती है।
Honest status|నిజాయితీగా ప్రస్తుత స్థితి|साफ़-साफ़ स्थिति
What we want to learn|మేము తెలుసుకోవాలనుకునేవి|हम क्या जानना चाहते हैं
Is the booking flow clear for farmers?|రైతులకు బుకింగ్ విధానం స్పష్టంగా ఉందా?|क्या किसानों के लिए बुकिंग आसान है?
Do owners get the controls they need?|యజమానులకు కావలసిన నియంత్రణలు ఉన్నాయా?|क्या मालिकों को ज़रूरी नियंत्रण मिलते हैं?
Which machines and services matter most in your area?|మీ ప్రాంతంలో ఏ యంత్రాలు, సేవలు ముఖ్యం?|आपके इलाके में कौन-सी मशीनें और सेवाएँ ज़रूरी हैं?
to reset everything.|తో మొత్తం రీసెట్ చేయండి.|से सब कुछ रीसेट करें।
Use|వాడండి|उपयोग करें
Planned for the live product|అసలు ఉత్పత్తికి ప్రణాళిక|असली उत्पाद के लिए योजना
Tick "Compare" on up to 3 machines in the marketplace.|మార్కెట్‌లో 3 యంత్రాల వరకు "Compare" టిక్ చేయండి.|बाज़ार में 3 मशीनों तक "Compare" पर टिक करें।
About you|మీ గురించి|आपके बारे में
Booking not found|బుకింగ్ కనబడలేదు|बुकिंग नहीं मिली
Business name|వ్యాపారం పేరు|व्यवसाय का नाम
Choose operator (demo profiles)|ఆపరేటర్ ఎంచుకోండి (డెమో)|ऑपरेटर चुनें (डेमो)
Comment|వ్యాఖ్య|टिप्पणी
Description|వివరణ|विवरण
Engine power (HP, 0 if none)|ఇంజిన్ శక్తి (HP, లేకుంటే 0)|इंजन पावर (HP, न हो तो 0)
Farm location|పొలం స్థలం|खेत की जगह
Machine not found|యంత్రం కనబడలేదు|मशीन नहीं मिली
Not found|కనబడలేదు|नहीं मिला
Notes for the owner (optional)|యజమానికి గమనిక (ఐచ్ఛికం)|मालिक के लिए नोट (वैकल्पिक)
Operator charge (₹ per unit)|ఆపరేటర్ ఛార్జీ (యూనిట్‌కు ₹)|ऑपरेटर शुल्क (₹ प्रति इकाई)
Price (₹)|ధర (₹)|कीमत (₹)
Removed|తొలగించబడింది|हटाया गया
Request submitted|అభ్యర్థన పంపబడింది|अनुरोध भेजा गया
Service radius (km)|సేవా పరిధి (కి.మీ.)|सेवा दायरा (किमी)
Something went wrong|ఏదో పొరపాటు జరిగింది|कुछ गड़बड़ हुई
Specifications (one per line, "Name: value")|వివరాలు (లైన్‌కు ఒకటి, "Name: value")|विशेषताएँ (हर पंक्ति में एक, "Name: value")
The owner marked this date unavailable.|యజమాని ఈ తేదీని అందుబాటులో లేదని గుర్తించారు.|मालिक ने यह तारीख अनुपलब्ध रखी है।
This machine is already booked on that date.|ఆ తేదీన ఈ యంత్రం బుక్ అయింది.|उस तारीख को यह मशीन पहले से बुक है।
Transport charge (₹ flat, 0 = none)|రవాణా ఛార్జీ (₹, లేకుంటే 0)|परिवहन शुल्क (₹, न हो तो 0)
Unavailable|అందుబాటులో లేదు|अनुपलब्ध
Tap a chart value for details.|వివరాలకు చార్ట్ విలువను నొక్కండి.|विवरण के लिए चार्ट का कोई मान दबाएँ।
Add a skilled operator and transport to the same request.|అదే అభ్యర్థనలో నైపుణ్యం గల ఆపరేటర్, రవాణా చేర్చండి.|उसी अनुरोध में कुशल ऑपरेटर और परिवहन जोड़ें।
Honest by design|నిజాయితీగా రూపొందించబడింది|ईमानदार डिज़ाइन
Demo content is always labelled, so early testers know what is simulated.|డెమో సమాచారానికి ఎప్పుడూ గుర్తు ఉంటుంది, కాబట్టి ఏది అనుకరణో తెలుస్తుంది.|डेमो सामग्री पर हमेशा लेबल रहता है, ताकि पता रहे कि क्या सिमुलेटेड है।
Real availability rules|అందుబాటు నియమాలు|उपलब्धता के नियम
Dates the owner blocks or has confirmed cannot be booked again.|యజమాని నిలిపిన లేదా ఖరారు చేసిన తేదీలు మళ్లీ బుక్ కావు.|मालिक की रोकी या पक्की की गई तारीखें दोबारा बुक नहीं होतीं।
Operators when you need them|అవసరమైనప్పుడు ఆపరేటర్లు|ज़रूरत पर ऑपरेटर
Demo marketplace: 24 sample listings from 4 sample owners.|డెమో మార్కెట్: 4 నమూనా యజమానుల 24 నమూనా లిస్టింగ్‌లు.|डेमो बाज़ार: 4 नमूना मालिकों की 24 नमूना लिस्टिंग।
Every cost line is shown before you submit, with no hidden charges in the demo.|పంపే ముందే ప్రతి ఖర్చు కనిపిస్తుంది; డెమోలో దాచిన ఛార్జీలు లేవు.|भेजने से पहले हर खर्च दिखता है; डेमो में कोई छिपा शुल्क नहीं।
Log in as a sample farmer, owner or operator and walk through a full booking.|నమూనా రైతు, యజమాని లేదా ఆపరేటర్‌గా లాగిన్ అయి పూర్తి బుకింగ్ ప్రయత్నించండి.|नमूना किसान, मालिक या ऑपरेटर बनकर लॉग इन करें और पूरी बुकिंग आज़माएँ।
Tractors, harvesters, sprayers and drones by the acre, hour or day. Compare prices, check availability and send a booking request in minutes.|ట్రాక్టర్లు, హార్వెస్టర్లు, స్ప్రేయర్లు, డ్రోన్లు ఎకరా, గంట లేదా రోజు లెక్కన. ధరలు పోల్చి, అందుబాటు చూసి, నిమిషాల్లో బుకింగ్ అభ్యర్థన పంపండి.|ट्रैक्टर, हार्वेस्टर, स्प्रेयर और ड्रोन प्रति एकड़, घंटा या दिन। कीमत मिलाएँ, उपलब्धता देखें और मिनटों में बुकिंग अनुरोध भेजें।
simulated, from completed demo jobs|అనుకరణ, పూర్తయిన డెమో పనుల నుండి|सिमुलेटेड, पूरे हुए डेमो कामों से
No conversations yet|ఇంకా సంభాషణలు లేవు|अभी कोई बातचीत नहीं
No conversations.|సంభాషణలు లేవు.|कोई बातचीत नहीं।
Available for jobs|పనులకు అందుబాటులో ఉన్నారు|काम के लिए उपलब्ध
Equipment skills|పరికర నైపుణ్యాలు|उपकरण कौशल
Booking updates and messages will appear here.|బుకింగ్ సమాచారం, సందేశాలు ఇక్కడ కనిపిస్తాయి.|बुकिंग की जानकारी और संदेश यहाँ दिखेंगे।
You are all caught up|కొత్తవి ఏవీ లేవు|कुछ नया बाकी नहीं
Cancel booking|బుకింగ్ రద్దు చేయండి|बुकिंग रद्द करें
Choose a service date.|సేవ తేదీ ఎంచుకోండి.|सेवा की तारीख चुनें।
Demo service fee|డెమో సేవా రుసుము|डेमो सेवा शुल्क
Enter your full name.|మీ పూర్తి పేరు నమోదు చేయండి.|अपना पूरा नाम लिखें।
Estimated total (simulated)|అంచనా మొత్తం (అనుకరణ)|अनुमानित कुल (सिमुलेटेड)
Farm|పొలం|खेत
FarmConnect demo receipt · simulated, no payment taken|FarmConnect డెమో రసీదు · అనుకరణ, చెల్లింపు తీసుకోలేదు|FarmConnect डेमो रसीद · सिमुलेटेड, कोई भुगतान नहीं लिया
Password must be at least 8 characters.|పాస్‌వర్డ్‌లో కనీసం 8 అక్షరాలు ఉండాలి.|पासवर्ड कम से कम 8 अक्षर का हो।
Please accept the demo terms.|డెమో నిబంధనలు అంగీకరించండి.|कृपया डेमो शर्तें स्वीकार करें।
Required.|తప్పనిసరి.|आवश्यक।
Status history|స్థితి చరిత్ర|स्थिति का इतिहास
Use at least 8 characters.|కనీసం 8 అక్షరాలు వాడండి.|कम से कम 8 अक्षर रखें।
Write at least 10 characters.|కనీసం 10 అక్షరాలు రాయండి.|कम से कम 10 अक्षर लिखें।
Farmer dashboard|రైతు డాష్‌బోర్డ్|किसान डैशबोर्ड
Operator dashboard|ఆపరేటర్ డాష్‌బోర్డ్|ऑपरेटर डैशबोर्ड
Confirmed, not completed|ఖరారైంది, పూర్తి కాలేదు|पक्की, पूरी नहीं हुई
Reject request|అభ్యర్థనను తిరస్కరించండి|अनुरोध अस्वीकार करें
Remove listing|లిస్టింగ్ తొలగించండి|लिस्टिंग हटाएँ
The farmer will see it as rejected (demo).|రైతుకు ఇది తిరస్కరించినట్లు కనిపిస్తుంది (డెమో).|किसान को यह अस्वीकृत दिखेगा (डेमो)।
FarmConnect demo receipt|FarmConnect డెమో రసీదు|FarmConnect डेमो रसीद
· simulated, no payment taken|· అనుకరణ, చెల్లింపు తీసుకోలేదు|· सिमुलेटेड, कोई भुगतान नहीं लिया
Next step:|తదుపరి దశ:|अगला कदम:
The owner accepts or rejects the request.|యజమాని అభ్యర్థనను అంగీకరిస్తారు లేదా తిరస్కరిస్తారు.|मालिक अनुरोध स्वीकार या अस्वीकार करेंगे।
The job is carried out, then marked completed.|పని చేసిన తర్వాత పూర్తయినట్లు గుర్తిస్తారు.|काम होने के बाद उसे पूरा दर्ज किया जाता है।
The farmer can leave a review or book again.|రైతు సమీక్ష ఇవ్వవచ్చు లేదా మళ్లీ బుక్ చేయవచ్చు.|किसान समीक्षा दे सकता है या फिर बुक कर सकता है।
No further action. The farmer can book again.|ఇంకేమీ చేయనవసరం లేదు. రైతు మళ్లీ బుక్ చేయవచ్చు.|आगे कुछ नहीं करना है। किसान फिर बुक कर सकता है।
Import JSON|JSON దిగుమతి|JSON आयात करें
Import demo data?|డెమో డేటాను దిగుమతి చేయాలా?|डेमो डेटा आयात करें?
This replaces all demo data in this browser.|ఇది ఈ బ్రౌజర్‌లోని డెమో డేటా మొత్తాన్ని మారుస్తుంది.|यह इस ब्राउज़र का सारा डेमो डेटा बदल देगा।
Import|దిగుమతి|आयात
Not enough browser storage for this file.|ఈ ఫైల్‌కు బ్రౌజర్ నిల్వ సరిపోదు.|इस फ़ाइल के लिए ब्राउज़र में जगह कम है।
That file is not a valid FarmConnect backup.|ఇది చెల్లుబాటు అయ్యే FarmConnect బ్యాకప్ కాదు.|यह मान्य FarmConnect बैकअप नहीं है।
Add listing|లిస్టింగ్ జోడించండి|लिस्टिंग जोड़ें
Edit listing|లిస్టింగ్ సవరించండి|लिस्टिंग बदलें
Add a machine|యంత్రాన్ని జోడించండి|मशीन जोड़ें
Describe the machine in at least 10 characters.|యంత్రం గురించి కనీసం 10 అక్షరాల్లో రాయండి.|मशीन के बारे में कम से कम 10 अक्षर लिखें।
Enter a name of at least 3 characters.|కనీసం 3 అక్షరాల పేరు నమోదు చేయండి.|कम से कम 3 अक्षर का नाम लिखें।
Enter the brand.|బ్రాండ్ నమోదు చేయండి.|ब्रांड लिखें।
Enter your name.|మీ పేరు నమోదు చేయండి.|अपना नाम लिखें।
Listing updated.|లిస్టింగ్ నవీకరించబడింది.|लिस्टिंग अपडेट हो गई।
Photo (optional, local preview only)|ఫోటో (ఐచ్ఛికం, ఈ పరికరంలో మాత్రమే)|फ़ोटो (वैकल्पिक, सिर्फ़ इसी डिवाइस पर)
Price must be greater than 0.|ధర 0 కంటే ఎక్కువ ఉండాలి.|कीमत 0 से अधिक होनी चाहिए।
Reset demo|డెమో రీసెట్ చేయండి|डेमो रीसेट करें
Resized in your browser and stored locally. Max 5 MB.|మీ బ్రౌజర్‌లో పరిమాణం మార్చి, ఇక్కడే నిల్వ అవుతుంది. గరిష్ఠం 5 MB.|आपके ब्राउज़र में आकार बदलकर यहीं सहेजी जाती है। अधिकतम 5 MB।
Service types|సేవా రకాలు|सेवा के प्रकार
This listing is saved in this browser only and is labelled as demo content.|ఈ లిస్టింగ్ ఈ బ్రౌజర్‌లోనే నిల్వ అవుతుంది; డెమోగా గుర్తించబడుతుంది.|यह लिस्टिंग सिर्फ़ इसी ब्राउज़र में सहेजी जाती है और डेमो के रूप में दिखाई जाती है।
Bookings, listings, messages, favourites and profiles you created will be erased and the sample data restored.|మీరు సృష్టించిన బుకింగ్‌లు, లిస్టింగ్‌లు, సందేశాలు, ఇష్టాలు, ప్రొఫైళ్లు తొలగించి నమూనా డేటా పునరుద్ధరిస్తారు.|आपकी बनाई बुकिंग, लिस्टिंग, संदेश, पसंदीदा और प्रोफ़ाइल मिटाकर नमूना डेटा वापस लाया जाएगा।
Distance from|దూరం ఇక్కడి నుండి|दूरी कहाँ से
My location|నా స్థానం|मेरा स्थान
Maximum distance|గరిష్ఠ దూరం|अधिकतम दूरी
Any distance|ఎంత దూరమైనా|कोई भी दूरी
For My location, tap Use my location first.|నా స్థానం కోసం ముందుగా ‘నా స్థానం వాడండి’ నొక్కండి.|मेरे स्थान के लिए पहले ‘मेरा स्थान इस्तेमाल करें’ दबाएँ।`;
  const col = lang === 'te' ? 1 : 2, map = new Map(lang === 'en' ? [] : T.split('\n').map((l) => { const p = l.split('|'); return [p[0], p[col]]; }));
  const tr = (s) => {
    const k = s.trim(), m = k.match(/^(\d+) listings?$/);
    const c = k.match(/^([a-z-]+): (\d+)$/);
    const word = c && (map.get(c[1]) || map.get(c[1][0].toUpperCase() + c[1].slice(1).replace('-', ' ')));
    if (word) return s.replace(k, () => `${word}: ${c[2]}`);
    for (const [re, te, hi] of lang === 'en' ? [] : [
      [/^Showing (\d+) of (\d+) machines$/, '$2లో $1 యంత్రాలు', '$2 में से $1 मशीनें'],
      [/^Load more \((\d+) left\)$/, 'మరిన్ని చూపు ($1 మిగిలాయి)', 'और दिखाएँ ($1 बाकी)'],
      [/^(\d+) acre\(s\)$/, '$1 ఎకరాలు', '$1 एकड़'],
      [/^(\d+) hour\(s\)$/, '$1 గంటలు', '$1 घंटे'],
      [/^Owner: (.+)$/, 'యజమాని: $1', 'मालिक: $1'],
      [/^Job accepted\.$/, 'పని అంగీకరించబడింది.', 'काम स्वीकार किया गया।'],
      [/^Job declined\.$/, 'పని తిరస్కరించబడింది.', 'काम अस्वीकार किया गया।'],
      [/^Booking (FC-\S+)$/, 'బుకింగ్ $1', 'बुकिंग $1'],
      [/^Review (.+)$/, 'సమీక్ష: $1', 'समीक्षा: $1'],
      [/^Maximum is (\d+) \w+s per request\.$/, 'ఒక అభ్యర్థనకు గరిష్ఠం $1.', 'प्रति अनुरोध अधिकतम $1।'],
      [/^The owner marked this date unavailable\. Choose another date\.$/, 'యజమాని ఈ తేదీని అందుబాటులో లేదని గుర్తించారు. మరో తేదీ ఎంచుకోండి.', 'मालिक ने यह तारीख अनुपलब्ध रखी है। दूसरी तारीख चुनें।'],
      [/^This machine is already booked on that date\. Choose another date\.$/, 'ఆ తేదీన యంత్రం బుక్ అయింది. మరో తేదీ ఎంచుకోండి.', 'उस तारीख को मशीन बुक है। दूसरी तारीख चुनें।'],
      [/^This simulated request \((\S+)\) will be marked cancelled.*$/, 'ఈ అనుకరణ అభ్యర్థన ($1) రద్దయినట్లు గుర్తించబడుతుంది.', 'यह सिमुलेटेड अनुरोध ($1) रद्द चिह्नित होगा।'],
      [/^(.+) will disappear from the marketplace\. Past bookings keep their record\.$/, '$1 మార్కెట్ నుండి తొలగుతుంది. పాత బుకింగ్ రికార్డులు ఉంటాయి.', '$1 बाज़ार से हट जाएगी। पुरानी बुकिंग का रिकॉर्ड रहेगा।'],
      [/^Cannot remove: (\d+) active bookings? still open.*$/, 'తొలగించలేరు: $1 బుకింగ్‌లు ఇంకా తెరిచి ఉన్నాయి. ముందు వాటికి సమాధానం ఇవ్వండి లేదా పూర్తి చేయండి.', 'हटा नहीं सकते: $1 बुकिंग खुली हैं। पहले उनका जवाब दें या पूरा करें।'],
      [/^Farmer: (.+) \(demo\)$/, 'రైతు: $1 (డెమో)', 'किसान: $1 (डेमो)'],
      [/^Operator: (.+) \(demo\)$/, 'ఆపరేటర్: $1 (డెమో)', 'ऑपरेटर: $1 (डेमो)'],
      [/^Machinery owner: (.+) \(demo\)$/, 'యంత్ర యజమాని: $1 (డెమో)', 'मशीन मालिक: $1 (डेमो)'],
      [/^Demo admin: (.+) \(demo\)$/, 'డెమో అడ్మిన్: $1 (డెమో)', 'डेमो एडमिन: $1 (डेमो)'],
      [/^Demo account: (.+)$/, 'డెమో ఖాతా: $1', 'डेमो खाता: $1'],
      [/^Transport: (₹[\d,]+) flat$/, 'రవాణా: $1 (స్థిరం)', 'परिवहन: $1 (तय)'],
      [/^Estimated total: (₹[\d,]+)$/, 'అంచనా మొత్తం: $1', 'अनुमानित कुल: $1'],
      [/^Operator: (₹[\d,]+) per hour$/, 'ఆపరేటర్: గంటకు $1', 'ऑपरेटर: $1 प्रति घंटा'],
      [/^(\d+) years ·$/, '$1 సంవత్సరాలు ·', '$1 वर्ष ·'],
      [/^\((\d+), demo\)$/, '($1, డెమో)', '($1, डेमो)'],
      [/^(\d\d?) Jan (\d{4})$/, '$1 జనవరి $2', '$1 जनवरी $2'],
      [/^January (\d{4})$/, 'జనవరి $1', 'जनवरी $1'],
      [/^(FC-\S+ · \d\d?) Jan (\d{4}.*)$/, '$1 జనవరి $2', '$1 जनवरी $2'],
      [/^(\d\d?) Feb (\d{4})$/, '$1 ఫిబ్రవరి $2', '$1 फ़रवरी $2'],
      [/^February (\d{4})$/, 'ఫిబ్రవరి $1', 'फ़रवरी $1'],
      [/^(FC-\S+ · \d\d?) Feb (\d{4}.*)$/, '$1 ఫిబ్రవరి $2', '$1 फ़रवरी $2'],
      [/^(\d\d?) Mar (\d{4})$/, '$1 మార్చి $2', '$1 मार्च $2'],
      [/^March (\d{4})$/, 'మార్చి $1', 'मार्च $1'],
      [/^(FC-\S+ · \d\d?) Mar (\d{4}.*)$/, '$1 మార్చి $2', '$1 मार्च $2'],
      [/^(\d\d?) Apr (\d{4})$/, '$1 ఏప్రిల్ $2', '$1 अप्रैल $2'],
      [/^April (\d{4})$/, 'ఏప్రిల్ $1', 'अप्रैल $1'],
      [/^(FC-\S+ · \d\d?) Apr (\d{4}.*)$/, '$1 ఏప్రిల్ $2', '$1 अप्रैल $2'],
      [/^(\d\d?) May (\d{4})$/, '$1 మే $2', '$1 मई $2'],
      [/^May (\d{4})$/, 'మే $1', 'मई $1'],
      [/^(FC-\S+ · \d\d?) May (\d{4}.*)$/, '$1 మే $2', '$1 मई $2'],
      [/^(\d\d?) Jun (\d{4})$/, '$1 జూన్ $2', '$1 जून $2'],
      [/^June (\d{4})$/, 'జూన్ $1', 'जून $1'],
      [/^(FC-\S+ · \d\d?) Jun (\d{4}.*)$/, '$1 జూన్ $2', '$1 जून $2'],
      [/^(\d\d?) Jul (\d{4})$/, '$1 జూలై $2', '$1 जुलाई $2'],
      [/^July (\d{4})$/, 'జూలై $1', 'जुलाई $1'],
      [/^(FC-\S+ · \d\d?) Jul (\d{4}.*)$/, '$1 జూలై $2', '$1 जुलाई $2'],
      [/^(\d\d?) Aug (\d{4})$/, '$1 ఆగస్టు $2', '$1 अगस्त $2'],
      [/^August (\d{4})$/, 'ఆగస్టు $1', 'अगस्त $1'],
      [/^(FC-\S+ · \d\d?) Aug (\d{4}.*)$/, '$1 ఆగస్టు $2', '$1 अगस्त $2'],
      [/^(\d\d?) Sep (\d{4})$/, '$1 సెప్టెంబర్ $2', '$1 सितंबर $2'],
      [/^September (\d{4})$/, 'సెప్టెంబర్ $1', 'सितंबर $1'],
      [/^(FC-\S+ · \d\d?) Sep (\d{4}.*)$/, '$1 సెప్టెంబర్ $2', '$1 सितंबर $2'],
      [/^(\d\d?) Oct (\d{4})$/, '$1 అక్టోబర్ $2', '$1 अक्टूबर $2'],
      [/^October (\d{4})$/, 'అక్టోబర్ $1', 'अक्टूबर $1'],
      [/^(FC-\S+ · \d\d?) Oct (\d{4}.*)$/, '$1 అక్టోబర్ $2', '$1 अक्टूबर $2'],
      [/^(\d\d?) Nov (\d{4})$/, '$1 నవంబర్ $2', '$1 नवंबर $2'],
      [/^November (\d{4})$/, 'నవంబర్ $1', 'नवंबर $1'],
      [/^(FC-\S+ · \d\d?) Nov (\d{4}.*)$/, '$1 నవంబర్ $2', '$1 नवंबर $2'],
      [/^(\d\d?) Dec (\d{4})$/, '$1 డిసెంబర్ $2', '$1 दिसंबर $2'],
      [/^December (\d{4})$/, 'డిసెంబర్ $1', 'दिसंबर $1'],
      [/^(FC-\S+ · \d\d?) Dec (\d{4}.*)$/, '$1 డిసెంబర్ $2', '$1 दिसंबर $2'],
      [/^Back to (.+)$/, 'వెనక్కి: $1', 'वापस: $1'],
      [/^Machine \((.+)\)$/, 'యంత్రం ($1)', 'मशीन ($1)'],
      [/^(.+) · (\d+) acre\(s\)$/, '$1 · $2 ఎకరాలు', '$1 · $2 एकड़'],
      [/^(.+) · (\d+) hour\(s\)$/, '$1 · $2 గంటలు', '$1 · $2 घंटे'],
      [/^(.+) · demo profile$/, '$1 · డెమో ప్రొఫైల్', '$1 · डेमो प्रोफ़ाइल'],
      [/^(.+) · demo profile stored in this browser$/, '$1 · డెమో ప్రొఫైల్, ఈ బ్రౌజర్‌లో ఉంది', '$1 · डेमो प्रोफ़ाइल, इसी ब्राउज़र में'],
      [/^(\d\d?) Dec (\d{4}): Awaiting owner$/, '$1 డిసెంబర్ $2: యజమాని కోసం వేచి ఉంది', '$1 दिसंबर $2: मालिक के जवाब का इंतज़ार'],
      [/^(\d\d?) Jan (\d{4}): Awaiting owner$/, '$1 జనవరి $2: యజమాని కోసం వేచి ఉంది', '$1 जनवरी $2: मालिक के जवाब का इंतज़ार'],
      [/^(\d\d?) Dec (\d{4}): Confirmed$/, '$1 డిసెంబర్ $2: ఖరారైంది', '$1 दिसंबर $2: पक्की'],
      [/^(\d\d?) Jan (\d{4}): Confirmed$/, '$1 జనవరి $2: ఖరారైంది', '$1 जनवरी $2: पक्की'],
      [/^(₹[\d,]+) \/ day$/, 'రోజుకు $1', '$1 प्रति दिन'],
      [/^(₹[\d,]+) \/ hour$/, 'గంటకు $1', '$1 प्रति घंटा'],
      [/^(₹[\d,]+) \/ acre$/, 'ఎకరాకు $1', '$1 प्रति एकड़'],
      [/^(.+) · (\d+) day\(s\)$/, '$1 · $2 రోజులు', '$1 · $2 दिन'],
      [/^Tractor · (.+)$/, 'ట్రాక్టర్ · $1', 'ट्रैक्टर · $1'],
      [/^Trailer · (.+)$/, 'ట్రైలర్ · $1', 'ट्रेलर · $1'],
      [/^Sprayer · (.+)$/, 'స్ప్రేయర్ · $1', 'स्प्रेयर · $1'],
      [/^Power tiller · (.+)$/, 'పవర్ టిల్లర్ · $1', 'पावर टिलर · $1'],
      [/^Harvester · (.+)$/, 'హార్వెస్టర్ · $1', 'हार्वेस्टर · $1'],
      [/^Rotavator · (.+)$/, 'రోటావేటర్ · $1', 'रोटावेटर · $1'],
      [/^(\d\d?) Nov (\d{4}): Completed$/, '$1 నవంబర్ $2: పూర్తయింది', '$1 नवंबर $2: पूरा हुआ'],
      [/^(\d\d?) Dec (\d{4}): Completed$/, '$1 డిసెంబర్ $2: పూర్తయింది', '$1 दिसंबर $2: पूरा हुआ'],
      [/^(\d\d?) Jan (\d{4}): Completed$/, '$1 జనవరి $2: పూర్తయింది', '$1 जनवरी $2: पूरा हुआ'],
      [/^(\d\d?) Feb (\d{4}): Completed$/, '$1 ఫిబ్రవరి $2: పూర్తయింది', '$1 फ़रवरी $2: पूरा हुआ'],
      [/^(\d\d?) Nov (\d{4}): Confirmed$/, '$1 నవంబర్ $2: ఖరారైంది', '$1 नवंबर $2: पक्की'],
      [/^(\d\d?) Nov (\d{4}): Awaiting owner$/, '$1 నవంబర్ $2: యజమాని కోసం వేచి ఉంది', '$1 नवंबर $2: मालिक के जवाब का इंतज़ार'],
      [/^(\d\d?) Feb (\d{4}): Confirmed$/, '$1 ఫిబ్రవరి $2: ఖరారైంది', '$1 फ़रवरी $2: पक्की'],
      [/^(\d\d?) Feb (\d{4}): Awaiting owner$/, '$1 ఫిబ్రవరి $2: యజమాని కోసం వేచి ఉంది', '$1 फ़रवरी $2: मालिक के जवाब का इंतज़ार'],
      [/^(\d+) months? ago$/, '$1 నెలల క్రితం', '$1 महीने पहले']]) {
      if (re.test(k)) return s.replace(k, () => k.replace(re, lang === 'te' ? te : hi));
    }
    const v = map.get(k) || (m && lang !== 'en' ? m[1] + (lang === 'te' ? ' లిస్టింగ్‌లు' : ' लिस्टिंग') : '');
    return v ? s.replace(k, () => v) : s;
  };
  /** Text people typed, so it is shown exactly as written. */
  function userText() {
    const d = FC.db(), set = new Set(), add = (...v) => v.forEach((x) => { if (typeof x === 'string' && x.trim()) set.add(x.trim()); });
    if (!d) return set;
    d.users.forEach((u) => add(u.name, u.businessName, u.crops));
    d.machines.forEach((m) => add(m.name, m.brand, m.description));
    d.bookings.forEach((b) => add(b.notes, b.farmLocation));
    (d.reviews || []).forEach((r) => add(r.comment, r.text));
    (d.conversations || []).forEach((c) => (c.messages || []).forEach((m) => add(m.text)));
    (Array.isArray(d.messages) ? d.messages : []).forEach((m) => add(m.text));
    return set;
  }
  const PRE = [...map.keys()].filter((k) => /(: |as |\()$/.test(k));
  const trMsg = (s) => { const k = PRE.find((x) => s.startsWith(x)); return k ? map.get(k) + s.slice(k.length) : tr(s); };
  const attrs = () => document.querySelectorAll('[placeholder],[aria-label],[title]').forEach((e) => ['placeholder', 'aria-label', 'title'].forEach((a) => {
    const o = e.getAttribute(a); if (o && tr(o) !== o) e.setAttribute(a, tr(o));
  }));
  function walk() {
    const own = userText();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      const p = n.parentElement; if (p.closest('script,style,textarea,#lang,[data-noi18n]')) continue;
      if (own.has(n.nodeValue.trim()) && !p.closest('nav,legend')) continue;
      const v = p.closest('#toasts,[role=alert],.error') ? trMsg(n.nodeValue) : tr(n.nodeValue); if (v === n.nodeValue) continue;
      if (p.tagName === 'OPTION') p.setAttribute('value', p.value);
      n.nodeValue = v;
    }
  }
  const pick = document.createElement('select'); pick.id = 'lang'; pick.setAttribute('aria-label', 'Language');
  [['en', 'English'], ['te', 'తెలుగు'], ['hi', 'हिन्दी']].forEach(([v, t]) => pick.add(new Option(t, v, false, v === lang)));
  pick.onchange = () => { try { localStorage.setItem(KEY, pick.value); } catch (e) { return; } location.reload(); };
  const header = document.getElementById('site-header');
  const place = () => { if (!header.contains(pick)) header.append(pick); };
  document.documentElement.lang = lang;
  new MutationObserver(() => { place(); if (map.size) { walk(); attrs(); } }).observe(document.body, { childList: true, subtree: true, characterData: true });
  place(); if (map.size) { walk(); attrs(); }
})();
