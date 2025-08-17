import { Markup, Telegraf } from "telegraf";
import { config } from "dotenv";
import { message } from "telegraf/filters";
import pkg from "pg";

config();
const token = String(process.env.BOT_TOKEN);
const bot = new Telegraf(token);

// Admin ID (o'zingizning Telegram ID)
const ADMIN_ID = 7969541675; // Bu yerga o'z Telegram ID ni yozing

// Majburiy obuna bo'lish kerak bo'lgan kanal
const REQUIRED_CHANNEL = "@Ichki_Rezonans"; // @ belgisiz ham ishlaydi: "Ichki_Rezonans"
const CHANNEL_LINK = "https://t.me/Ichki_Rezonans";

const baseKeyboard = [
  "11-sinf"
];

const students = [
  "Abdujabborova Zarbegim",
  "Abdujalilov Abdulloh",
  "Akbarova Saida",
  "Boymurodov Dilhayot",
  "Boymirzayeva Gulyora",
  "Anvarova Muhlisa",
  "Abdumalikov Dadabek",
  "Ortig'aliyev Abdulloh",
  "Qo'chqorboyev Behruz",
  "Mirolimov Behruz",
  "Abdulhayev Shohruz",
  "Qahhorova Dilshoda",
  "Usubjonova Hurshida",
  "Mansurova Gulbahor",
  "Mirzamurodov Shaxriyor",
  "No'monova Zarnigor",
  "Qobilov Shukurullo",
  "Xayitova Muhsina",
  "Hosilbekova Gulmira",
  "Qambaraliyeva Muslima",
  "Shodmonaliyev Ilhomjon",
  "Olimjonova Muhlisa",
  "Saidahmedova Nafisa",
  "Husanboyeva Ravshanoy",
  "Rahmatullayeva Mohlaroy",
  "Rahimova Nargiza",
  "Eraliyev Akbarbek"
];

const teachers = [
  "Ona tili va adabiyot - Almatova Dilafruz",
  "Algebra va geometriya - Hushvaqova Sevara",
  "O'zbekiston tarixi, Jahon tarixi - Samatov Ixtiyor",
  "Rus tili - Mamarazzaqova Lubov",
  "Ingliz tili - Sodiqova Mavjuda",
  "Jismoniy tarbiya - Abulqosimov Otabek",
  "Kimyo - Holiqova Gulmira",
  "Tarbiya - Samatov Ixtiyot",
  "Huquq - Alimova Yayra",
  "Informatika - Holmirzayev Bobur",
  "Fizika - Qurolov Niyozmat",
  "Biologiya - Qahhorova Gulchehra"
];

const nominations = [
  "Eng yaxshi fan o'qituvchisi",
  "Eng yaxshi sinf rahbar",
  "Eng fidoiy o'qituvchi"
];

// Ovozlarni saqlash
const votes = {
  "Eng yaxshi fan o'qituvchisi": {},
  "Eng yaxshi sinf rahbar": {},
  "Eng fidoiy o'qituvchi": {}
};

// Foydalanuvchilar ovozlarini kuzatish
const userVotes = new Map(); // userId -> { nomination1: teacherName, nomination2: teacherName, ... }

// Ovoz bergan o'quvchilar ro'yxati (bir marta ovoz berish uchun)
const votedStudents = new Set(); // studentName -> true

// Kanal a'zoligini tekshirish funksiyasi
async function checkChannelSubscription(ctx, userId) {
  try {
    const member = await ctx.telegram.getChatMember(REQUIRED_CHANNEL, userId);
    // A'zo bo'lish holatlari: 'member', 'administrator', 'creator'
    // Chiqib ketgan yoki ban bo'lgan: 'left', 'kicked'
    return ['member', 'administrator', 'creator'].includes(member.status);
  } catch (error) {
    console.log('Kanal a\'zoligini tekshirishda xatolik:', error.message);
    // Agar kanal topilmasa yoki bot admin bo'lmasa, false qaytarish
    return false;
  }
}

