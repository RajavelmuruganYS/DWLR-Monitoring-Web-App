// frontend/src/ChatWidget.jsx
import React, { useState, useEffect, useRef } from "react";
import "./ChatWidget.css";

const API = "http://localhost:5000"; 

// ✅ Full Translations for Help content (English + 5 regional languages)
const translations = {
  en: {
    sections: {
      "🌍 App Basics": [
        { q: "What does this app do?", a: "GroundBot helps farmers and officials monitor groundwater. It gives forecasts, irrigation advice, anomaly detection, and links to dashboards." },
        { q: "Who can use this app?", a: "GroundBot is designed for farmers, government officials, researchers, and water resource managers who need real-time insights into groundwater." }
      ],
      "💧 Groundwater & Devices": [
        { q: "What is DWLR?", a: "DWLR (Digital Water Level Recorder) is an IoT device installed in wells to record water levels and send real-time data." },
        { q: "How accurate is the groundwater data?", a: "The data is collected from DWLR devices, cross-checked with historical datasets, and processed using AI models for high reliability." }
      ],
      "📊 Features": [
        { q: "How does forecasting work?", a: "Forecasts are generated using ARIMA and Random Forest models trained on groundwater time series data." },
        { q: "What does anomaly detection mean?", a: "It checks if groundwater levels deviate significantly from expected patterns." },
        { q: "What is irrigation advice?", a: "Irrigation advice tells farmers if it is safe to water crops based on the groundwater condition." }
      ],
      "🖥 Navigation": [
        { q: "How do I go to the Dashboard?", a: "Click here 👉 /dashboard" },
        { q: "How do I access Analytics?", a: "Visit 👉 /analytics to explore groundwater trends." },
        { q: "How do I check Stations?", a: "All station details can be found 👉 /stations." },
        { q: "How do I get Alerts?", a: "Visit 👉 /alerts to see warnings for critical groundwater levels." },
        { q: "How do I change Settings?", a: "Go to 👉 /settings to update preferences." }
      ],
      "🔒 Account & Usage": [
        { q: "Do I need to log in to use this app?", a: "Some basic information is public, but detailed analytics and reports may require logging in." },
        { q: "Can I use this app offline?", a: "No, it requires internet access because it fetches real-time groundwater data. But you can still view till the previously updated data as there is offline sync support." },
        { q: "Can I access the app on mobile?", a: "Yes, GroundBot is mobile-friendly and works on most modern browsers." }
      ],
      "📈 Data & Reports": [
        { q: "Where does the groundwater data come from?", a: "The data comes from DWLR sensors installed in wells and boreholes across monitoring stations. These devices send real-time readings to the central system." },
        { q: "How frequently is the data updated?", a: "Groundwater level readings are updated at regular intervals (e.g., every hour), depending on the station and configuration." },
        { q: "What parameters are measured?", a: "The system records groundwater level (depth in meters) and may include related environmental parameters like rainfall, temperature, and pumping activity if available." },
        { q: "How is the data validated?", a: "Before being shown on dashboards, the raw data is checked for errors, anomalies, and missing points. Advanced filtering ensures the information is reliable." },
        { q: "Can I download reports?", a: "Yes, you can go to the Reports section (/reports) to download groundwater data summaries and trends." },
        { q: "Is historical data available?", a: "Yes, the system stores historical groundwater readings, which are used for trend analysis and forecasting." },
        { q: "What models are used for prediction?", a: "GroundBot uses ARIMA (Auto-Regressive Integrated Moving Average) and Random Forest machine learning models trained on past groundwater time series." },
        { q: "Can I trust the anomaly detection?", a: "The anomaly detection uses statistical thresholds and machine learning to highlight unusual patterns. While highly accurate, it is always best to consult experts for field confirmation." }
      ]
    }
  },

  // Tamil
  ta: {
    sections: {
      "🌍 செயலி அடிப்படை": [
        { q: "இந்த செயலி என்ன செய்கிறது?", a: "GroundBot விவசாயிகளும் அதிகாரிகளும் நிலத்தடி நீரை கண்காணிக்க உதவுகிறது. இது முன்னறிவிப்பு, பாசன ஆலோசனை, அசாதாரணம் கண்டறிதல் மற்றும் டாஷ்போர்டு இணைப்புகளை வழங்குகிறது." },
        { q: "யார் இந்த செயலியை பயன்படுத்தலாம்?", a: "GroundBot விவசாயிகள், அரசு அதிகாரிகள், ஆராய்ச்சியாளர்கள் மற்றும் நீர் வள மேலாளர்கள் ஆகியோருக்காக வடிவமைக்கப்பட்டுள்ளது." }
      ],
      "💧 நிலத்தடி நீர் & சாதனங்கள்": [
        { q: "DWLR என்றால் என்ன?", a: "DWLR (டிஜிட்டல் வாட்டர் லெவல் ரெக்கார்டர்) என்பது கிணறுகளில் பொருத்தப்படும் IoT சாதனம், இது நீர்மட்டங்களை பதிவு செய்து நேரடியாக தரவுகளை அனுப்புகிறது." },
        { q: "நீர்மட்டத் தரவு எவ்வளவு துல்லியமானது?", a: "DWLR கருவிகளில் சேகரிக்கப்பட்ட தரவு, வரலாற்று பதிவுகளுடன் ஒப்பிடப்பட்டு, AI மாதிரிகள் மூலம் சரிபார்க்கப்படுவதால் நம்பகமாக இருக்கும்." }
      ],
      "📊 அம்சங்கள்": [
        { q: "முன்னறிவிப்பு எப்படி வேலை செய்கிறது?", a: "நீர்மட்டத் தரவு அடிப்படையில் ARIMA மற்றும் Random Forest மாதிரிகளைப் பயன்படுத்தி முன்னறிவிப்புகள் உருவாக்கப்படுகின்றன." },
        { q: "அசாதாரணம் கண்டறிதல் என்றால் என்ன?", a: "நீர்மட்டம் வழக்கமான போக்கிலிருந்து விலகினால் அது அசாதாரணமாகக் கருதப்படும்." },
        { q: "பாசன ஆலோசனை என்றால் என்ன?", a: "நீர்மட்டத்தின் அடிப்படையில் விவசாயிகள் பாசனம் செய்வது பாதுகாப்பானதா என்பதை தெரிவிக்கிறது." }
      ],
      "🖥 வழிசெலுத்தல்": [
        { q: "டாஷ்போர்டுக்கு எப்படி செல்லலாம்?", a: "👉 /dashboard இங்கே சொடுக்கவும்." },
        { q: "ஆனலிட்டிக்ஸ் எங்கு பார்க்கலாம்?", a: "👉 /analytics மூலம் நிலத்தடி நீர் போக்குகளை அறியலாம்." },
        { q: "நிலையங்களை எப்படி பார்க்கலாம்?", a: "👉 /stations இல் அனைத்து விவரங்களையும் பார்க்கலாம்." },
        { q: "எச்சரிக்கைகளை எவ்வாறு பெறுவது?", a: "👉 /alerts மூலம் எச்சரிக்கைகளை பார்க்கலாம்." },
        { q: "அமைப்புகளை எங்கே மாற்றலாம்?", a: "👉 /settings இல் விருப்பங்களை மாற்றலாம்." }
      ],
      "🔒 கணக்கு & பயன்பாடு": [
        { q: "உள்நுழைய வேண்டுமா?", a: "அடிப்படை தகவல்கள் பொதுவாகக் கிடைக்கும், ஆனால் விரிவான அறிக்கைகள் மற்றும் பகுப்பாய்வுகளுக்கு உள்நுழைய வேண்டும்." },
        { q: "ஆஃப்லைனில் பயன்படுத்த முடியுமா?", a: "இல்லை, நேரடி தரவுகளை பெற இணையம் தேவை. ஆனால் முன்பு பதிவிறக்கம் செய்த தரவுகளை ஆஃப்லைனில் பார்க்கலாம்." },
        { q: "மொபைலில் பயன்படுத்த முடியுமா?", a: "ஆம், GroundBot மொபைல் நட்பு மற்றும் உலாவிகளில் இயங்கும்." }
      ],
      "📈 தரவு & அறிக்கைகள்": [
        { q: "தரவு எங்கு வருகிறது?", a: "DWLR கருவிகள் மற்றும் நிலத்தடி நீர் கண்காணிப்பு நிலையங்களில் இருந்து." },
        { q: "தரவு எவ்வளவு அடிக்கடி புதுப்பிக்கப்படுகிறது?", a: "சாதன அமைப்புக்கு ஏற்ப, ஒரு மணி நேரத்திற்கு ஒருமுறை." },
        { q: "எந்த அளவுருக்கள் அளக்கப்படுகின்றன?", a: "நீர்மட்டம், மழை, வெப்பநிலை மற்றும் பம்பிங் நடவடிக்கைகள்." },
        { q: "தரவு எவ்வாறு சரிபார்க்கப்படுகிறது?", a: "மூல தரவு பிழைகள், அசாதாரணங்கள், மற்றும் வெற்றிடங்கள் ஆகியவை நீக்கப்பட்டு AI மூலம் சரிபார்க்கப்படும்." },
        { q: "அறிக்கைகளை பதிவிறக்கம் செய்ய முடியுமா?", a: "ஆம், /reports பக்கத்தில் கிடைக்கும்." },
        { q: "வரலாற்று தரவு கிடைக்குமா?", a: "ஆம், நிலத்தடி நீர் முன்னேற்றம் மற்றும் முன்னறிவிப்பு செய்ய பயன்படுத்தப்படுகிறது." },
        { q: "முன்னறிவிப்புக்கு எந்த மாதிரிகள் பயன்படுத்தப்படுகின்றன?", a: "GroundBot ARIMA மற்றும் Random Forest மாதிரிகளைப் பயன்படுத்துகிறது." },
        { q: "அசாதாரண கண்டறிதல் நம்பகமா?", a: "ஆம், புள்ளியியல் மற்றும் AI அடிப்படையிலானது, ஆனால் நில அளவீடு பரிந்துரைக்கப்படுகிறது." }
      ]
    }
  },

   // Hindi
  hi: {
    sections: {
      "🌍 ऐप मूल बातें": [
        { q: "यह ऐप क्या करता है?", a: "GroundBot किसानों और अधिकारियों को भूजल की निगरानी करने में मदद करता है। यह पूर्वानुमान, सिंचाई सलाह, असामान्यता की पहचान और डैशबोर्ड लिंक उपलब्ध कराता है।" },
        { q: "कौन इस ऐप का उपयोग कर सकता है?", a: "GroundBot किसानों, सरकारी अधिकारियों, शोधकर्ताओं और जल प्रबंधन अधिकारियों के लिए डिज़ाइन किया गया है।" }
      ],
      "💧 भूजल और उपकरण": [
        { q: "DWLR क्या है?", a: "DWLR (डिजिटल वाटर लेवल रिकॉर्डर) एक IoT उपकरण है जिसे कुओं में स्थापित किया जाता है। यह वास्तविक समय में जल स्तर रिकॉर्ड करता है और डेटा भेजता है।" },
        { q: "भूजल डेटा कितना सटीक है?", a: "DWLR से प्राप्त डेटा ऐतिहासिक आंकड़ों से मिलान किया जाता है और AI मॉडल से सत्यापित किया जाता है, जिससे यह अत्यधिक विश्वसनीय होता है।" }
      ],
      "📊 विशेषताएं": [
        { q: "पूर्वानुमान कैसे काम करता है?", a: "पूर्वानुमान ARIMA और Random Forest मॉडल द्वारा बनाए जाते हैं जो समय श्रृंखला डेटा पर प्रशिक्षित होते हैं।" },
        { q: "असामान्यता पहचान क्या है?", a: "जब जल स्तर सामान्य पैटर्न से काफी भिन्न होता है तो उसे असामान्यता माना जाता है।" },
        { q: "सिंचाई सलाह क्या है?", a: "सिंचाई सलाह किसानों को यह बताती है कि वर्तमान भूजल स्थिति के आधार पर फसल को पानी देना सुरक्षित है या नहीं।" }
      ],
      "🖥 नेविगेशन": [
        { q: "डैशबोर्ड पर कैसे जाएं?", a: "👉 /dashboard पर क्लिक करें।" },
        { q: "एनालिटिक्स कैसे देखें?", a: "👉 /analytics पर जाकर भूजल रुझान देखें।" },
        { q: "स्टेशनों को कैसे देखें?", a: "👉 /stations पर सभी विवरण उपलब्ध हैं।" },
        { q: "अलर्ट कैसे प्राप्त करें?", a: "👉 /alerts देखें।" },
        { q: "सेटिंग्स कैसे बदलें?", a: "👉 /settings पर जाएं।" }
      ],
      "🔒 खाता और उपयोग": [
        { q: "क्या लॉगिन आवश्यक है?", a: "कुछ बुनियादी जानकारी सभी के लिए उपलब्ध है, लेकिन विस्तृत डेटा और रिपोर्ट के लिए लॉगिन करना आवश्यक है।" },
        { q: "क्या ऐप ऑफलाइन इस्तेमाल किया जा सकता है?", a: "नहीं, क्योंकि यह रीयल-टाइम डेटा लाता है। लेकिन पहले से अपडेट डेटा ऑफलाइन देखा जा सकता है।" },
        { q: "क्या ऐप मोबाइल पर उपलब्ध है?", a: "हाँ, GroundBot मोबाइल-फ्रेंडली है और आधुनिक ब्राउज़रों पर काम करता है।" }
      ],
      "📈 डेटा और रिपोर्ट": [
        { q: "भूजल डेटा कहाँ से आता है?", a: "यह डेटा DWLR सेंसर से आता है जो कुओं और बोरहोल में लगाए जाते हैं।" },
        { q: "डेटा कितनी बार अपडेट होता है?", a: "स्टेशन और कॉन्फ़िगरेशन के अनुसार डेटा प्रति घंटे अपडेट होता है।" },
        { q: "कौन से पैरामीटर मापे जाते हैं?", a: "जल स्तर, वर्षा, तापमान और पंपिंग गतिविधि।" },
        { q: "डेटा की जाँच कैसे की जाती है?", a: "कच्चे डेटा को त्रुटियों, असामान्यताओं और गायब बिंदुओं के लिए जाँचा जाता है और AI से सत्यापित किया जाता है।" },
        { q: "क्या रिपोर्ट डाउनलोड की जा सकती है?", a: "हाँ, /reports से डाउनलोड किया जा सकता है।" },
        { q: "क्या ऐतिहासिक डेटा उपलब्ध है?", a: "हाँ, ट्रेंड एनालिसिस और पूर्वानुमान के लिए ऐतिहासिक डेटा उपलब्ध है।" },
        { q: "कौन से मॉडल उपयोग होते हैं?", a: "GroundBot ARIMA और Random Forest मॉडल का उपयोग करता है।" },
        { q: "क्या असामान्यता पहचान विश्वसनीय है?", a: "हाँ, यह सांख्यिकीय और AI मॉडल पर आधारित है, लेकिन विशेषज्ञ की सलाह जरूरी है।" }
      ]
    }
  },

  // Telugu
  te: {
    sections: {
      "🌍 యాప్ ప్రాథమికాలు": [
        { q: "ఈ యాప్ ఏమి చేస్తుంది?", a: "GroundBot రైతులు మరియు అధికారులకు భూగర్భజలాన్ని పర్యవేక్షించడంలో సహాయం చేస్తుంది. ఇది అంచనాలు, సాగు సలహాలు, అసాధారణ గుర్తింపు మరియు డాష్‌బోర్డ్ లింకులు ఇస్తుంది." },
        { q: "ఎవరు ఉపయోగించవచ్చు?", a: "రైతులు, ప్రభుత్వ అధికారులు, పరిశోధకులు మరియు నీటి నిర్వాహకులు ఉపయోగించవచ్చు." }
      ],
      "💧 భూగర్భజలం & పరికరాలు": [
        { q: "DWLR అంటే ఏమిటి?", a: "DWLR (డిజిటల్ వాటర్ లెవల్ రికార్డర్) అనేది బావుల్లో అమర్చే IoT పరికరం, ఇది నీటి మట్టాన్ని రికార్డ్ చేసి, రియల్-టైమ్ డేటాను పంపుతుంది." },
        { q: "డేటా ఎంత ఖచ్చితమైనది?", a: "DWLR నుండి వచ్చిన డేటా చరిత్రాత్మక డేటాతో సరిపోల్చి, AI మోడల్స్ ద్వారా ధృవీకరించబడుతుంది." }
      ],
      "📊 లక్షణాలు": [
        { q: "అంచనాలు ఎలా పనిచేస్తాయి?", a: "ARIMA మరియు Random Forest మోడల్స్ ఉపయోగించి భూగర్భజల స్థాయిలపై ముందస్తు అంచనాలు వేస్తుంది." },
        { q: "అసాధారణ గుర్తింపు అంటే ఏమిటి?", a: "జలస్థాయి సాధారణ నమూనాకు విరుద్ధంగా ఉన్నప్పుడు అది అసాధారణంగా పరిగణించబడుతుంది." },
        { q: "సాగు సలహా అంటే ఏమిటి?", a: "ప్రస్తుత జలస్థాయి ఆధారంగా రైతులకు నీరు ఇవ్వడం సురక్షితమా అని తెలియజేస్తుంది." }
      ],
      "🖥 నావిగేషన్": [
        { q: "డాష్‌బోర్డ్ ఎలా చూడాలి?", a: "👉 /dashboard" },
        { q: "అనలిటిక్స్ ఎలా చూడాలి?", a: "👉 /analytics" },
        { q: "స్టేషన్లు ఎలా చూడాలి?", a: "👉 /stations" },
        { q: "అలర్ట్‌లు ఎలా పొందాలి?", a: "👉 /alerts" },
        { q: "సెట్టింగ్‌లు ఎలా మార్చాలి?", a: "👉 /settings" }
      ],
      "🔒 ఖాతా & వినియోగం": [
        { q: "లాగిన్ అవసరమా?", a: "కొన్ని ప్రాథమిక సమాచారం అందరికీ అందుబాటులో ఉంటుంది, కానీ పూర్తి వివరాల కోసం లాగిన్ అవసరం." },
        { q: "ఆఫ్‌లైన్‌లో వాడవచ్చా?", a: "లేదు, ఇది రియల్-టైమ్ డేటాను పొందడానికి ఇంటర్నెట్ అవసరం. కానీ పాత డేటా ఆఫ్‌లైన్‌లో అందుబాటులో ఉంటుంది." },
        { q: "మొబైల్‌లో వాడవచ్చా?", a: "అవును, GroundBot మొబైల్-ఫ్రెండ్లీ." }
      ],
      "📈 డేటా & నివేదికలు": [
        { q: "డేటా ఎక్కడి నుండి వస్తుంది?", a: "DWLR సెన్సార్ల నుండి." },
        { q: "డేటా ఎంత తరచుగా అప్‌డేట్ అవుతుంది?", a: "ప్రతి గంటకొకసారి." },
        { q: "ఏ పారామీటర్లు కొలుస్తారు?", a: "జలస్థాయి, వర్షపాతం, ఉష్ణోగ్రత, పంపింగ్ కార్యకలాపాలు." },
        { q: "డేటా ఎలా ధృవీకరించబడుతుంది?", a: "AI మోడల్స్ మరియు ఫిల్టరింగ్ ఉపయోగించి." },
        { q: "నివేదికలు డౌన్‌లోడ్ చేయవచ్చా?", a: "అవును, /reports లో అందుబాటులో ఉంటాయి." },
        { q: "చరిత్రాత్మక డేటా ఉందా?", a: "అవును, విశ్లేషణ మరియు అంచనాలకు ఉపయోగిస్తారు." },
        { q: "ఎలాంటి మోడల్స్ వాడతారు?", a: "ARIMA మరియు Random Forest మోడల్స్." },
        { q: "అసాధారణ గుర్తింపు నమ్మదగినదా?", a: "అవును, కానీ నిపుణుల సలహా అవసరం." }
      ]
    }
  },

  // Kannada
  kn: {
    sections: {
      "🌍 ಅಪ್ಲಿಕೇಶನ್ ಮೂಲಭೂತಗಳು": [
        { q: "ಈ ಅಪ್ಲಿಕೇಶನ್ ಏನು ಮಾಡುತ್ತದೆ?", a: "GroundBot ರೈತರು ಮತ್ತು ಅಧಿಕಾರಿಗಳಿಗೆ ಭೂಗರ್ಭ ಜಲವನ್ನು ನಿಗಾವಹಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಇದು ಮುನ್ಸೂಚನೆ, ನೀರಾವರಿ ಸಲಹೆ, ಅಸಾಮಾನ್ಯ ಪತ್ತೆ ಮತ್ತು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಲಿಂಕ್‌ಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ." },
        { q: "ಯಾರು ಬಳಸಬಹುದು?", a: "ರೈತರು, ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಗಳು, ಸಂಶೋಧಕರು ಮತ್ತು ನೀರಿನ ನಿರ್ವಾಹಕರು ಬಳಸಬಹುದು." }
      ],
      "💧 ಭೂಗರ್ಭ ಜಲ & ಸಾಧನಗಳು": [
        { q: "DWLR ಎಂದರೇನು?", a: "DWLR (ಡಿಜಿಟಲ್ ವಾಟರ್ ಲೆವೆಲ್ ರೆಕಾರ್ಡರ್) ಒಂದು IoT ಸಾಧನವಾಗಿದ್ದು, ಬಾವಿಯಲ್ಲಿ ಅಳವಡಿಸಲಾಗುತ್ತದೆ. ಇದು ನೀರಿನ ಮಟ್ಟವನ್ನು ದಾಖಲಿಸಿ ರಿಯಲ್-ಟೈಮ್ ಡೇಟಾ ಕಳುಹಿಸುತ್ತದೆ." },
        { q: "ಡೇಟಾ ಎಷ್ಟು ಖಚಿತ?", a: "DWLR ಡೇಟಾವನ್ನು ಇತಿಹಾಸದೊಂದಿಗೆ ಹೋಲಿಸಿ AI ಮಾದರಿಗಳಿಂದ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ." }
      ],
      "📊 ವೈಶಿಷ್ಟ್ಯಗಳು": [
        { q: "ಮುನ್ಸೂಚನೆ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?", a: "ARIMA ಮತ್ತು Random Forest ಮಾದರಿಗಳನ್ನು ಬಳಸಿ." },
        { q: "ಅಸಾಮಾನ್ಯ ಪತ್ತೆ ಎಂದರೇನು?", a: "ನೀರಿನ ಮಟ್ಟ ಸಾಮಾನ್ಯ ಮಾದರಿಯಿಂದ ಹೆಚ್ಚು ಭಿನ್ನವಾಗಿದ್ದರೆ ಅದನ್ನು ಅಸಾಮಾನ್ಯ ಎಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ." },
        { q: "ನೀರಾವರಿ ಸಲಹೆ ಎಂದರೇನು?", a: "ಪ್ರಸ್ತುತ ನೀರಿನ ಮಟ್ಟ ಆಧರಿಸಿ ನೀರಾವರಿ ಸುರಕ್ಷಿತವೇ ಎಂದು ತಿಳಿಸುತ್ತದೆ." }
      ],
      "🖥 ನಾವಿಗೇಶನ್": [
        { q: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಹೇಗೆ ಹೋಗುವುದು?", a: "👉 /dashboard" },
        { q: "Analytics ಹೇಗೆ ನೋಡುವುದು?", a: "👉 /analytics" },
        { q: "ಸ್ಟೇಷನ್‌ಗಳನ್ನು ಹೇಗೆ ನೋಡಬಹುದು?", a: "👉 /stations" },
        { q: "ಎಚ್ಚರಿಕೆಗಳನ್ನು ಹೇಗೆ ಪಡೆಯಬಹುದು?", a: "👉 /alerts" },
        { q: "ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಹೇಗೆ ಬದಲಾಯಿಸಬಹುದು?", a: "👉 /settings" }
      ],
      "🔒 ಖಾತೆ & ಬಳಕೆ": [
        { q: "ಲಾಗಿನ್ ಬೇಕೇ?", a: "ಮೂಲ ಮಾಹಿತಿ ಸಾರ್ವಜನಿಕ, ಆದರೆ ಸಂಪೂರ್ಣ ವರದಿ ಲಾಗಿನ್ ನಂತರ ಮಾತ್ರ ಲಭ್ಯ." },
        { q: "ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಬಳಸಬಹುದೇ?", a: "ಇಲ್ಲ, ಆದರೆ ಹಳೆಯ ಡೇಟಾ ಆಫ್‌ಲೈನ್ ಲಭ್ಯ." },
        { q: "ಮೊಬೈಲ್‌ನಲ್ಲಿ ಬಳಸಬಹುದೇ?", a: "ಹೌದು, GroundBot ಮೊಬೈಲ್ ಸ್ನೇಹಿ." }
      ],
      "📈 ಡೇಟಾ & ವರದಿಗಳು": [
        { q: "ಡೇಟಾ ಎಲ್ಲಿಂದ ಬರುತ್ತದೆ?", a: "DWLR ಸೆನ್ಸಾರ್‌ಗಳಿಂದ." },
        { q: "ಡೇಟಾ ಎಷ್ಟು ಬಾರಿ ನವೀಕರಿಸಲಾಗುತ್ತದೆ?", a: "ಪ್ರತಿ ಗಂಟೆಗೆ." },
        { q: "ಯಾವ ಪರಿಮಾಣಗಳನ್ನು ಅಳೆಯಲಾಗುತ್ತದೆ?", a: "ನೀರಿನ ಮಟ್ಟ, ಮಳೆ, ತಾಪಮಾನ." },
        { q: "ಡೇಟಾವನ್ನು ಹೇಗೆ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ?", a: "AI ಫಿಲ್ಟರಿಂಗ್ ಬಳಸಿ." },
        { q: "ವರದಿಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದೇ?", a: "ಹೌದು, /reports ನಲ್ಲಿ ಲಭ್ಯ." },
        { q: "ಇತಿಹಾಸದ ಡೇಟಾ ಇದೆಯೇ?", a: "ಹೌದು, ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಮುನ್ಸೂಚನೆಗೆ ಬಳಸಲಾಗುತ್ತದೆ." },
        { q: "ಯಾವ ಮಾದರಿಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ?", a: "ARIMA ಮತ್ತು Random Forest." },
        { q: "ಅಸಾಮಾನ್ಯ ಪತ್ತೆ ನಂಬಿಕಸ್ತವೇ?", a: "ಹೌದು, ಆದರೆ ತಜ್ಞರ ಸಲಹೆ ಅಗತ್ಯವಿದೆ." }
      ]
    }
  },

  // Malayalam
  ml: {
    sections: {
      "🌍 ആപ്പ് അടിസ്ഥാനങ്ങൾ": [
        { q: "ഈ ആപ്പ് എന്താണ് ചെയ്യുന്നത്?", a: "GroundBot കർഷകരെയും അധികാരികളെയും ഭൂഗർഭജലം നിരീക്ഷിക്കാൻ സഹായിക്കുന്നു. പ്രവചനം, ജലസേചന നിർദേശങ്ങൾ, അസാധാരണ കണ്ടെത്തൽ, ഡാഷ്ബോർഡ് ലിങ്കുകൾ എന്നിവ നൽകുന്നു." },
        { q: "ആർക്ക് ഉപയോഗിക്കാം?", a: "കർഷകർ, സർക്കാർ ഉദ്യോഗസ്ഥർ, ഗവേഷകർ, ജല വിഭവ മാനേജർമാർക്ക്." }
      ],
      "💧 ഭൂഗർഭജലം & ഉപകരണങ്ങൾ": [
        { q: "DWLR എന്താണ്?", a: "DWLR (ഡിജിറ്റൽ വാട്ടർ ലെവൽ റെക്കോർഡർ) കിണറുകളിൽ സ്ഥാപിക്കുന്ന IoT ഉപകരണം. ഇത് ജലനിരപ്പ് രേഖപ്പെടുത്തി റിയൽ-ടൈം ഡാറ്റ അയയ്ക്കുന്നു." },
        { q: "ഡാറ്റ എത്ര വിശ്വസനീയമാണ്?", a: "DWLR ഡാറ്റ ചരിത്ര ഡാറ്റയുമായി താരതമ്യം ചെയ്ത് AI മോഡലുകൾ ഉപയോഗിച്ച് പരിശോദിക്കുന്നു." }
      ],
      "📊 സവിശേഷതകൾ": [
        { q: "പ്രവചനങ്ങൾ എങ്ങനെ ഉണ്ടാക്കുന്നു?", a: "ARIMA, Random Forest മോഡലുകൾ ഉപയോഗിക്കുന്നു." },
        { q: "അസാധാരണ കണ്ടെത്തൽ എന്താണ്?", a: "ജലനിരപ്പ് സാധാരണ മാതൃകയിൽ നിന്ന് വ്യത്യാസപ്പെടുമ്പോൾ." },
        { q: "ജലസേചന നിർദേശം എന്താണ്?", a: "ഇപ്പോൾ ജലനിരപ്പ് അടിസ്ഥാനമാക്കി കൃഷിക്ക് വെള്ളം നൽകുന്നത് സുരക്ഷിതമാണോ എന്ന്." }
      ],
      "🖥 നാവിഗേഷൻ": [
        { q: "ഡാഷ്ബോർഡിലേക്ക് എങ്ങനെ പോകാം?", a: "👉 /dashboard" },
        { q: "അനലിറ്റിക്സ് എങ്ങനെ കാണാം?", a: "👉 /analytics" },
        { q: "സ്റ്റേഷനുകൾ എങ്ങനെ കാണാം?", a: "👉 /stations" },
        { q: "അലർട്ടുകൾ എങ്ങനെ ലഭിക്കും?", a: "👉 /alerts" },
        { q: "സെറ്റിംഗ്സ് എങ്ങനെ മാറ്റാം?", a: "👉 /settings" }
      ],
      "🔒 അക്കൗണ്ട് & ഉപയോഗം": [
        { q: "ലോഗിൻ വേണോ?", a: "അടിസ്ഥാന വിവരങ്ങൾ പൊതുവായതാണ്, പക്ഷേ വിശദമായ റിപ്പോർട്ടുകൾക്ക് ലോഗിൻ വേണം." },
        { q: "ഓഫ്‌ലൈൻ ഉപയോഗിക്കാമോ?", a: "ഇല്ല, പക്ഷേ പഴയ ഡാറ്റ ഓഫ്‌ലൈൻ ലഭ്യമാണ്." },
        { q: "മൊബൈലിൽ ഉപയോഗിക്കാമോ?", a: "അതെ, GroundBot മൊബൈൽ സൗഹൃദമാണ്." }
      ],
      "📈 ഡാറ്റ & റിപ്പോർട്ടുകൾ": [
        { q: "ഡാറ്റ എവിടെ നിന്നാണ് വരുന്നത്?", a: "DWLR സെൻസറുകളിൽ നിന്ന്." },
        { q: "ഡാറ്റ എത്ര തവണ അപ്‌ഡേറ്റ് ചെയ്യും?", a: "ഓരോ മണിക്കൂറിലും." },
        { q: "എന്ത് പാരാമീറ്ററുകൾ അളക്കുന്നു?", a: "ജലനിരപ്പ്, മഴ, താപനില." },
        { q: "ഡാറ്റ എങ്ങനെ പരിശോധിക്കുന്നു?", a: "AI ഫിൽട്ടറിംഗ് ഉപയോഗിച്ച്." },
        { q: "റിപ്പോർട്ടുകൾ ഡൗൺലോഡ് ചെയ്യാമോ?", a: "അതെ, /reports." },
        { q: "ചരിത്ര ഡാറ്റ ഉണ്ടോ?", a: "അതെ, പ്രവണതയും പ്രവചനത്തിനും." },
        { q: "ഏത് മോഡലുകൾ ഉപയോഗിക്കുന്നു?", a: "ARIMA, Random Forest." },
        { q: "അസാധാരണ കണ്ടെത്തൽ വിശ്വസനീയമാണോ?", a: "അതെ, പക്ഷേ വിദഗ്ധരുടെ ഉപദേശം ആവശ്യമാണ്." }
      ]
    }
  }

};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("chat");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [helpLang, setHelpLang] = useState("en");
  const endRef = useRef(null);

  useEffect(() => {
    if (open && tab === "chat") {
      setMessages([
        { id: 1, from: "bot", html: "👋 Hello and welcome!" },
        { id: 2, from: "bot", html: "I’m <strong>GroundBot</strong>, your virtual assistant." },
        { id: 3, from: "bot", html: "I can help you with <strong>irrigation</strong>, <strong>forecasts</strong>, and <strong>anomaly detection</strong>." },
        { id: 4, from: "bot", html: "How may I assist you today?" }
      ]);
    } else if (!open) {
      setMessages([]);
    }
  }, [open, tab]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(e, customText = null) {
    if (e) e.preventDefault();
    const text = (customText || input).trim();
    if (!text) return;
    const userMsg = { id: Date.now(), from: "user", text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    try {
      const res = await fetch(`${API}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });
      const data = await res.json();
      const botMsg = { id: Date.now() + 1, from: "bot", html: data.reply || "Sorry, something went wrong." };
      setMessages(prev => [...prev, botMsg]);
    } catch {
      setMessages(prev => [...prev, { id: Date.now() + 2, from: "bot", html: "Server not reachable. Start backend first." }]);
    }
  }

  const samplePrompts = ["What is the forecast", "Is it safe to irrigate today", "Are there anomalies"];

  return (
    <div className="chat-widget">
      {!open ? (
        <button className="chat-toggle" onClick={() => setOpen(true)}>
          <span className="chat-droplet">💧</span>
          <span className="chat-label">GroundBot</span>
        </button>
      ) : (
        <div className="chat-window">
          <div className="chat-header">
            <div className="header-left">
              <span className="chat-droplet">💧</span>
              <strong>GroundBot</strong>
            </div>
            <div className="header-tabs">
              <button className={tab === "chat" ? "active" : ""} onClick={() => setTab("chat")}>Chat</button>
              <button className={tab === "help" ? "active" : ""} onClick={() => setTab("help")}>Help</button>
            </div>
            <button className="close-btn" onClick={() => setOpen(false)}>✖</button>
          </div>

          {tab === "chat" ? (
            <>
              <div className="chat-body">
                {messages.map(m =>
                  m.from === "user" ? (
                    <div key={m.id} className="chat-message user">
                      <div className="bubble user-bubble">{m.text}</div>
                    </div>
                  ) : (
                    <div key={m.id} className="chat-message bot">
                      <div className="bubble bot-bubble" dangerouslySetInnerHTML={{ __html: m.html }} />
                    </div>
                  )
                )}

                {/* ✅ FIXED: Prompts show until first user message */}
                {!messages.some(m => m.from === "user") && (
                  <div className="sample-prompts">
                    <p style={{ fontSize: "13px", color: "#aaa", marginBottom: "6px" }}>💡 Try asking these:</p>
                    {samplePrompts.map((p, i) => (
                      <button key={i} className="sample-btn" onClick={() => sendMessage(null, p)}>{p}</button>
                    ))}
                  </div>
                )}

                <div ref={endRef} />
              </div>

              <form className="chat-footer" onSubmit={sendMessage}>
                <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder="Type a message..." />
                <button type="submit">Send</button>
              </form>
            </>
          ) : (
            <div className="help-body">
              <div style={{ marginBottom: "12px" }}>
                <label style={{ color: "#fff", fontSize: "13px", marginRight: "8px" }}>Select Language:</label>
                <select value={helpLang} onChange={e => setHelpLang(e.target.value)} style={{ padding: "4px 8px", borderRadius: "6px" }}>
                  <option value="en">English</option>
                  <option value="ta">தமிழ்</option>
                  <option value="hi">हिन्दी</option>
                  <option value="te">తెలుగు</option>
                  <option value="kn">ಕನ್ನಡ</option>
                  <option value="ml">മലയാളം</option>
                </select>
              </div>

              {Object.entries(translations[helpLang]?.sections || {}).map(([title, items]) => (
                <div key={title} className="help-section">
                  <h4>{title}</h4>
                  {items.map((faq, idx) => (
                    <div key={idx} className="faq-item">
                      <p className="faq-q"><strong>{faq.q}</strong></p>
                      <p className="faq-a">{faq.a}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}