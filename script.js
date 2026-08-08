// ========================================
// AI SCHOOL EMERGENCY HELPER
// Team: AI Horizon
// ========================================

let currentInstruction = "";


// ========================================
// EMERGENCY INFORMATION
// ========================================

const emergencyData = {

  "আগুন": {
    title: "🔥 আগুন লাগলে কী করবেন?",
    text:
`• শান্ত থাকুন।
• দ্রুত শিক্ষক বা দায়িত্বশীল ব্যক্তিকে জানান।
• আগুনের কাছাকাছি যাবেন না।
• নিরাপদ পথে ভবন থেকে বের হয়ে যান।
• লিফট ব্যবহার করবেন না।
• ধোঁয়া বেশি হলে নিচু হয়ে চলুন।
• নিরাপদ স্থানে গিয়ে সাহায্য নিন।`
  },

  "দুর্ঘটনা": {
    title: "🩹 দুর্ঘটনা / আঘাত",
    text:
`• আহত ব্যক্তিকে নিরাপদ স্থানে রাখুন।
• গুরুতর আঘাত হলে অযথা নাড়াচাড়া করবেন না।
• দ্রুত শিক্ষক বা বড় কাউকে জানান।
• প্রয়োজন হলে চিকিৎসা সহায়তা নিন।`
  },

  "বিদ্যুৎ": {
    title: "⚡ বিদ্যুৎজনিত সমস্যা",
    text:
`• বৈদ্যুতিক তার বা যন্ত্র স্পর্শ করবেন না।
• ভেজা হাতে কোনো সুইচ ধরবেন না।
• ক্ষতিগ্রস্ত তার থেকে দূরে থাকুন।
• নিজে বৈদ্যুতিক মেরামত করার চেষ্টা করবেন না।
• শিক্ষক বা দায়িত্বশীল ব্যক্তিকে জানান।`
  },

  "পানি": {
    title: "🌊 পানি / ডুবে যাওয়ার ঝুঁকি",
    text:
`• নিজে ঝুঁকিপূর্ণভাবে পানিতে নামবেন না।
• দ্রুত শিক্ষক বা বড় কাউকে জানান।
• নিরাপদ দূরত্ব থেকে সাহায্য ডাকুন।
• প্রয়োজন হলে জরুরি চিকিৎসা সহায়তা নিন।`
  },

  "প্রাকৃতিক দুর্যোগ": {
    title: "🌪️ প্রাকৃতিক দুর্যোগ",
    text:
`• আতঙ্কিত হবেন না।
• শিক্ষক বা দায়িত্বশীল ব্যক্তির নির্দেশ অনুসরণ করুন।
• জানালা ও ভারী জিনিস থেকে দূরে থাকুন।
• নিরাপদ নির্ধারিত স্থানে যান।
• দৌড়াদৌড়ি করবেন না।`
  }

};


// ========================================
// EMERGENCY BUTTON
// ========================================

function openEmergency(type) {

  const data = emergencyData[type];

  if (!data) {
    return;
  }

  currentInstruction = data.text;

  document.getElementById("modalTitle").innerText =
    data.title;

  document.getElementById("modalText").innerText =
    data.text;

  document.getElementById("modal").style.display =
    "block";
}


// ========================================
// CLOSE EMERGENCY POPUP
// ========================================

function closeEmergency() {

  document.getElementById("modal").style.display =
    "none";

  stopVoice();
}


// ========================================
// VOICE OUTPUT
// ========================================

