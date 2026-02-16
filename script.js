// ========================================== //
//      Q U A V A   A I   -   العبقري         //
//    الذكاء الاصطناعي الفائق العبقرية         //
// ========================================== //

// ========== متغيرات OpenAI API ==========
const OPENAI_API_KEY = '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';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const OPENAI_MODEL = 'gpt-4o-mini';

// ========== المتغيرات العامة ==========
let currentUser = {
    name: 'العبقري',
    plan: 'free',
    verified: false
};

let synthesis = window.speechSynthesis;
let recognition = null;
let currentImage = null;
let stream = null;

// تفعيل التعرف الصوتي
if ('webkitSpeechRecognition' in window) {
    recognition = new webkitSpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.continuous = false;
    recognition.interimResults = true;
}

// ========== أنيميشن الدخول ==========
setTimeout(() => {
    const splash = document.getElementById('splash');
    if (splash) splash.style.display = 'none';
}, 4500);

// ========== نجوم متحركة ==========
function createStars() {
    const starsDiv = document.getElementById('stars');
    if (!starsDiv) return;
    
    for (let i = 0; i < 200; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 'px';
        star.style.height = star.style.width;
        star.style.setProperty('--duration', Math.random() * 3 + 2 + 's');
        starsDiv.appendChild(star);
    }
}
createStars();

// ========== تسجيل الدخول ==========
function login() {
    const nameInput = document.getElementById('loginName');
    const name = nameInput ? nameInput.value || 'العبقري' : 'العبقري';
    currentUser.name = name;
    
    // إخفاء شاشة login
    const loginScreen = document.getElementById('loginScreen');
    if (loginScreen) loginScreen.style.display = 'none';
    
    // إظهار التطبيق
    const app = document.getElementById('app');
    if (app) app.style.display = 'flex';
    
    // تحديث الاسم
    const userName = document.getElementById('userName');
    if (userName) userName.innerHTML = name;
    
    // رسالة ترحيب
    addMessage(`وعليكم السلام ورحمة الله وبركاته! أهلاً ${name} 🧠`, false);
    addMessage(`🤖 أنا الآن مدعوم بـ OpenAI GPT-4o - اسألني أي سؤال في العالم!`, false);
}

// ========== نظام الاشتراكات ==========
function setPlan(plan) {
    currentUser.plan = plan;
    
    if (plan === 'vip') {
        currentUser.verified = true;
        const verifiedBadge = document.getElementById('verifiedBadge');
        if (verifiedBadge) verifiedBadge.style.display = 'inline-flex';
    }
    
    let planText = '';
    let planEmoji = '';
    
    if (plan === 'free') {
        planText = 'مجاني';
        planEmoji = '⭐';
    }
    if (plan === 'monthly') {
        planText = 'شهري';
        planEmoji = '👑';
    }
    if (plan === 'yearly') {
        planText = 'سنوي';
        planEmoji = '👑';
    }
    if (plan === 'vip') {
        planText = 'VIP';
        planEmoji = '💎';
    }
    
    const userPlan = document.getElementById('userPlan');
    if (userPlan) userPlan.innerHTML = `اشتراك: ${planText} ${planEmoji}`;
    
    addMessage(`✅ تم تفعيل الاشتراك ${planText} ${planEmoji}`, false);
    
    if (plan !== 'free') {
        speakText(`تهانينا! اشتراكك ${planText} مفعل الآن`);
    }
}

// ========== OpenAI API ==========
async function getOpenAIResponse(message) {
    try {
        const response = await fetch(OPENAI_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: OPENAI_MODEL,
                messages: [
                    {
                        role: "system",
                        content: `أنت Quava AI، ذكاء اصطناعي عربي فائق العبقرية. أجب على جميع الأسئلة باللغة العربية الفصحى. اسم المستخدم: ${currentUser.name}`
                    },
                    {
                        role: "user",
                        content: message
                    }
                ],
                temperature: 0.7,
                max_tokens: 1000
            })
        });

        if (!response.ok) {
            return getLocalAIResponse(message);
        }

        const data = await response.json();
        return data.choices[0].message.content;

    } catch (error) {
        return getLocalAIResponse(message);
    }
}

