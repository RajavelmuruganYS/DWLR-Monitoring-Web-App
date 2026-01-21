// backend/index.js (UPDATED with Hinglish/Manglish/Kanglish/Teluglish ✅)

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
const PORT = 5000;

// ---------- LOAD FALLBACK ----------
const samplePath = path.join(__dirname, "sampleoutput.json");
let sample = { arima_forecast: "N/A", rf_prediction: "N/A" };
try {
  const raw = fs.readFileSync(samplePath, "utf8");
  sample = JSON.parse(raw);
  console.log("Loaded sampleoutput.json");
} catch (e) {
  console.warn("sampleoutput.json not found — using fallback values");
}

// ---------- TOKENS ----------
const tanglishTokens = [
  "sollu","solu","enna","epdi","epidi","kudu","kudunga","neer","thanni","thani",
  "iruka","irukka","panna","panlama","panalama","aagiruka","aayiruka",
  "inaiku","iniku","innaiku",
  // forecast tanglish
  "forecast sollu","forecast solu","forecast kudu","forecast enna","enna forecast",
  "forecast enna sollu","forecast enna kudu","forecast enna sollunga","forecast enna kudunga",
  "water epdi iruku","water epdi irruku","neer epdi iruku","thanni epdi iruku","thani epdi iruku",
  // irrigation tanglish
  "irrigation panlama","irrigation panalama","irrigate panlama","irrigate panalama",
  "neer kuduka","thanni irruka","thanni kudunga","thani irruka",
  "pasanam panlama","pasanam panalama","pasanam panna mudiyuma",
  // ✅ irrigation safety checks
  "water level safe ah","neer safe ah","thanni safe ah","thani safe ah","water safe ah",
  "water level safe ah iruka","water safe ah iruka","neer safe ah iruka","thanni safe ah iruka","thani safe ah iruka",
  // anomalies tanglish
  "anomali","anomali iruka","anomali irruka","anomali irukka",
  "anomali sollu","anomali kudu","anomali enna","anomali kaatu",
  "pirachinai","pirachinai iruka","pirachinai irruka","pirachinai irukka",
  "problem iruka","problem irruka","problem irukka"
];

const englishForecastTokens = ["forecast","predict","prediction","predictor","give forecast","show forecast"];
const englishIrrTokens = ["irrigate","irrigation","farming","safe to irrigate","can i irrigate","give irrigation","show irrigation"];
const englishAnomTokens = [
  "anomaly","anomalies","show anomaly","show anomalies","give anomaly","give anomalies",
  "detect anomaly","detect anomalies","any anomaly","any anomalies"
];

// ---------- MULTILINGUAL TOKENS ----------
const nativeTokens = {
  ta: {
    forecast:["முன்னறிவு"],
    irrigation:["பாசனம்","நீர்"],
    anomalies:["அசாதாரணம்","பிரச்சனை"],
    greetings:["வணக்கம்","ஹலோ"],
    thanks:["நன்றி","nandri"],
    bol:["solu","sollu"]
  },
  hi: {
    forecast:["पूर्वानुमान"],
    irrigation:["सिंचाई","पानी"],
    anomalies:["असामान्यता","समस्या"],
    greetings:["नमस्ते","हाय"],
    thanks:["धन्यवाद","danyavad","dhanyavad","shukriya"],
    bol:["bol","बोल"]
  },
  te: {
    forecast:["అంచనా"],
    irrigation:["నీరు","పంట"],
    anomalies:["అసాధారణం","సమస్య"],
    greetings:["నమస్కారం"],
    thanks:["ధన్యవాదాలు"],
    bol:["cheppu","చెప్పు"]
  },
  kn: {
    forecast:["ಅಂದಾಜು"],
    irrigation:["ನೀರು","ನೀರಾವರಿ"],
    anomalies:["ಅಸಾಮಾನ್ಯತೆ","ಸಮಸ್ಯೆ"],
    greetings:["ನಮಸ್ಕಾರ"],
    thanks:["ಧನ್ಯವಾದಗಳು"],
    bol:["helu","ಹೇಳು"]
  },
  ml: {
    forecast:["പ്രവചനം"],
    irrigation:["വെള്ളം","ജലസേചനം"],
    anomalies:["അസാധാരണത","പ്രശ്നം"],
    greetings:["ഹലോ"],
    thanks:["നന്ദി"],
    bol:["parayu","പറയു"]
  }
};