function speakText(text) {

  if (!text || text.trim() === "") {

    alert("শোনানোর মতো কোনো নির্দেশনা নেই।");

    return;
  }


  // Browser speech support check
  if (!("speechSynthesis" in window)) {

    alert(
      "এই ব্রাউজারে Voice Output সমর্থিত নয়। Google Chrome দিয়ে চেষ্টা করুন।"
    );

    return;
  }


  // আগের কথা বন্ধ
  window.speechSynthesis.cancel();


  const speech =
    new SpeechSynthesisUtterance(text);


  // Voice settings
  speech.lang = "bn-BD";
  speech.rate = 0.85;
  speech.pitch = 1;
  speech.volume = 1;


  // Available voices
  const voices =
    window.speechSynthesis.getVoices();


  // বাংলা Voice খোঁজা
  let banglaVoice = voices.find(function(voice) {

    return voice.lang &&
      voice.lang.toLowerCase().startsWith("bn");

  });


  // বাংলা না পেলে English voice ব্যবহার
  // যাতে অন্তত Voice Output চালু হতে পারে
  if (!banglaVoice) {

    banglaVoice = voices.find(function(voice) {

      return voice.lang &&
        voice.lang.toLowerCase().startsWith("en");

    });

  }


  if (banglaVoice) {

    speech.voice = banglaVoice;
  }


  speech.onstart = function() {

    console.log("Voice Output started");

  };


  speech.onend = function() {

    console.log("Voice Output finished");

  };


  speech.onerror = function(event) {

    console.log(
      "Speech error:",
      event.error
    );

    alert(
      "🔊 Voice Output চালু হয়নি।\n\n" +
      "Chrome দিয়ে Website খুলে আবার চেষ্টা করুন।"
    );

  };


  // Voice চালু
  window.speechSynthesis.speak(speech);
}


// ========================================
// EMERGENCY VOICE BUTTON
// ========================================

function speakInstruction() {

  if (!currentInstruction) {

    alert(
      "প্রথমে একটি জরুরি পরিস্থিতি নির্বাচন করুন।"
    );

    return;
  }

  speakText(currentInstruction);
}


// ========================================
// SMART HELP VOICE
// ========================================

function speakAnswer() {

  const answer =
    document.getElementById("answer").innerText;


  if (!answer || answer.trim() === "") {

    alert(
      "শোনানোর মতো কোনো উত্তর নেই।"
    );

    return;
  }


  speakText(answer);
}


// ========================================
// STOP VOICE
// ========================================

function stopVoice() {

  if ("speechSynthesis" in window) {

    window.speechSynthesis.cancel();

  }
}


// ========================================
// SMART HELP
// ========================================