// Obuna bo'lishni talab qiluvchi xabar
function getSubscriptionMessage() {
  return `🔒 Botdan foydalanish uchun avval kanalimizga obuna bo'ling!\n\n` +
         `📢 Kanal: ${CHANNEL_LINK}\n\n` +
         `Obuna bo'lgach, "✅ Obunani tekshirish" tugmasini bosing.`;
}

// Ism tekshirish funksiyasi
function validateStudentName(inputName, studentsList) {
  if (!inputName || !inputName.trim()) {
    return { isValid: false, message: "❌ Ism kiritilmagan!" };
  }

  const trimmedInput = inputName.trim();
  
  const exactMatch = studentsList.find(student => 
    student.toLowerCase() === trimmedInput.toLowerCase()
  );
  
  if (exactMatch) {
    return { isValid: true, message: "✅ Ism topildi!", matchedName: exactMatch };
  }

  const partialMatches = studentsList.filter(student =>
    student.toLowerCase().includes(trimmedInput.toLowerCase()) ||
    trimmedInput.toLowerCase().includes(student.toLowerCase())
  );

  if (partialMatches.length > 0) {
    return {
      isValid: false,
      message: `❓ Quyidagi ismlardan birini nazarda tutdingizmi?\n${partialMatches.map(name => `• ${name}`).join('\n')}`,
      suggestions: partialMatches
    };
  }

  return { 
    isValid: false, 
    message: "❌ Bu ism ro'yxatda yo'q. Iltimos, to'g'ri ism-familiyangizni kiriting." 
  };
}

// User holatlarini saqlash
const userStates = new Map();

// Ovozni qayd qilish
function recordVote(userId, nomination, teacher, studentName) {
  // Foydalanuvchi ovozini saqlash
  if (!userVotes.has(userId)) {
    userVotes.set(userId, {});
  }
  userVotes.get(userId)[nomination] = teacher;

  // Ovozni hisoblash
  if (!votes[nomination][teacher]) {
    votes[nomination][teacher] = [];
  }
  votes[nomination][teacher].push({
    studentName: studentName,
    timestamp: new Date(),
    userId: userId
  });
}

// Keyingi nominatsiyani topish
function getNextNomination(userId) {
  const userVoteData = userVotes.get(userId) || {};
  
  for (const nomination of nominations) {
    if (!userVoteData[nomination]) {
      return nomination;
    }
  }
  return null; // Barcha nominatsiyalar tugagan
}

// Admin uchun natijalarni ko'rsatish
function getVotingResults() {
  let result = "📊 OVOZ BERISH NATIJALARI:\n\n";
  
  for (const nomination of nominations) {
    result += `🏆 ${nomination}:\n`;
    
    if (Object.keys(votes[nomination]).length === 0) {
      result += "   Hozircha ovoz yo'q\n\n";
      continue;
    }
    
    // Ovozlarni sanash va saralash
    const teacherVotes = Object.entries(votes[nomination]).map(([teacher, voteList]) => ({
      teacher,
      count: voteList.length,
      voters: voteList.map(v => v.studentName)
    })).sort((a, b) => b.count - a.count);
    
    teacherVotes.forEach((tv, index) => {
      result += `   ${index + 1}. ${tv.teacher}: ${tv.count} ovoz\n`;
      result += `      (${tv.voters.join(', ')})\n`;
    });
    result += "\n";
  }
  
  result += `\n📈 UMUMIY STATISTIKA:\n`;
  result += `👥 Ovoz bergan o'quvchilar: ${votedStudents.size}/${students.length}\n`;
  result += `📝 Ovoz berganlar ro'yxati:\n${Array.from(votedStudents).join(', ') || 'Hozircha hech kim ovoz bermagan'}`;
  
  return result;
}

