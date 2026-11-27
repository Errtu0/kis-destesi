export type PunishmentCategory = "sweet";

export interface PunishmentCard {
  id: number;
  category: PunishmentCategory;
  categoryLabel: string;
  text: string;
  emoji: string;
}

export const PUNISHMENT_STORAGE_KEY = "kis_destesi_used_punishments";

export const PUNISHMENTS: PunishmentCard[] = [
  {
    id: 1,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Sıradaki 2 tur boyunca seçtiğin komik bir aksanla (veya haber spikeri sesiyle) konuş!",
    emoji: "🎙️",
  },
  {
    id: 2,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Gözlerin kapalıyken 30 saniye içinde karşı tarafın portresini çiz ve imzalayıp göster.",
    emoji: "🎨",
  },
  {
    id: 3,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Karşı tarafın seçtiği herhangi bir şarkıda 15 saniye boyunca tamamen ciddi bir yüz ifadesiyle dans et.",
    emoji: "🕺",
  },
  {
    id: 4,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: 'Önümüzdeki 5 dakika boyunca kurduğun her cümlenin sonuna "efendim" veya "miyav" ekle.',
    emoji: "🐱",
  },
  {
    id: 5,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Karşı tarafın senin telefonundan kendi rehberindeki ismini ve fotoğrafını 24 saatliğine değiştirmesine izin ver.",
    emoji: "📱",
  },
  {
    id: 6,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Çocukluktan kalan en komik veya en utandırıcı anını hiçbir detayı atlamadan canlandırarak anlat.",
    emoji: "🎭",
  },
  {
    id: 7,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Karşı tarafın seçtiği 3 rastgele kelimenin tamamını kullanarak 20 saniye içinde doğaçlama dramatik bir film repliği uydur.",
    emoji: "🎬",
  },
  {
    id: 8,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Sıradaki kendi turunda soruyu hiç ses çıkarmadan sadece mimik ve el hareketleriyle (sessiz sinema gibi) anlatmaya çalış.",
    emoji: "🤫",
  },
  {
    id: 9,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Galerindeki en son çektiğin (veya kaydettiğin) fotoğrafı gösterip arkasındaki hikayeyi itiraf et.",
    emoji: "📸",
  },
  {
    id: 10,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: 'Karşı tarafın sana sorduğu tek bir "Evet / Hayır" sorusuna hiç düşünmeden ve bahane üretmeden dürüstçe cevap ver.',
    emoji: "⚖️",
  },
  {
    id: 11,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Karşı tarafın seçtiği bir hayvanın veya çizgi film karakterinin taklidini 15 saniye boyunca yap.",
    emoji: "🦊",
  },
  {
    id: 12,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Önümüzdeki 3 tur boyunca konuşurken hiçbir şekilde elini ve kolunu hareket ettirme (robot gibi dur).",
    emoji: "🤖",
  },
  {
    id: 13,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Karşı tarafı 20 saniye içinde güldürmeye çalış; güldüremezsen bir ceza kartı daha çek!",
    emoji: "😂",
  },
  {
    id: 14,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Telefonundaki son 3 aramayı (Google / YouTube arama geçmişi) sansürsüz göster ve açıkla.",
    emoji: "🔍",
  },
  {
    id: 15,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Karşı tarafın senin saçına veya yüzüne 1 dakika boyunca istediği komik şekli vermesine (ve fotoğrafını çekmesine) izin ver.",
    emoji: "💇",
  },
  {
    id: 16,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "En sevdiğin şarkının nakaratını opera sanatçısı gibi aşırı abartılı bir sesle söyle.",
    emoji: "🎤",
  },
  {
    id: 17,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Karşı tarafın belirlediği tek bir kelimeyi önümüzdeki 10 dakika boyunca kullanman yasak; kullanırsan anında elenirsin!",
    emoji: "🚫",
  },
  {
    id: 18,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "İkinizin ilk tanıştığı anı karşı tarafın gözünden, onun mimiklerini ve ses tonunu taklit ederek canlandır.",
    emoji: "🪞",
  },
  {
    id: 19,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Karşı tarafa 30 saniye boyunca hiç durmadan, en absürt benzetmeleri kullanarak iltifat et.",
    emoji: "💐",
  },
  {
    id: 20,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Göz göze bakarak 20 saniye boyunca hiç gülmeden ve göz kırpmadan durmaya çalış (ilk gülen kaybeder).",
    emoji: "👀",
  },
  {
    id: 21,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Çocukken inandığın en saçma veya en komik efsaneyi/yalanı bütün ciddiyetinle anlat.",
    emoji: "🦄",
  },
  {
    id: 22,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Karşı tarafın telefonundan rastgele bir emoji seçmesini iste ve o emojinin yüz ifadesini 10 saniye boyunca yap.",
    emoji: "😜",
  },
  {
    id: 23,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Sıradaki turda kendi cevabını verirken her kelimenin arasına bir alkış veya parmak şıklatma sıkıştır.",
    emoji: "👏",
  },
  {
    id: 24,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: 'Karşı tarafın senin adına belirlediği yeni bir lakabı oyun bitene kadar kabul et ve her seslenişte "Buyrun!" diye yanıt ver.',
    emoji: "🏷️",
  },
  {
    id: 25,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Hayatında izlediğin en kötü filmi veya oynadığın en saçma oyunu 20 saniyede sanki başyapıtmış gibi öv.",
    emoji: "🏆",
  },
  {
    id: 26,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Ayna karşısındaymış gibi kendi kendine 15 saniyelik aşırı özgüvenli bir motivasyon konuşması yap.",
    emoji: "💪",
  },
  {
    id: 27,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Karşı tarafın seçtiği rastgele bir nesneyi (kumanda, yastık, bardak vb.) 20 saniye boyunca televizyon reklamı sunucusu gibi satmaya çalış.",
    emoji: "📺",
  },
  {
    id: 28,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "Sıradaki 2 tur boyunca tüm sorulara sadece fısıldayarak (gizli ajan modunda) cevap ver.",
    emoji: "🕵️",
  },
  {
    id: 29,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: "İkiniz için 3 kelimelik anlamsız ama havalı bir gizli selamlaşma hareketi uydur ve birlikte yapın.",
    emoji: "🤝",
  },
  {
    id: 30,
    category: "sweet",
    categoryLabel: "🍬 Tatlı & Komik",
    text: 'Gecenin şu ana kadarki en komik anını tek bir film fragmanı sesiyle ("Bu kış, iki kahraman..." tarzında) özetle.',
    emoji: "🍿",
  },
];