// ========== الذكاء المحلي ==========
function getLocalAIResponse(question) {
    const q = question.toLowerCase().trim();

    // كلمات غير لائقة
    const badWords = ['كس', 'شرموط', 'منيوك', 'عاهرة', 'نييك', 'متناك', 'ابن كلب', 'ياحمار', 'ياغبي'];
    for (let word of badWords) {
        if (q.includes(word)) {
            return "⚡ أعتذر، هذا الكلام غير لائق. أنا ذكاء اصطناعي محترم 😊";
        }
    }

    // أكواد الاشتراك
    if (q.includes('mido1')) {
        setPlan('monthly');
        return "🎉 تم تفعيل الاشتراك الشهري!";
    }
    if (q.includes('mido30')) {
        setPlan('yearly');
        return "🎉 تم تفعيل الاشتراك السنوي!";
    }
    if (q.includes('mohamed')) {
        setPlan('vip');
        return "👑 تهانينا! أنت الآن عضو VIP";
    }

    // تحيات
    if (q.includes('السلام عليكم') || q.includes('سلام')) {
        return 'وعليكم السلام ورحمة الله وبركاته! كيف أخدمك اليوم؟';
    }
    if (q.includes('صباح الخير')) {
        return 'صباح النور والسرور! يومك سعيد';
    }
    if (q.includes('مساء الخير')) {
        return 'مساء النور!';
    }

    // أسئلة شخصية
    if (q.includes('كيف حالك')) {
        return 'الحمد لله عبقري زي العادة! وأنت؟';
    }
    if (q.includes('اسمك')) {
        return 'اسمي Quava AI، العبقري الفائق';
    }

    // كأس العالم
    if (q.includes('كاس العالم 2022')) {
        return '🏆 كأس العالم 2022 فازت به الأرجنتين!';
    }

    // عواصم
    if (q.includes('عاصمة مصر')) return '🇪🇬 عاصمة مصر: القاهرة';
    if (q.includes('عاصمة فرنسا')) return '🇫🇷 عاصمة فرنسا: باريس';
    if (q.includes('عاصمة السعودية')) return '🇸🇦 عاصمة السعودية: الرياض';

    // شخصيات
    if (q.includes('صلاح الدين')) {
        return 'صلاح الدين الأيوبي: قائد مسلم حرر القدس عام 1187م';
    }
    if (q.includes('النبي محمد')) {
        return 'محمد ﷺ خاتم الأنبياء والمرسلين';
    }

    // علوم
    if (q.includes('الذكاء الاصطناعي')) {
        return 'الذكاء الاصطناعي: علم يجعل الآلات تفكر مثل البشر';
    }

    return `🧠 سؤالك عن "${question}" ممتاز! دعني أفكر...`;
}

// ========== الحصول على الرد ==========
async function getAIResponse(question) {
    // فحص سريع للكلمات البذيئة
    const badWords = ['كس', 'شرموط', 'منيوك', 'عاهرة', 'نييك', 'متناك', 'ابن كلب', 'ياحمار', 'ياغبي'];
    for (let word of badWords) {
        if (question.toLowerCase().includes(word)) {
            return "⚡ أعتذر، هذا الكلام غير لائق. أنا ذكاء اصطناعي محترم 😊";
        }
    }

    // أكواد الاشتراك (محلياً)
    if (question.toLowerCase().includes('mido1')) {
        setPlan('monthly');
        return "🎉 تم تفعيل الاشتراك الشهري!";
    }
    if (question.toLowerCase().includes('mido30')) {
        setPlan('yearly');
        return "🎉 تم تفعيل الاشتراك السنوي!";
    }
    if (question.toLowerCase().includes('mohamed')) {
        setPlan('vip');
        return "👑 تهانينا! أنت الآن عضو VIP";
    }

    // استخدام OpenAI
    try {
        const openAIResponse = await getOpenAIResponse(question);
        return openAIResponse;
    } catch (error) {
        return getLocalAIResponse(question);
    }
}