// Start komandasi - obuna tekshirish bilan
bot.start(async (ctx) => {
  const userId = ctx.from.id;
  
  // Admin uchun obuna tekshirmaydi
  if (userId === ADMIN_ID) {
    return ctx.reply('Assalomu alaykum Admin! Sinfingizni tanlang.',
      Markup.keyboard([
        [...baseKeyboard.slice()]
      ]).resize()
    );
  }
  
  // Oddiy foydalanuvchilar uchun obuna tekshirish
  const isSubscribed = await checkChannelSubscription(ctx, userId);
  
  if (!isSubscribed) {
    return ctx.reply(
      getSubscriptionMessage(),
      Markup.inlineKeyboard([
        [Markup.button.url('📢 Kanalga obuna bo\'lish', CHANNEL_LINK)],
        [Markup.button.callback('✅ Obunani tekshirish', 'check_subscription')]
      ])
    );
  }
  
  return ctx.reply('Assalomu alaykum hurmatli o\'quvchi sinfingizni tanlang.',
    Markup.keyboard([
      [...baseKeyboard.slice()]
    ]).resize()
  );
});

// Obuna tekshirish callback
bot.action('check_subscription', async (ctx) => {
  const userId = ctx.from.id;
  
  const isSubscribed = await checkChannelSubscription(ctx, userId);
  
  if (isSubscribed) {
    await ctx.editMessageText(
      '✅ Ajoyib! Siz kanalga obuna bo\'lgansiz.\n\nEndi botdan foydalanishingiz mumkin.',
      Markup.inlineKeyboard([])
    );
    
    return ctx.reply('Assalomu alaykum hurmatli o\'quvchi sinfingizni tanlang.',
      Markup.keyboard([
        [...baseKeyboard.slice()]
      ]).resize()
    );
  } else {
    return ctx.answerCbQuery('❌ Siz hali kanalga obuna bo\'lmagansiz!', { show_alert: true });
  }
});

bot.help(async (ctx) => {
  const userId = ctx.from.id;
  
  // Admin uchun obuna tekshirmaydi
  if (userId !== ADMIN_ID) {
    const isSubscribed = await checkChannelSubscription(ctx, userId);
    if (!isSubscribed) {
      return ctx.reply(
        getSubscriptionMessage(),
        Markup.inlineKeyboard([
          [Markup.button.url('📢 Kanalga obuna bo\'lish', CHANNEL_LINK)],
          [Markup.button.callback('✅ Obunani tekshirish', 'check_subscription')]
        ])
      );
    }
  }
  
  return ctx.reply(`Ovoz berishda muammo bo'lsa adminga murojaat qiling @RateMyTeacherUZ_admin`,
    Markup.keyboard([
      [...baseKeyboard.slice()]
    ]).resize()
  );
});

// Admin komandasi - natijalarni ko'rish
bot.command('results', (ctx) => {
  if (ctx.from.id !== ADMIN_ID) {
    return ctx.reply("❌ Bu komanda faqat admin uchun!");
  }
  
  return ctx.reply(getVotingResults());
});

// Sinf tanlash - obuna tekshirish bilan
bot.hears(baseKeyboard, async (ctx) => {
  const userId = ctx.from.id;
  
  // Admin uchun obuna tekshirmaydi
  if (userId !== ADMIN_ID) {
    const isSubscribed = await checkChannelSubscription(ctx, userId);
    if (!isSubscribed) {
      return ctx.reply(
        getSubscriptionMessage(),
        Markup.inlineKeyboard([
          [Markup.button.url('📢 Kanalga obuna bo\'lish', CHANNEL_LINK)],
          [Markup.button.callback('✅ Obunani tekshirish', 'check_subscription')]
        ])
      );
    }
  }
  
  if (ctx.message?.text === "11-sinf") {
    userStates.set(ctx.from.id, { step: 'waiting_for_name' });
    return ctx.reply('Ismingizni to\'liq kiriting (Ism Familiya):');
  }
});