const greetingsTokens = ["hello","hi","hey","vanakkam","namaste","ஹலோ","வணக்கம்","ನಮಸ್ಕಾರ","హలో","ഹലോ"];
const thanksTokens = [
  "thank you","thanks","thankyou",
  "nandri","nandri da","nandri bro","nandri pa",
  "thank you da","thank you bro","thank you pa",
  "thanks da","thanks bro","thanks pa",
  "seri da thank you","seri da thanks","seri bro thank you","seri bro thanks","seri pa thank you","seri pa thanks",
  "dhanyavad","danyavad","shukriya",
  "ధన్యవాదాలు","ಧನ್ಯವಾದಗಳು","നന്ദി"
];

// ---------- HELPERS ----------
function detectForcedLang(text) {
  const t = text.toLowerCase();
  const map = [
    { code:"ta", tokens:["in tamil","tamil","தமிழ்"] },
    { code:"hi", tokens:["in hindi","hindi","हिंदी"] },
    { code:"te", tokens:["in telugu","telugu","తెలుగు"] },
    { code:"kn", tokens:["in kannada","kannada","ಕನ್ನಡ"] },
    { code:"ml", tokens:["in malayalam","malayalam","മലയാളം"] },
    { code:"en", tokens:["in english","english"] }
  ];
  for (const m of map) if (m.tokens.some(tok=>t.includes(tok))) return m.code;
  return null;
}
function detectScriptLang(text){
  if (/[\u0B80-\u0BFF]/.test(text)) return "ta";
  if (/[\u0900-\u097F]/.test(text)) return "hi";
  if (/[\u0C00-\u0C7F]/.test(text)) return "te";
  if (/[\u0C80-\u0CFF]/.test(text)) return "kn";
  if (/[\u0D00-\u0D7F]/.test(text)) return "ml";
  return null;
}
function includesAny(text,arr){return arr.some(k=>text.includes(k.toLowerCase()));}

// ---------- INTENT + LANGUAGE ----------
function detectIntentAndLang(text){
  const t=text.toLowerCase();

  // ✅ NEW RULE 1: "are there anomalies" → force English anomalies
  if (t.includes("are there anomalies")) {
    return { intent:"anomalies", lang:"en", forceEnglish:true };
  }

  // ✅ NEW RULE 2: "what is the water level" → treat as forecast in English
  if (t.includes("what is the water level today") || t.includes("what is the water level")) {
    return { intent:"forecast", lang:"en", forceEnglish:true };
  }

  // ✅ forecast sollu etc → Tanglish
  if (t.includes("forecast sollu") || t.includes("forecast solu") || t.includes("forecast kudu") || t.includes("forecast enna")) {
    return { intent:"forecast", variant:"tanglish" };
  }

  // ✅ anomalies show/give → English forced
  if (
    (t.includes("show anomalies") || t.includes("show anomaly") ||
     t.includes("give anomalies") || t.includes("give anomaly")) &&
    !t.includes("in tamil") && !t.includes("in hindi") && !t.includes("in telugu") &&
    !t.includes("in kannada") && !t.includes("in malayalam")
  ) {
    return { intent:"anomalies", lang:"en", forceEnglish:true };
  }

  // ✅ thanks da/bro/pa → Tanglish
  if (
    t.includes("thank you da") || t.includes("thanks da") || t.includes("seri da thank you") || t.includes("seri da thanks") || t.includes("nandri da") ||
    t.includes("thank you bro") || t.includes("thanks bro") || t.includes("seri bro thank you") || t.includes("seri bro thanks") || t.includes("nandri bro") ||
    t.includes("thank you pa") || t.includes("thanks pa") || t.includes("seri pa thank you") || t.includes("seri pa thanks") || t.includes("nandri pa")
  ) {
    if (t.includes("bro")) return {intent:"thanks", variant:"tanglish", suffix:"bro"};
    if (t.includes("pa")) return {intent:"thanks", variant:"tanglish", suffix:"pa"};
    return {intent:"thanks", variant:"tanglish", suffix:"da"};
  }

  // ✅ Hinglish/Manglish/Kanglish/Teluglish via bol/solu/helu/cheppu/parayu
  for (const [lang,sets] of Object.entries(nativeTokens)){
    if (includesAny(t,sets.bol)) {
      if (t.includes("forecast")) return {intent:"forecast",variant:"roman",lang};
      if (t.includes("irrigation")) return {intent:"irrigation",variant:"roman",lang};
      if (t.includes("anomaly") || t.includes("anomalies")) return {intent:"anomalies",variant:"roman",lang};
    }
  }

  // Native tokens
  for (const [lang,sets] of Object.entries(nativeTokens)){
    if (includesAny(t,sets.anomalies)) return {intent:"anomalies",lang};
    if (includesAny(t,sets.forecast)) return {intent:"forecast",lang};
    if (includesAny(t,sets.irrigation)) return {intent:"irrigation",lang};
    if (includesAny(t,sets.greetings)) return {intent:"greeting",lang};
    if (includesAny(t,sets.thanks)) return {intent:"thanks",lang};
  }

  // ✅ Tanglish
  if (includesAny(t,tanglishTokens)){
    if (includesAny(t,["inaiku","iniku","innaiku"]) && includesAny(t,["panlama","panalama","irrigate","irrigation"])) {
      return {intent:"irrigation",variant:"tanglish"};
    }
    if (includesAny(t,["water level safe ah","water safe ah","neer safe ah","thanni safe ah","thani safe ah",
                      "water level safe ah iruka","water safe ah iruka","neer safe ah iruka","thanni safe ah iruka","thani safe ah iruka"])) {
      return {intent:"irrigation",variant:"tanglish"};
    }
    if (includesAny(t,["irrigation panlama","irrigation panalama","irrigate panlama","irrigate panalama","pasanam"])) {
      return {intent:"irrigation",variant:"tanglish"};
    }
    if (includesAny(t,["anomali","pirachinai","problem"])) return {intent:"anomalies",variant:"tanglish"};
  }

  // English fallback
  if (includesAny(t,englishAnomTokens)) return {intent:"anomalies"};
  if (includesAny(t,englishForecastTokens)) return {intent:"forecast"};
  if (includesAny(t,englishIrrTokens)) return {intent:"irrigation"};

  if (includesAny(t,greetingsTokens)) return {intent:"greeting"};
  if (includesAny(t,thanksTokens)) return {intent:"thanks"};

  return null;
}