// ===== نظام الصوت =====
function startVoice() {
    if (!recognition) {
        alert('البحث الصوتي غير مدعوم في متصفحك');
        return;
    }

    document.getElementById('voiceIndicator').style.display = 'flex';
    document.getElementById('voiceText').textContent = 'أنا بسمعك...';
    
    recognition.start();
    
    recognition.onresult = (event) => {
        const text = event.results[0][0].transcript;
        document.getElementById('userInput').value = text;
        document.getElementById('voiceText').textContent = 'تم التعرف: ' + text;
        setTimeout(() => {
            sendMessage();
        }, 500);
    };
    
    recognition.onerror = () => {
        document.getElementById('voiceIndicator').style.display = 'none';
    };
    
    recognition.onend = () => {
        setTimeout(() => {
            document.getElementById('voiceIndicator').style.display = 'none';
        }, 2000);
    };
}

function speakText(text) {
    if (!synthesis) return;
    
    synthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.9;
    synthesis.speak(utterance);
}

// ===== حل الواجب =====
function openHomework() {
    document.getElementById('homeworkModal').style.display = 'flex';
}

function closeHomework() {
    document.getElementById('homeworkModal').style.display = 'none';
}

async function solveHomework() {
    const homework = document.getElementById('homeworkInput');
    const result = document.getElementById('homeworkResult');
    
    if (!homework || !result) return;
    
    const text = homework.value;
    
    if (text) {
        result.innerHTML = '🧠 جاري حل الواجب...';
        const solution = await getAIResponse(`حل هذا الواجب: ${text}`);
        result.innerHTML = solution.replace(/\n/g, '<br>');
        speakText('تم حل الواجب');
    }
}

// ===== تعديل الصور =====
function openMediaEditor() {
    document.getElementById('mediaModal').style.display = 'flex';
}

function closeMediaEditor() {
    document.getElementById('mediaModal').style.display = 'none';
    currentImage = null;
}

function previewMedia() {
    const file = document.getElementById('mediaFile');
    const preview = document.getElementById('previewImage');
    
    if (file && file.files[0] && preview) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.src = e.target.result;
            preview.style.display = 'block';
            currentImage = e.target.result;
        };
        reader.readAsDataURL(file.files[0]);
    }
}

function applyFilter(filter) {
    const preview = document.getElementById('previewImage');
    if (!preview || !preview.src) {
        alert('الرجاء اختيار صورة أولاً');
        return;
    }
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.src = preview.src;
    
    img.onload = function() {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        
        if (filter === 'rotate') {
            const newCanvas = document.createElement('canvas');
            newCanvas.width = canvas.height;
            newCanvas.height = canvas.width;
            const newCtx = newCanvas.getContext('2d');
            newCtx.translate(newCanvas.width/2, newCanvas.height/2);
            newCtx.rotate(90 * Math.PI/180);
            newCtx.drawImage(canvas, -canvas.width/2, -canvas.height/2);
            preview.src = newCanvas.toDataURL();
            return;
        }
        
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        switch(filter) {
            case 'grayscale':
                for (let i = 0; i < data.length; i += 4) {
                    let avg = (data[i] + data[i+1] + data[i+2]) / 3;
                    data[i] = data[i+1] = data[i+2] = avg;
                }
                break;
            case 'brightness':
                for (let i = 0; i < data.length; i += 4) {
                    data[i] = Math.min(255, data[i] + 40);
                    data[i+1] = Math.min(255, data[i+1] + 40);
                    data[i+2] = Math.min(255, data[i+2] + 40);
                }
                break;
            case 'contrast':
                for (let i = 0; i < data.length; i += 4) {
                    data[i] = Math.min(255, Math.max(0, (data[i] - 128) * 1.5 + 128));
                    data[i+1] = Math.min(255, Math.max(0, (data[i+1] - 128) * 1.5 + 128));
                    data[i+2] = Math.min(255, Math.max(0, (data[i+2] - 128) * 1.5 + 128));
                }
                break;
        }
        
        ctx.putImageData(imageData, 0, 0);
        preview.src = canvas.toDataURL();
    };
}

