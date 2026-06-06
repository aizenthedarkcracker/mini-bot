const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

client.on("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  if (!message.content.startsWith("#مرفوض")) return;

  // ================= CONFIG =================
  const allowedRoles = [
    "1510818669264113830",
    "1510818669264113829",
    "1510818669264113827",
    "1510818669251395612"
  ];

  const rejectRole = "1512531813330063420";
  const logChannelId = "1512535232878739456";

  // ================= PERMISSION CHECK =================
  const hasPerm = message.member.roles.cache.some(role =>
    allowedRoles.includes(role.id)
  );

  if (!hasPerm) {
    return message.reply("❌ ما عندك صلاحية.");
  }

  // ================= TARGET =================
  const target = message.mentions.members.first();
  if (!target) {
    return message.reply("❌ لازم تعمل منشن للعضو.");
  }

  // ================= REASON =================
  const reason = message.content.split(" ").slice(2).join(" ") || "بدون سبب";

  // ================= GIVE ROLE =================
  try {
    await target.roles.add(rejectRole);
  } catch (err) {
    return message.reply("❌ ما قدرت أعطي الرتبة (تأكد من صلاحيات البوت وترتيب الرتب).");
  }

  // ================= DM (DECORATED) =================
  try {
    await target.send(
`╔══════════════════════════════╗
      ⚠️  إشعار إداري  ⚠️
╚══════════════════════════════╝

👤 المستهدف: ${target.user.tag}

❌ تم رفضك من قبل الإدارة في مجتمع هايبر

━━━━━━━━━━━━━━━━━━━━━━
📌 السبب: ${reason}
📎 القرار: مرفوض
━━━━━━━━━━━━━━━━━━━━━━

💡 يمكنك مراجعة الإدارة إذا كنت تعتقد أن القرار غير صحيح

╔══════════════════════════════╗
        ⛔ نهاية الإشعار ⛔
╚══════════════════════════════╝`
    );
  } catch (e) {}

  // ================= LOGS (SDICT STYLE EMBED) =================
  const logChannel = message.guild.channels.cache.get(logChannelId);

  if (logChannel) {
    logChannel.send({
      embeds: [
        {
          title: "❌ رفض إداري",
          color: 15158332,
          fields: [
            {
              name: "👤 العضو",
              value: `${target.user.tag} (${target.id})`,
              inline: true
            },
            {
              name: "📌 السبب",
              value: reason,
              inline: false
            },
            {
              name: "👮 المشرف",
              value: `${message.author.tag} (${message.author.id})`,
              inline: true
            },
            {
              name: "📍 الحالة",
              value: "مرفوض",
              inline: true
            }
          ],
          footer: {
            text: "Hyper core"
          },
          timestamp: new Date()
        }
      ]
    });
  }

  // ================= CONFIRM =================
  message.channel.send(`✅ تم رفض ${target.user.tag} بنجاح.`);
});

client.login("163dc6b9b808c8c77000d1d8b545b83fba2dfcc3a80a3c1d303897a28c2754a5");