// ---------- REPLIES ----------
function englishReply(type){
  const a=sample.arima_forecast, r=sample.rf_prediction;
  if(type==="forecast") return {primary:`Forecast Update\n- ARIMA = ${a} m\n- RF = ${r} m\nGroundwater level is stable.\nRecharge improving after recent rainfall.`};
  if(type==="irrigation") return {primary:"Irrigation advice: Groundwater level is stable. It is safe for farming."};
  if(type==="anomalies") return {primary:"No anomalies detected in groundwater levels (based on fallback data)."}; 
  if(type==="greeting") return {primary:"Hello and Welcome. Please ask about irrigation, forecasts, or anomalies so I can help you."};
  if(type==="thanks") return {primary:"Thank you for your queries. Is there anything else I can help you with?"};
  return {primary:"Please ask about irrigation, forecasts, or anomalies."};
}

function tanglishReply(type,suffix="da"){
  const a=sample.arima_forecast, r=sample.rf_prediction;
  if(type==="forecast") return {primary:`Forecast Update\n- ARIMA = ${a} m\n- RF = ${r} m\nNeer nilamai stable ah iruku.\nMazhai kapram recharge improve aagirathu.`};
  if(type==="irrigation") return {primary:"Irrigation advice: Neer nilamai stable ah iruku. Farming-ku safe."};
  if(type==="anomalies") return {primary:"Groundwater level-la yedhum abnormality illa (fallback data)."}; 
  if(type==="greeting") return {primary:"Hello da! Pasanam, forecast illa anomalies pathi kekalaam."};
  if(type==="thanks") return {primary:`Nandri ${suffix}. Vera help venuma?`};
  return {primary:`Thanks ${suffix}. Please ask about irrigation, forecast, or anomalies.`};
}