function smartHelp() {

  const question =
    document.getElementById("question").value.trim();

  const answer =
    document.getElementById("answer");


  if (!question) {

    answer.innerText =
      "⚠️ প্রথমে আপনার সমস্যাটি লিখুন অথবা 🎤 মাইক্রোফোন ব্যবহার করুন।";

    return;
  }


  const q =
    question.toLowerCase();


  let result =
    `⚠️ আপনার সমস্যাটি বুঝতে পারিনি।

দয়া করে কাছের শিক্ষক, অভিভাবক বা দায়িত্বশীল ব্যক্তিকে জানান।

জরুরি বিপদ হলে জরুরি সেবায় যোগাযোগ করুন।`;


  // ====================================
  // FIRE
  // ====================================

  if (
    q.includes("আগুন") ||
    q.includes("fire") ||
    q.includes("ধোঁয়া")
  ) {

    result =
`🔥 আগুনের পরিস্থিতি:

• শান্ত থাকুন।
• দ্রুত শিক্ষককে জানান।
• আগুনের কাছে যাবেন না।
• নিরাপদ পথে বের হয়ে যান।
• লিফট ব্যবহার করবেন না।
• নিরাপদ স্থানে অবস্থান করুন।`;
  }


  // ====================================
  // ACCIDENT
  // ====================================

  else if (
    q.includes("আঘাত") ||
    q.includes("দুর্ঘটনা") ||
    q.includes("কেটে") ||
    q.includes("রক্ত") ||
    q.includes("accident")
  ) {

    result =
`🩹 দুর্ঘটনা বা আঘাত:

• আহত ব্যক্তিকে নিরাপদ স্থানে রাখুন।
• গুরুতর আঘাত হলে অযথা নাড়াচাড়া করবেন না।
• দ্রুত শিক্ষক বা বড় কাউকে জানান।
• প্রয়োজন হলে চিকিৎসা সহায়তা নিন।`;
  }


  // ====================================
  // ELECTRICITY
  // ====================================

  else if (
    q.includes("বিদ্যুৎ") ||
    q.includes("কারেন্ট") ||
    q.includes("electric") ||
    q.includes("শক")
  ) {

    result =
`⚡ বিদ্যুৎজনিত সমস্যা:

• বৈদ্যুতিক তার স্পর্শ করবেন না।
• ভেজা হাতে সুইচ ধরবেন না।
• ক্ষতিগ্রস্ত তার থেকে দূরে থাকুন।
• শিক্ষক বা দায়িত্বশীল ব্যক্তিকে জানান।`;
  }


  // ====================================
  // WATER
  // ====================================

  else if (
    q.includes("পানি") ||
    q.includes("ডুবে") ||
    q.includes("drowning")
  ) {

    result =
`🌊 পানিতে বিপদের ক্ষেত্রে:

• নিজে ঝুঁকিপূর্ণভাবে পানিতে নামবেন না।
• দ্রুত শিক্ষক বা বড় কাউকে জানান।
• নিরাপদ দূরত্ব থেকে সাহায্য ডাকুন।
• প্রয়োজন হলে জরুরি চিকিৎসা সহায়তা নিন।`;
  }


  // ====================================
  // EARTHQUAKE
  // ====================================

  else if (
    q.includes("ভূমিকম্প") ||
    q.includes("earthquake")
  ) {

    result =
`🌪️ ভূমিকম্পের সময়:

• আতঙ্কিত হবেন না।
• জানালা ও ভারী জিনিস থেকে দূরে থাকুন।
• শিক্ষক বা দায়িত্বশীল ব্যক্তির নির্দেশ অনুসরণ করুন।
• নিরাপদ স্থানে যান।`;
  }


  // ====================================
  // RESULT
  // ====================================

  answer.innerText = result;

  currentInstruction = result;
}


// ========================================
// VOICE INPUT
// ========================================

function startVoice() {

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


  if (!SpeechRecognition) {

    document.getElementById("voiceStatus").innerText =
      "❌ Voice Input সমর্থিত নয়। Google Chrome ব্যবহার করুন।";

    return;
  }


  const recognition =
    new SpeechRecognition();


  recognition.lang = "bn-BD";

  recognition.continuous = false;

  recognition.interimResults = false;


  document.getElementById("voiceStatus").innerText =
    "🎤 শুনছি... এখন আপনার সমস্যা বলুন।";


  try {

    recognition.start();

  } catch (error) {

    console.log(error);

  }


  recognition.onresult = function(event) {

    const text =
      event.results[0][0].transcript;


    document.getElementById("question").value =
      text;


    document.getElementById("voiceStatus").innerText =
      "✅ আপনার কথা নেওয়া হয়েছে। এখন Smart Help চাপুন।";
  };


  recognition.onerror = function(event) {

    console.log(
      "Voice Input Error:",
      event.error
    );


    if (event.error === "not-allowed") {

      document.getElementById("voiceStatus").innerText =
        "❌ Microphone Permission দেওয়া হয়নি। Chrome-এর Microphone Permission Allow করুন।";

    } else {

      document.getElementById("voiceStatus").innerText =
        "❌ মাইক্রোফোন ব্যবহার করা যায়নি। আবার চেষ্টা করুন.";

    }
  };


  recognition.onend = function() {

    setTimeout(function() {

      document.getElementById("voiceStatus").innerText =
        "";

    }, 5000);

  };
}


// ========================================
// LOAD VOICES
// ========================================

if ("speechSynthesis" in window) {

  window.speechSynthesis.onvoiceschanged =
    function() {

      window.speechSynthesis.getVoices();

    };

}


// ========================================
// CLICK OUTSIDE MODAL
// ========================================

window.onclick = function(event) {

  const modal =
    document.getElementById("modal");


  if (event.target === modal) {

    closeEmergency();

  }
};