// ===== الكاميرا =====
async function openCamera() {
    try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        document.getElementById('camera').srcObject = stream;
        document.getElementById('cameraModal').style.display = 'flex';
    } catch (err) {
        alert('⚠️ لا يمكن الوصول للكاميرا');
    }
}

function closeCamera() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
    document.getElementById('cameraModal').style.display = 'none';
}

async function captureHomework() {
    const video = document.getElementById('camera');
    const canvas = document.getElementById('canvas');
    
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    canvas.getContext('2d').drawImage(video, 0, 0);
    
    closeCamera();
    
    document.getElementById('homeworkModal').style.display = 'flex';
    document.getElementById('homeworkResult').innerHTML = '🧠 جاري تحليل الصورة...';
    
    const solution = await getAIResponse('حل الواجب في هذه الصورة');
    document.getElementById('homeworkResult').innerHTML = solution.replace(/\n/g, '<br>');
}

// ===== هجوم DDOS (للحماية) =====
function ddosAttack() {
    addMessage('🛡️ نظام الحماية النشط - الموقع محمي بالكامل', false);
    speakText('نظام الحماية نشط');
}

// ===== التواصل مع المطور =====
function openContact() {
    document.getElementById('contactModal').style.display = 'flex';
}

function closeContact() {
    document.getElementById('contactModal').style.display = 'none';
}

// ===== إضافة رسالة =====
function addMessage(text, isUser = false) {
    const chatArea = document.getElementById('chatArea');
    if (!chatArea) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.innerHTML = isUser ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const headerDiv = document.createElement('div');
    headerDiv.className = 'message-header';
    headerDiv.innerHTML = `<span class="name">${isUser ? currentUser.name : 'Quava AI'}</span>`;
    
    const textDiv = document.createElement('div');
    textDiv.className = 'message-text';
    textDiv.innerHTML = `<p>${text.replace(/\n/g, '<br>')}</p>`;
    
    contentDiv.appendChild(headerDiv);
    contentDiv.appendChild(textDiv);
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    
    chatArea.appendChild(messageDiv);
    chatArea.scrollTop = chatArea.scrollHeight;
}

// ===== إرسال رسالة =====
async function sendMessage() {
    const input = document.getElementById('userInput');
    if (!input) return;
    
    const question = input.value.trim();
    if (!question) return;
    
    addMessage(question, true);
    input.value = '';
    
    document.getElementById('typingIndicator').style.display = 'flex';
    
    const answer = await getAIResponse(question);
    
    document.getElementById('typingIndicator').style.display = 'none';
    addMessage(answer);
    
    if (currentUser.plan !== 'free') {
        speakText(answer);
    }
}

// ===== أحداث =====
document.addEventListener('DOMContentLoaded', function() {
    const sendBtn = document.getElementById('sendBtn');
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }
    
    const userInput = document.getElementById('userInput');
    if (userInput) {
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }
    
    // إغلاق المودالات
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal') || e.target.classList.contains('camera-modal')) {
            e.target.style.display = 'none';
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        }
    });
});

// تصدير الدوال
window.login = login;
window.setPlan = setPlan;
window.startVoice = startVoice;
window.openHomework = openHomework;
window.closeHomework = closeHomework;
window.solveHomework = solveHomework;
window.openMediaEditor = openMediaEditor;
window.closeMediaEditor = closeMediaEditor;
window.previewMedia = previewMedia;
window.applyFilter = applyFilter;
window.openCamera = openCamera;
window.closeCamera = closeCamera;
window.captureHomework = captureHomework;
window.ddosAttack = ddosAttack;
window.openContact = openContact;
window.closeContact = closeContact;