// ✅ Hinglish / Teluglish / Kanglish / Manglish replies
function romanReply(lang,type){
  const a=sample.arima_forecast, r=sample.rf_prediction;
  const map={
    hi:{
      forecast: `Forecast Update\n- ARIMA = ${a} m\n- RF = ${r} m\nPaani level stable hai.\nBarish ke baad recharge improve ho raha hai.`,
      irrigation: "Irrigation advice: Paani level stable hai. Farming ke liye safe hai.",
      anomalies: "Groundwater level mein koi problem nahi (fallback data ke hisaab se).",
      greeting: "Namaste! Aap irrigation, forecast ya anomalies ke baare mein puch sakte ho.",
      thanks: "Shukriya! Aur madad chahiye kya?"
    },
    te:{
      forecast: `Forecast Update\n- ARIMA = ${a} m\n- RF = ${r} m\nNeeru level stable ga undi.\nVarsham tarvata recharge improve avtundi.`,
      irrigation: "Irrigation advice: Neeru level stable undi. Farming ki safe.",
      anomalies: "Neeru level lo emi abnormality ledu (fallback data).",
      greeting: "Namaskaram! Irrigation, forecast leda anomalies gurinchi adagalanu.",
      thanks: "Danyavadalu! Inka help kavala?"
    },
    kn:{
      forecast: `Forecast Update\n- ARIMA = ${a} m\n- RF = ${r} m\nNeeru level stable ide.\nMale aayitu recharge improve agide.`,
      irrigation: "Irrigation advice: Neeru level stable ide. Krushi ge safe ide.",
      anomalies: "Groundwater level nalli yenu abnormality illa (fallback data).",
      greeting: "Namaskara! Irrigation, forecast atwa anomalies bagge kelabahudu.",
      thanks: "Dhanyavadagalu! Innu help beka?"
    },
    ml:{
      forecast: `Forecast Update\n- ARIMA = ${a} m\n- RF = ${r} m\nVellam level stable aanu.\nMazhaykku shesham recharge improve aayi.`,
      irrigation: "Irrigation advice: Vellam level stable aanu. Krishi nu safe aanu.",
      anomalies: "Groundwater level il oru abnormality um illa (fallback data).",
      greeting: "Namaskaram! Irrigation, forecast allenkil anomalies kurichu chodikkam.",
      thanks: "Nanni! Vere enthenkilum sahayam venam?"
    }
  };
  return {primary:map[lang] && map[lang][type] ? map[lang][type] : englishReply(type).primary};
}

function localizedReply(lang,type){
  const a=sample.arima_forecast, r=sample.rf_prediction;
  const map={
    ta:{
      forecast: `முன்னறிவிப்பு\n- ARIMA = ${a} மீ\n- RF = ${r} மீ\nநீர்மட்டம் நிலையாக உள்ளது.\nமழைக்குப் பிறகு மீள் சார்ஜ் மேம்பட்டு வருகிறது.`,
      irrigation: "பாசன ஆலோசனை: நீர் நிலைமை நிலையாக உள்ளது. விவசாயத்திற்கு பாதுகாப்பானது.",
      anomalies: "நிலத்தடி நீர் நிலைமையில் எந்தவித அசாதாரணமும் இல்லை (fallback தரவின் அடிப்படையில்).",
      greeting: "வணக்கம்! பாசனம், முன்னறிவு அல்லது அசாதாரணங்கள் பற்றி கேளுங்கள்.",
      thanks: "நன்றி. மேலும் உதவி தேவைப்படுகிறதா?"
    },
    hi:{
      forecast: `पूर्वानुमान\n- ARIMA = ${a} मी\n- RF = ${r} मी\nजल स्तर स्थिर है।\nहाल की वर्षा के बाद पुनर्भरण में सुधार हो रहा है।`,
      irrigation: "सिंचाई सलाह: जल स्तर स्थिर है। खेती के लिए सुरक्षित है।",
      anomalies: "भूजल स्तरों में कोई असामान्यता नहीं मिली (fallback डेटा पर आधारित)।",
      greeting: "नमस्ते! कृपया सिंचाई, पूर्वानुमान या असामान्यताओं के बारे में पूछें।",
      thanks: "धन्यवाद। क्या आपको और किसी मदद की आवश्यकता है?"
    },
    te:{
      forecast: `అంచనా\n- ARIMA = ${a} మీ\n- RF = ${r} మీ\nభూగర్భజల స్థాయి స్థిరంగా ఉంది.\nవర్షం తర్వాత రీచార్జ్ మెరుగుపడుతోంది.`,
      irrigation: "పారుదల సూచన: భూగర్భజల స్థాయి స్థిరంగా ఉంది.",
      anomalies: "భూగర్భజలంలో ఎటువంటి అసాధారణతలు కనబడలేదు.",
      greeting: "నమస్కారం! దయచేసి పారుదల, అంచనా లేదా అసాధారణతల గురించి అడగండి.",
      thanks: "ధన్యవాదాలు. మరేదైనా సహాయం కావాలా?"
    },
    kn:{
      forecast: `ಮುನ್ಸೂಚನೆ\n- ARIMA = ${a} ಮೀ\n- RF = ${r} ಮೀ\nಭೂಗರ್ಭ ಜಲಮಟ್ಟ ಸ್ಥಿರವಾಗಿದೆ.\nಇತ್ತೀಚಿನ ಮಳೆಯ ನಂತರ ರೀಚಾರ್ಜ್ ಸುಧಾರಿಸಿದೆ.`,
      irrigation: "ನೀರಾವರಿ ಸಲಹೆ: ಭೂಗರ್ಭಜಲ ಮಟ್ಟ ಸ್ಥಿರವಾಗಿದೆ. ಕೃಷಿಗೆ ಸುರಕ್ಷಿತವಾಗಿದೆ.",
      anomalies: "ಭೂಗರ್ಭಜಲ ಮಟ್ಟದಲ್ಲಿ ಯಾವುದೇ ಅಸಾಮಾನ್ಯತೆ ಕಂಡುಬಂದಿಲ್ಲ.",
      greeting: "ನಮಸ್ಕಾರ! ದಯವಿಟ್ಟು ನೀರಾವರಿ, ಮುನ್ಸೂಚನೆ ಅಥವಾ ಅಸಾಮಾನ್ಯತೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ.",
      thanks: "ಧನ್ಯವಾದಗಳು. ಇನ್ನೇನಾದರೂ ಸಹಾಯ ಬೇಕೆ?"
    },
    ml:{
      forecast: `പ്രവചനം\n- ARIMA = ${a} മീ\n- RF = ${r} മീ\nഭൂഗർഭജലനില സ്ഥിരമാണ്.\nസമീപകാല മഴയ്ക്ക് ശേഷം റീചാർജ് മെച്ചപ്പെടുന്നു.`,
      irrigation: "ജലസേചന ഉപദേശം: ഭൂഗർഭജല നിരപ്പ് സ്ഥിരമാണ്.",
      anomalies: "ഭൂഗർഭജലത്തിൽ യാതൊരു അസാധാരണതയും കണ്ടെത്തിയില്ല.",
      greeting: "നമസ്കാരം! ദയവായി സേചന, പ്രവചനം അല്ലെങ്കിൽ അസാധാരണതകളക്കുറിച്ച് ചോദിക്കുക.",
      thanks: "നന്ദി. വേറെ എന്തെങ്കിലും സഹായം വേണോ?"
    }
  };
  return {primary:(map[lang] && map[lang][type]) ? map[lang][type] : englishReply(type).primary, translation: englishReply(type).primary};
}