// Ism kiritilganda va ovoz berish jarayoni - obuna tekshirish bilan
bot.on(message('text'), async (ctx) => {
  const userId = ctx.from.id;
  const userState = userStates.get(userId);
  const text = ctx.message.text;
  
  // Admin uchun obuna tekshirmaydi
  if (userId !== ADMIN_ID) {
    const isSubscribed = await checkChannelSubscription(ctx, userId);
    if (!isSubscribed) {
      return ctx.reply(
        getSubscriptionMessage(),
        Markup.inlineKeyboard([
          [Markup.button.url('📢 Kanalga obuna bo\'lish', CHANNEL_LINK)],
          [Markup.button.callback('✅ Obunani tekshirish', 'check_subscription')]
        ])
      );
    }
  }
  
  // Agar foydalanuvchi ism kiritish bosqichida bo'lsa
  if (userState && userState.step === 'waiting_for_name') {
    const validation = validateStudentName(text, students);
    
    if (validation.isValid) {
      // Tekshirish: Bu o'quvchi avval ovoz berganmi?
      if (votedStudents.has(validation.matchedName)) {
        return ctx.reply(
          `❌ ${validation.matchedName} allaqachon ovoz bergan!\n\n` +
          `Har bir o'quvchi faqat bir marta ovoz berishi mumkin.`,
          Markup.keyboard([
            ['Asosiy menu']
          ]).resize()
        );
      }
      
      userStates.set(userId, { 
        step: 'name_confirmed', 
        studentName: validation.matchedName 
      });
      
      // Birinchi nominatsiyani ko'rsatish
      const nextNomination = getNextNomination(userId);
      if (nextNomination) {
        userStates.set(userId, {
          ...userStates.get(userId),
          step: 'selecting_nomination',
          currentNomination: nextNomination
        });
        
        return ctx.reply(
          `✅ Xush kelibsiz, ${validation.matchedName}!\n\n` +
          `🏆 "${nextNomination}" nominatsiyasi uchun o'qituvchi tanlang:`,
          Markup.keyboard([
            ...teachers.map(teacher => [teacher]),
            ['Asosiy menu']
          ]).resize()
        );
      }
    } else {
      return ctx.reply(validation.message);
    }
  }
  
  // O'qituvchi tanlash
  if (userState && userState.step === 'selecting_nomination') {
    if (text === 'Asosiy menu') {
      userStates.delete(userId);
      return ctx.reply('Asosiy menu',
        Markup.keyboard([...baseKeyboard.slice()]).resize()
      );
    }
    
    // O'qituvchi tanlanganini tekshirish
    if (teachers.includes(text)) {
      const currentNomination = userState.currentNomination;
      const studentName = userState.studentName;
      
      // Ovozni qayd qilish
      recordVote(userId, currentNomination, text, studentName);
      
      // Keyingi nominatsiyani tekshirish
      const nextNomination = getNextNomination(userId);
      
      if (nextNomination) {
        // Keyingi nominatsiya bor
        userStates.set(userId, {
          ...userState,
          currentNomination: nextNomination
        });
        
        return ctx.reply(
          `✅ Ovozingiz qayd qilindi!\n\n` +
          `🏆 Endi "${nextNomination}" nominatsiyasi uchun o'qituvchi tanlang:`,
          Markup.keyboard([
            ...teachers.map(teacher => [teacher]),
            ['Asosiy menu']
          ]).resize()
        );
      } else {
        // Barcha nominatsiyalar tugagan
        votedStudents.add(studentName); // O'quvchini ovoz berganlar ro'yxatiga qo'shish
        userStates.delete(userId);
        return ctx.reply(
          `🎉 Rahmat! Barcha nominatsiyalar uchun ovoz berdingiz!\n\n` +
          `Sizning ovozlaringiz:\n` +
          Object.entries(userVotes.get(userId) || {})
            .map(([nom, teacher]) => `🏆 ${nom}: ${teacher}`)
            .join('\n'),
          Markup.keyboard([['Asosiy menu']]).resize()
        );
      }
    } else {
      return ctx.reply('❌ Iltimos, ro\'yxatdan o\'qituvchi tanlang!');
    }
  }
  
  // Asosiy menu
  if (text === 'Asosiy menu') {
    userStates.delete(userId);
    return ctx.reply('Asosiy menu',
      Markup.keyboard([...baseKeyboard.slice()]).resize()
    );
  }
});

bot.launch();
console.log('Bot started');

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));