// ---------- FORMAT ----------
function escapeHtml(str){return String(str||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function formatHtml(primary,translation){
  const prim=escapeHtml(primary).replace(/\n/g,"<br>");
  let html = `<div>${prim}</div>`;
  if(translation){
    const trans=escapeHtml(translation).replace(/\n/g,"<br>");
    html += `<div style="margin-top:10px;color:#aaa;font-size:0.9em">English: ${trans}</div>`;
  }
  return html;
}

// ---------- ROUTE ----------
app.post("/api/chat",(req,res)=>{
  const msg=String(req.body.message||"");const lowered=msg.toLowerCase();
  const forced=detectForcedLang(lowered);const scriptLang=forced||detectScriptLang(msg);
  const result=detectIntentAndLang(lowered);

  if(!result){const e=englishReply("fallback");return res.json({reply:formatHtml(e.primary,null)});}
  const {intent,lang,variant,forceEnglish,suffix}=result;
  let replyObj=null;

  if(forceEnglish && (intent==="anomalies" || intent==="forecast")){ 
    replyObj=englishReply(intent);
  }
  else if(forced){ replyObj=(forced==="en")?englishReply(intent):localizedReply(forced,intent); }
  else if(variant==="tanglish"){ replyObj=tanglishReply(intent,suffix); }
  else if(variant==="roman" && lang){ replyObj=romanReply(lang,intent); }
  else if(lang){ replyObj=localizedReply(lang,intent); }
  else if(scriptLang){ replyObj=localizedReply(scriptLang,intent); }
  else { replyObj=englishReply(intent); }

  return res.json({reply:formatHtml(replyObj.primary,replyObj.translation||null)});
});

// ---------- HEALTH ----------
app.get("/test",(req,res)=>res.json({message:"Backend OK"}));
app.listen(PORT,()=>console.log(`Backend running on http://localhost:${PORT}`));
