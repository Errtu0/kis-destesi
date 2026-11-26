export type CardCategory =
  | "hypothetical"
  | "emotional"
  | "memories"
  | "winter"
  | "dilemma"
  | "knowme"
  | "food"
  | "universe"
  | "confessions"
  | "hotseat";

export type FilterCategory = "all" | CardCategory;

export interface CategoryMeta {
  id: FilterCategory;
  label: string;
  shortLabel: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  emoji: string;
}

export interface ConversationCard {
  id: number;
  category: CardCategory;
  categoryLabel: string;
  question: string;
  hint: string;
  emoji: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "all",
    label: "Tüm Deste",
    shortLabel: "Tümü",
    accentColor: "#D63A3A",
    badgeBg: "#1A1817",
    badgeText: "#FAF3E8",
    emoji: "🎄",
  },
  {
    id: "hypothetical",
    label: "Böyle Olsa Ne Yapardın?",
    shortLabel: "Böyle Olsa?",
    accentColor: "#F2B749",
    badgeBg: "#F2B749",
    badgeText: "#1A1817",
    emoji: "🎲",
  },
  {
    id: "emotional",
    label: "Nasıl Hissederdin?",
    shortLabel: "Nasıl Hissederdin?",
    accentColor: "#D63A3A",
    badgeBg: "#D63A3A",
    badgeText: "#FFFFFF",
    emoji: "💌",
  },
  {
    id: "memories",
    label: "Hiç Yaşadın Mı?",
    shortLabel: "Hiç Yaşadın Mı?",
    accentColor: "#143628",
    badgeBg: "#143628",
    badgeText: "#FAF3E8",
    emoji: "📼",
  },
  {
    id: "winter",
    label: "Yılbaşı & Kış Özel",
    shortLabel: "Yılbaşı & Kış",
    accentColor: "#D63A3A",
    badgeBg: "#FAF3E8",
    badgeText: "#143628",
    emoji: "❄️",
  },
  {
    id: "dilemma",
    label: "Hangisini Seçerdin?",
    shortLabel: "Hangisini Seçerdin?",
    accentColor: "#F2B749",
    badgeBg: "#143628",
    badgeText: "#F2B749",
    emoji: "⚖️",
  },
  {
    id: "knowme",
    label: "Ne Kadar Tanıyorsun?",
    shortLabel: "Ne Kadar Tanıyorsun?",
    accentColor: "#D63A3A",
    badgeBg: "#F2B749",
    badgeText: "#1A1817",
    emoji: "🎯",
  },
  {
    id: "food",
    label: "Lezzet & Sofra",
    shortLabel: "Lezzet & Sofra",
    accentColor: "#F2B749",
    badgeBg: "#D63A3A",
    badgeText: "#FFFFFF",
    emoji: "🍲",
  },
  {
    id: "universe",
    label: "Film & Evren",
    shortLabel: "Film & Evren",
    accentColor: "#143628",
    badgeBg: "#1A1817",
    badgeText: "#FAF3E8",
    emoji: "🎬",
  },
  {
    id: "confessions",
    label: "İtiraf & Küçük Sırlar",
    shortLabel: "İtiraf & Sırlar",
    accentColor: "#D63A3A",
    badgeBg: "#FAF3E8",
    badgeText: "#D63A3A",
    emoji: "🤫",
  },
  {
    id: "hotseat",
    label: "Sıcak Koltuk",
    shortLabel: "Sıcak Koltuk",
    accentColor: "#D63A3A",
    badgeBg: "#D63A3A",
    badgeText: "#F2B749",
    emoji: "🔥",
  },
];

export const CARDS: ConversationCard[] = [
  // ============================================================================
  // 1. "Böyle Olsa Ne Yapardın?" (10 Cards — IDs 1–10)
  // ============================================================================
  {
    id: 1,
    category: "hypothetical",
    categoryLabel: "Böyle Olsa Ne Yapardın?",
    question:
      "Yarın sabah gözlerini açtığında internetin henüz olmadığı 1996 yılının İstanbul’unda ya da Bakü’sünde uyansan, cebindeki bozukluklarla ilk nereye gider ve günü nasıl geçirirdin?",
    hint: "Akşam buluşmak için kime, nasıl haber bırakırdın?",
    emoji: "☎️",
  },
  {
    id: 2,
    category: "hypothetical",
    categoryLabel: "Böyle Olsa Ne Yapardın?",
    question:
      "Dışarıda yoğun bir kar fırtınası varken devasa bir hipermarkette ikimiz yanlışlıkla sabaha kadar kilitli kalsak; ilk hangi reyona koşardın ve kendimize nasıl bir gece kurardık?",
    hint: "Güvenlik kameraları kapalı, bütün reyonlar bizim!",
    emoji: "🛒",
  },
  {
    id: 3,
    category: "hypothetical",
    categoryLabel: "Böyle Olsa Ne Yapardın?",
    question:
      "Bu gece sadece 2 saat içinde kullanmamız şartıyla dünyanın herhangi bir şehrine tek yön uçak bileti kazansak; bavula sadece 3 eşya atıp nereyi seçerdin?",
    hint: "Dönüş planı yok, ilk hafta orada ne yapıyoruz?",
    emoji: "✈️",
  },
  {
    id: 4,
    category: "hypothetical",
    categoryLabel: "Böyle Olsa Ne Yapardın?",
    question:
      "Bir kafede kalkarken telefonunu yanlışlıkla hiç tanımadığın biriyle karıştırsan ve 24 saat boyunca geri alamayacak olsan, kendi telefonunda seni en çok neyin açıkta kalması gererdi?",
    hint: "Notlar uygulaması mı, galeri mi, yoksa arama geçmişi mi?",
    emoji: "📱",
  },
  {
    id: 5,
    category: "hypothetical",
    categoryLabel: "Böyle Olsa Ne Yapardın?",
    question:
      "Yaşadığımız evin gardırobunun arkasında daha önce hiç fark etmediğimiz gizli, penceresiz ama sıcacık bir oda keşfetsek; orayı ikimiz için ne odasına dönüştürürdük?",
    hint: "Kimseye söylemek yasak, sadece ikimizin gizli sığınağı.",
    emoji: "🚪",
  },
  {
    id: 6,
    category: "hypothetical",
    categoryLabel: "Böyle Olsa Ne Yapardın?",
    question:
      "Sabah uyandığımızda Kıbrıs’a mucize eseri diz boyu bembeyaz kar yağmış olsa; Girne’den Lefkoşa’ya bütün ada şaşkınlık içindeyken ilk kimi arar, dışarı fırlayıp ne yapardık?",
    hint: "Palmiyelerin altında kardan adam yapma fırsatımız var!",
    emoji: "🌴",
  },
  {
    id: 7,
    category: "hypothetical",
    categoryLabel: "Böyle Olsa Ne Yapardın?",
    question:
      "İkimiz her şeyi bırakıp sadece 6 masalı küçücük, samimi bir kış kafesi açsak; menünün imza lezzeti ne olurdu ve iş bölümünü aramızda nasıl yapardık?",
    hint: "Kasada kim duruyor, mutfakta kim harikalar yaratıyor?",
    emoji: "☕",
  },
  {
    id: 8,
    category: "hypothetical",
    categoryLabel: "Böyle Olsa Ne Yapardın?",
    question:
      "Tam 12 saatliğine dünyadaki herkes için zaman dursa ama sadece ikimiz hareket edebilsek; bu süreyi yaramazlık yaparak mı yoksa normalde giremeyeceğimiz yerleri gezerek mi değerlendirirdin?",
    hint: "Saat gece yarısını vurduğunda zaman tekrar akacak!",
    emoji: "⏳",
  },
  {
    id: 9,
    category: "hypothetical",
    categoryLabel: "Böyle Olsa Ne Yapardın?",
    question:
      "Bir film yönetmeni gelip ikimizin tanışma ve bir araya gelme hikâyesini sinema filmine çekmek istese; filmin türü ne olurdu ve hangi sahneyi kesinlikle kesmeden koymasını isterdin?",
    hint: "Arka planda çalacak o tek şarkıyı da seç!",
    emoji: "🎬",
  },
  {
    id: 10,
    category: "hypothetical",
    categoryLabel: "Böyle Olsa Ne Yapardın?",
    question:
      "Bir sabah uyandığında hayvanların kendi aralarında konuştuğu her şeyi anlayabildiğini fark etsen; Kıbrıs sokaklarındaki kedilerin bizim hakkımızda ne dedikodusu yaptığını düşünürdün?",
    hint: "Bu sırrı bir tek bana anlatabilirsin.",
    emoji: "🐈",
  },

  // ============================================================================
  // 2. "Nasıl Hissederdin?" (10 Cards — IDs 11–20)
  // ============================================================================
  {
    id: 11,
    category: "emotional",
    categoryLabel: "Nasıl Hissederdin?",
    question:
      "Posta kutusunda 10 yaşındaki halinin bugünkü sana yazdığı el yazısı bir mektup bulsan ve sonunda 'Hayal ettiğimiz kişi olabildik mi?' diye sorsa, okurken için nasıl olurdu?",
    hint: "Küçük haline tek bir cümleyle ne cevap verirdin?",
    emoji: "✉️",
  },
  {
    id: 12,
    category: "emotional",
    categoryLabel: "Nasıl Hissederdin?",
    question:
      "Sen bir odadan çıktıktan hemen sonra seni gerçekten seven insanların arkanızdan seninle ilgili kurduğu en samimi cümleleri duyabilsen, ne duymak kalbini en çok ısıtırdı?",
    hint: "Seni hangi özelliğinle anlatmalarını isterdin?",
    emoji: "🕯️",
  },
  {
    id: 13,
    category: "emotional",
    categoryLabel: "Nasıl Hissederdin?",
    question:
      "Hiçbir şeyi değiştirme şansın olmadan çocukluğundan sıradan, güneşli ya da yağmurlu tek bir pazar gününü baştan sona yeniden yaşayabilsen; o günün akşamında eve dönerken ne hissederdin?",
    hint: "O pazar gününde evde kimler var, mutfaktan ne kokusu geliyor?",
    emoji: "🏡",
  },
  {
    id: 14,
    category: "emotional",
    categoryLabel: "Nasıl Hissederdin?",
    question:
      "İkimiz kimsenin geçmişimizi, mesleğimizi veya alışkanlıklarımızı bilmediği yepyeni bir sahil ya da dağ kasabasına taşınsak; bu sıfırdan başlama hissi sana özgürlük mü verirdi yoksa tatlı bir ürperti mi?",
    hint: "Oradaki yeni komşular bizi nasıl bir çift olarak tanırdı?",
    emoji: "🧭",
  },
  {
    id: 15,
    category: "emotional",
    categoryLabel: "Nasıl Hissederdin?",
    question:
      "Yıllardır içten içe kurduğun ve kimseye tam anlatmadığın o büyük hayalin bir sabah sessizce gerçekleştiğini fark etsen; ilk birkaç dakika kime, ne söyleyeceğini bilememek nasıl hissettirirdi?",
    hint: "Mutluluktan ağlar mıydın yoksa uzun uzun susar mıydın?",
    emoji: "🌟",
  },
  {
    id: 16,
    category: "emotional",
    categoryLabel: "Nasıl Hissederdin?",
    question:
      "Sadece 5 dakikalığına dünyayı ve kendini tamamen benim gözlerimden, benim kalbimden görebilseydin; kendinde ilk kez fark edeceğin şey sence ne olurdu?",
    hint: "Kendine karşı biraz daha şefkatli bakar mıydın?",
    emoji: "🪞",
  },
  {
    id: 17,
    category: "emotional",
    categoryLabel: "Nasıl Hissederdin?",
    question:
      "75 yaşındaki hallerimizden bugünkü ikimize 1 dakikalık bir ses kaydı gelse ve kayıtta arka planda çay bardaklarının sesiyle gülüştüğümüz duyulsa, o sesi dinlerken ne hissederdin?",
    hint: "Gelecekteki biz sence bugünkü bize ne öğüt verirdi?",
    emoji: "📻",
  },
  {
    id: 18,
    category: "emotional",
    categoryLabel: "Nasıl Hissederdin?",
    question:
      "Hayatında bir dönem çok üzüldüğün veya 'Neden böyle oldu?' dediğin bir kırılma noktasının, aslında seni bugünkü huzuruna getiren gizli köprü olduğunu net bir harita gibi görsen ne hissederdin?",
    hint: "Geçmişteki o yorgun haline sarılıp ne söylerdin?",
    emoji: "🌉",
  },
  {
    id: 19,
    category: "emotional",
    categoryLabel: "Nasıl Hissederdin?",
    question:
      "Uzun, yorucu ve gürültülü bir günün ardından tek kelime bile konuşmak zorunda kalmadan yan yana oturduğumuzda anlaşıldığını bilmek sende nasıl bir his uyandırıyor?",
    hint: "Senin için 'evde olmak' bir mekân mı yoksa bir his mi?",
    emoji: "🫂",
  },
  {
    id: 20,
    category: "emotional",
    categoryLabel: "Nasıl Hissederdin?",
    question:
      "Unuttuğunu sandığın tüm güzel çocukluk ve gençlik anılarının küçük bir sinema salonunda sadece senin için perdeye yansıtıldığını görsen, hangi sahnede filmi durdurup biraz daha bakmak isterdin?",
    hint: "Yanındaki koltukta seninle birlikte izlememi ister miydin?",
    emoji: "🎞️",
  },

  // ============================================================================
  // 3. "Hiç Yaşadın Mı?" (10 Cards — IDs 21–30)
  // ============================================================================
  {
    id: 21,
    category: "memories",
    categoryLabel: "Hiç Yaşadın Mı?",
    question:
      "Gece şehirlerarası otobüs yolculuğunda kulağında kablolu kulaklıkla cama başını yaslayıp, akan yol ışıklarına bakarken kendini bir film klibinin başrolünde gibi hissettiğin bir an yaşadın mı?",
    hint: "Mola yerinde içilen o sıcak çorba ya da tarçınlı sahlep detayı!",
    emoji: "🚌",
  },
  {
    id: 22,
    category: "memories",
    categoryLabel: "Hiç Yaşadın Mı?",
    question:
      "Çocukken sabah perdeyi araladığında her yerin bembeyaz olduğunu görüp, televizyonda okulların tatil edildiği altyazısını beklerken kalorifer ya da soba üstündeki mandalina kabuğu kokusunu içine çektin mi?",
    hint: "O sabahın sevincini bugün başka ne verebiliyor?",
    emoji: "🍊",
  },
  {
    id: 23,
    category: "memories",
    categoryLabel: "Hiç Yaşadın Mı?",
    question:
      "Mahallede ya da apartman həyətinde hava kararana kadar oyun oynayıp, sokak lambaları yandığında balkondan adının seslenilmesiyle 'Ne olur 5 dakika daha!' diye pazarlık yaptığın akşamlar oldu mu?",
    hint: "En sevdiğin sokak oyunu hangisiydi?",
    emoji: "🏀",
  },
  {
    id: 24,
    category: "memories",
    categoryLabel: "Hiç Yaşadın Mı?",
    question:
      "İnternetin yavaş olduğu yıllarda tek bir şarkıyı ya da filmi indirmek için saatlerce ilerleme çubuğunu beklediğin veya sevdiğin şarkılardan özenle MP3 listesi / CD hazırladığın günler oldu mu?",
    hint: "O listede kesinlikle yer alan efsane bir şarkı hatırlıyor musun?",
    emoji: "💿",
  },
  {
    id: 25,
    category: "memories",
    categoryLabel: "Hiç Yaşadın Mı?",
    question:
      "Sıcak simit veya təndir çörəyi, sucuklu yumurta ya da pomidor-yumurta ve ince belli / armudu bardakta demli çayla kurulan, sohbetten sofradan saatlerce kalkılmayan unutulmaz bir aile kahvaltısı yaşadın mı?",
    hint: "O sofranın en neşeli kişisi kim olurdu?",
    emoji: "🫖",
  },
  {
    id: 26,
    category: "memories",
    categoryLabel: "Hiç Yaşadın Mı?",
    question:
      "Arkadaşlarınla veya sevdiğin biriyle dışarıdayken aniden bastıran sağanak yağmura şemsiyesiz yakalanıp, sırılsıklam olduktan sonra kaçmayı bırakıp kahkahalarla yürüdüğün bir gün yaşadın mı?",
    hint: "Eve dönünce içilen sıcak çayın tadı bambaşka olur!",
    emoji: "🌧️",
  },
  {
    id: 27,
    category: "memories",
    categoryLabel: "Hiç Yaşadın Mı?",
    question:
      "Bayram sabahı ütülü kıyafetlerini geceden başucuna hazırlayıp, sabah harçlık toplama veya şeker-çikolata ikramlarıyla ev ev gezdiğin o tatlı telaşı hiç yaşadın mı?",
    hint: "Topladığın harçlıkla ilk ne aldığını hatırlıyor musun?",
    emoji: "🍬",
  },
  {
    id: 28,
    category: "memories",
    categoryLabel: "Hiç Yaşadın Mı?",
    question:
      "Ciddi kalman gereken bir ortamda bir bakışmadan dolayı gülme krizine girip, dudaklarını ısırsan da kendini asla durduramadığın o tatlı ama zor anı hiç yaşadın mı?",
    hint: "İkimizin arasında böyle patlak veren bir anımız var mı?",
    emoji: "🤭",
  },
  {
    id: 29,
    category: "memories",
    categoryLabel: "Hiç Yaşadın Mı?",
    question:
      "Elektriklerin kesildiği bir kış akşamında mum veya ışıldak yakıp, duvarda gölge oyunları yaparak ya da battaniye altında uzun uzun sohbet ederek kesintiye neredeyse sevindiğin oldu mu?",
    hint: "Telefon şarjı azalırken sohbetin koyulaşması hissi!",
    emoji: "🕯️",
  },
  {
    id: 30,
    category: "memories",
    categoryLabel: "Hiç Yaşadın Mı?",
    question:
      "Kıbrıs’ta ya da memlekette akşamüstü deniz kenarında oturup rüzgâr hafifçe üşütürken, elinde sıcak bir içecekle gün batımının gökyüzünü pembeye boyamasını sessizce izlediğin bir an var mı?",
    hint: "Aklında en net kalan gün batımı hangisi?",
    emoji: "🌅",
  },

  // ============================================================================
  // 4. "Yılbaşı & Kış Özel" (10 Cards — IDs 31–40)
  // ============================================================================
  {
    id: 31,
    category: "winter",
    categoryLabel: "Yılbaşı & Kış Özel",
    question:
      "Ormanın içinde karla kaplı ahşap bir dağ evinde ikimiz 3 gün mahsur kalsak; şömine başındaki kusursuz kış gecesi rutinimizi saat saat nasıl tasarlardın?",
    hint: "Müzik, yemek, kutu oyunu ve battaniye detayları serbest!",
    emoji: "🪵",
  },
  {
    id: 32,
    category: "winter",
    categoryLabel: "Yılbaşı & Kış Özel",
    question:
      "Senin için kış ruhunu en iyi yakalayan 'sıcak içecek + atıştırmalık + film' üçlüsü hangisi? Bu akşam ikimiz için hazırlasan tepsiye neler koyardın?",
    hint: "Sahlep mi, sıcak çikolata mı, yoksa tarçınlı kış çayı mı?",
    emoji: "🍿",
  },
  {
    id: 33,
    category: "winter",
    categoryLabel: "Yılbaşı & Kış Özel",
    question:
      "2027’ye girmeden önce eski yılda kapının dışında bırakmak istediğin bir endişen, yorucu bir alışkanlığın ya da kafana fazla taktığın bir düşünce var mı?",
    hint: "Bu gece onu resmen eski yılda bırakıyoruz!",
    emoji: "🎒",
  },
  {
    id: 34,
    category: "winter",
    categoryLabel: "Yılbaşı & Kış Özel",
    question:
      "Çocukluğundan hatırladığın en sıcak Yılbaşı / Yeni İl gecesi hangisiydi? Sofrada neler vardı, tombala mı oynanıyordu yoksa televizyonda geri sayım mı bekleniyordu?",
    hint: "Bakü ve Türkiye yılbaşı sofralarının en sevdiğin ortak tadı ne?",
    emoji: "🎊",
  },
  {
    id: 35,
    category: "winter",
    categoryLabel: "Yılbaşı & Kış Özel",
    question:
      "Şu an parmağımızı şıklattığımızda ikimizi montlarımız ve atkılarımızla dünyanın herhangi bir karlı şehrine ışınlayabilsek; ışıklı sokaklarında el ele yürümek için nereyi seçerdin?",
    hint: "Prag, Viyana, Kars, Şahdağ, Rovaniemi ya da bambaşka bir yer?",
    emoji: "🧣",
  },
  {
    id: 36,
    category: "winter",
    categoryLabel: "Yılbaşı & Kış Özel",
    question:
      "Geride bıraktığımız bu yılda ikimizin yaşadığı anlar arasından tek bir kareyi çerçeveletip yılbaşı ağacına süs olarak asacak olsak, hangi anımızı seçerdin?",
    hint: "O anı düşününce yüzünde ilk ne beliriyor?",
    emoji: "🖼️",
  },
  {
    id: 37,
    category: "winter",
    categoryLabel: "Yılbaşı & Kış Özel",
    question:
      "Yeni yılda ikimizin birlikte ilk kez deneyeceği, '2027 bizim için bunu yaptığımız yıl olsun' dediğin ortak bir deneyim veya küçük bir macera seçsen bu ne olurdu?",
    hint: "Bir seyahat, bir hobi ya da çılgın bir hafta sonu planı!",
    emoji: "🗺️",
  },
  {
    id: 38,
    category: "winter",
    categoryLabel: "Yılbaşı & Kış Özel",
    question:
      "Dışarıda Kıbrıs kış yağmuru cama vururken mutfağa birlikte girip, evi mis gibi kokutacak tek bir kış yemeği veya tatlısı pişirsek ne yapardık?",
    hint: "Tarçınlı elmalı kek mi, dumanı üstünde bir çorba mı, düşbere mi?",
    emoji: "🥧",
  },
  {
    id: 39,
    category: "winter",
    categoryLabel: "Yılbaşı & Kış Özel",
    question:
      "Karşındaki kişiye parayla satın alınamayacak ama 2027 boyunca her ihtiyaç duyduğunda kullanabileceği sihirli bir 'yılbaşı kuponu' hediye etsen, üstünde ne yazardı?",
    hint: "Örn: 'Sorgusuz sualsiz masaj', 'İstediğin an kahve servisi'...",
    emoji: "🎟️",
  },
  {
    id: 40,
    category: "winter",
    categoryLabel: "Yılbaşı & Kış Özel",
    question:
      "Gece yarısı geri sayım 10’dan geriye doğru başlarken, yeni yılda ikimiz için içinden geçireceğin en içten dilek ne olur? Şimdi gözlerimin içine bakıp ipucu verir misin?",
    hint: "Mutlu Yıllar Furkan & Şems! 🎄✨",
    emoji: "🥂",
  },

  // ============================================================================
  // 5. "Hangisini Seçerdin?" (10 Cards — Fun & Thought-Provoking Dilemmas, IDs 41–50)
  // ============================================================================
  {
    id: 41,
    category: "dilemma",
    categoryLabel: "Hangisini Seçerdin?",
    question:
      "Hayatının geri kalanında hep kar yağışlı, şömineli ve kazaklı bir kış mevsiminde yaşamak mı; yoksa hiç bitmeyen ılık bir Akdeniz bahar-yazında yaşamak mı?",
    hint: "Mont ve bot tutkusu mu kazanır, yoksa deniz ve terlik mi?",
    emoji: "❄️",
  },
  {
    id: 42,
    category: "dilemma",
    categoryLabel: "Hangisini Seçerdin?",
    question:
      "Ayda sadece bir kez dünyanın istediğin noktasına anında ışınlanabilmek mi; yoksa her gün zamanı yalnızca 10 dakika geriye sarabilmek mi?",
    hint: "Bavulsuz dünya turu mu, yoksa günlük küçük pişmanlıkları silmek mi?",
    emoji: "⚡",
  },
  {
    id: 43,
    category: "dilemma",
    categoryLabel: "Hangisini Seçerdin?",
    question:
      "Girdiğin her ortama ruh haline uyan kusursuz bir fon müziğinin hafifçe eşlik etmesi mi; yoksa yediğin her yemeğin anne eli değmiş gibi taptaze ve efsane lezzetli olması mı?",
    hint: "Hayatın film müziği mi, yoksa ömür boyu gurme ziyafet mi?",
    emoji: "🎵",
  },
  {
    id: 44,
    category: "dilemma",
    categoryLabel: "Hangisini Seçerdin?",
    question:
      "Denize sıfır, dalga sesleriyle uyandığın cam tavanlı küçük bir sahil evi mi; yoksa çam ormanının ortasında, bulutların üstünde izole bir dağ kulübesi mi?",
    hint: "Sabah kahveni hangi manzaraya karşı yudumlamak isterdin?",
    emoji: "🏔️",
  },
  {
    id: 45,
    category: "dilemma",
    categoryLabel: "Hangisini Seçerdin?",
    question:
      "Dünyadaki bütün dilleri ana dilin gibi akıcı konuşabilmek mi; yoksa eline aldığın her müzik aletini ustalıkla çalabilmek mi?",
    hint: "Her ülkede yerli gibi sohbet mi, yoksa büyüleyici bir sahne yeteneği mi?",
    emoji: "🎸",
  },
  {
    id: 46,
    category: "dilemma",
    categoryLabel: "Hangisini Seçerdin?",
    question:
      "İkimizin hiç plan yapmadan arabaya atlayıp haritasız çıkacağı 10 günlük sürpriz bir rota mı; yoksa her detayı, oteli ve restoranı önceden ayarlanmış lüks bir tatil mi?",
    hint: "Spontane macera ruhu mu, sıfır stres konfor mu?",
    emoji: "🚗",
  },
  {
    id: 47,
    category: "dilemma",
    categoryLabel: "Hangisini Seçerdin?",
    question:
      "Sadece 5 saat uyuyup her sabah 10 saat uyumuş gibi zinde uyanabilmek mi; yoksa ne kadar yersen ye vücudunun hep en sağlıklı formunda kalması mı?",
    hint: "Fazladan kazanılan saatler mi, gece yarısı sınırsız tatlı özgürlüğü mü?",
    emoji: "😴",
  },
  {
    id: 48,
    category: "dilemma",
    categoryLabel: "Hangisini Seçerdin?",
    question:
      "Çektiğin her fotoğrafın o anki kokuyu, sıcaklığı ve hissi de kaydetmesi mi; yoksa gördüğün en güzel rüyaları sabah televizyonda film gibi tekrar izleyebilmek mi?",
    hint: "Anıları beş duyuyla saklamak mı, rüya sineması mı?",
    emoji: "📷",
  },
  {
    id: 49,
    category: "dilemma",
    categoryLabel: "Hangisini Seçerdin?",
    question:
      "Ömür boyu hiç trafik, sıra ve rötar beklemeden her yere tam vaktinde varmak mı; yoksa kaybettiğin ya da nereye koyduğunu unuttuğun her eşyayı şıp diye bulmak mı?",
    hint: "Sıfır bekleme süresi mi, yoksa kaybolan kulaklık ve anahtarlara veda mı?",
    emoji: "🚦",
  },
  {
    id: 50,
    category: "dilemma",
    categoryLabel: "Hangisini Seçerdin?",
    question:
      "Geleceğe gidip 20 yıl sonraki hayatımıza sadece 3 dakika göz atmak mı; yoksa geçmişe gidip çocukluk halinle 10 dakika karşılıklı oturup çay içmek mi?",
    hint: "Merak duygusu mu ağır basar, yoksa özlem mi?",
    emoji: "🕰️",
  },

  // ============================================================================
  // 6. "Ne Kadar Tanıyorsun?" (10 Cards — Partner Guessing Prompts, IDs 51–60)
  // ============================================================================
  {
    id: 51,
    category: "knowme",
    categoryLabel: "Ne Kadar Tanıyorsun?",
    question:
      "Sence ben internetin ve elektriğin olmadığı ıssız bir dağ kulübesinde 3 gün mahsur kalsam, ilk saatten itibaren en çok neyin eksikliğini çekerim?",
    hint: "Cevabı aklında tut, bakalım partnerin tek atışta bilecek mi!",
    emoji: "🏕️",
  },
  {
    id: 52,
    category: "knowme",
    categoryLabel: "Ne Kadar Tanıyorsun?",
    question:
      "Günlük hayatta normalde sakin kalsam bile benim en hızlı sabrımın taştığı, beni içten içe en kolay sinir eden küçük detay sence nedir?",
    hint: "Doğru bilirse bu turda kocaman bir alkışı hak ediyor!",
    emoji: "😤",
  },
  {
    id: 53,
    category: "knowme",
    categoryLabel: "Ne Kadar Tanıyorsun?",
    question:
      "Sence ikimiz bilmediğimiz yeni bir ülkeye tatile gidecek olsak, uçak bileti alındıktan hemen sonra benim ilk araştıracağım veya planlayacağım şey ne olur?",
    hint: "Kahveciler mi, gezilecek sokaklar mı, yoksa ulaşım rotası mı?",
    emoji: "🧳",
  },
  {
    id: 54,
    category: "knowme",
    categoryLabel: "Ne Kadar Tanıyorsun?",
    question:
      "Keyfim kaçık ya da enerjim düşük olduğunda, ben hiç söylemesem bile beni 10 dakikada kendine getirecek en garantili şey sence nedir?",
    hint: "Yemek mi, sarılmak mı, yalnız kalmak mı, yoksa komik bir şey mi?",
    emoji: "🔋",
  },
  {
    id: 55,
    category: "knowme",
    categoryLabel: "Ne Kadar Tanıyorsun?",
    question:
      "Şu an bana sürpriz bir hediye alacak olsan ve bütçe sınırı olmasa, benim gözlerimi en çok parlatacak şey sence ne olurdu?",
    hint: "Pahalı bir eşya mı, yoksa çok spesifik bir düşünce mi?",
    emoji: "🎁",
  },
  {
    id: 56,
    category: "knowme",
    categoryLabel: "Ne Kadar Tanıyorsun?",
    question:
      "Sence benim dışarıdan sert veya mesafeli göründüğüm ama aslında içten içe pamuk gibi yumuşadığım en gizli zaafım nedir?",
    hint: "İpucunu gözlerinden kopya çekmeden tahmin etsin!",
    emoji: "🧸",
  },
  {
    id: 57,
    category: "knowme",
    categoryLabel: "Ne Kadar Tanıyorsun?",
    question:
      "Bir restoranda menüyü elime aldığımda saatlerce baksam bile dönüp dolaşıp sipariş etme ihtimalim en yüksek olan o klasik lezzet sence hangisi?",
    hint: "Menüye bakıp yine bildiğini okuyanlar kulübü!",
    emoji: "📖",
  },
  {
    id: 58,
    category: "knowme",
    categoryLabel: "Ne Kadar Tanıyorsun?",
    question:
      "Sence ben tamamen başka bir meslek seçecek olsaydım ve eğitim-maddi hiçbir engel olmasaydı, bugün ne iş yapıyor olurdum?",
    hint: "Gizli kalmış hayal mesleğini bakalım yakalayabilecek mi?",
    emoji: "🎨",
  },
  {
    id: 59,
    category: "knowme",
    categoryLabel: "Ne Kadar Tanıyorsun?",
    question:
      "Ben yalan söylemeye veya senden tatlı bir sürpriz saklamaya çalıştığımda beni ele veren ilk mimik ya da hareket sence ne oluyor?",
    hint: "Gülmemek için dudak ısırma mı, yoksa göz kaçırma mı?",
    emoji: "🕵️",
  },
  {
    id: 60,
    category: "knowme",
    categoryLabel: "Ne Kadar Tanıyorsun?",
    question:
      "Sence seninle ilgili benim en çok hoşuma giden, başkalarına seni anlatırken gururla veya gülümseyerek ilk söyleyeceğim özelliğin hangisi?",
    hint: "Önce tahmin etsin, sonra gerçek cevabını açıkla!",
    emoji: "💫",
  },

  // ============================================================================
  // 7. "Lezzet & Sofra" (10 Cards — Food, Coffee & Kitchen Rituals, IDs 61–70)
  // ============================================================================
  {
    id: 61,
    category: "food",
    categoryLabel: "Lezzet & Sofra",
    question:
      "Dışarıda bardaktan boşanırcasına yağmur yağarken eve yorgun argın geldiğinde, önünde dumanı tüterek belirmesini isteyeceğin o bir numaralı 'ruh doyuran' ev yemeği hangisi?",
    hint: "Yanına eşlikçi olarak turşu mu, yoğurt mu, sıcak ekmek mi?",
    emoji: "🍲",
  },
  {
    id: 62,
    category: "food",
    categoryLabel: "Lezzet & Sofra",
    question:
      "Mutfakta büyük bir özgüvenle girişip sonunda tam bir felakete ya da komediye dönüşen en unutulmaz yemek/tatlı denemen neydi?",
    hint: "Yanık kokusu, taşan tencere ya da tuz-şeker karışıklığı itirafları!",
    emoji: "🍳",
  },
  {
    id: 63,
    category: "food",
    categoryLabel: "Lezzet & Sofra",
    question:
      "Güne başlarken seni gerçekten ayıltan ve keyfini yerine getiren o vazgeçilmez çay veya kahve ritüelin tam olarak nasıl? Bardak seçimin bile fark ettirir mi?",
    hint: "İnce belli/armudu çay mı, sert filtre kahve mi, köpüklü Türk kahvesi mi?",
    emoji: "☕",
  },
  {
    id: 64,
    category: "food",
    categoryLabel: "Lezzet & Sofra",
    question:
      "Gece saat 01.30’da aniden bastıran açlık krizinde mutfağa süzüldüğünde hazırlamaktan gizlice en çok keyif aldığın suçlu lezzet (guilty pleasure) hangisi?",
    hint: "Eritilmiş peynirli tost mu, soslu makarna mı, tatlı kaçamağı mı?",
    emoji: "🥪",
  },
  {
    id: 65,
    category: "food",
    categoryLabel: "Lezzet & Sofra",
    question:
      "Türkiye, Azerbaycan ve Kıbrıs mutfaklarından en sevdiğin birer lezzeti alıp tek bir efsanevi akşam sofrasında birleştirsen; başlangıç, ana yemek ve tatlı ne olurdu?",
    hint: "Hellim, şah pilav, mantı, yaprak sarma, şeftali kebabı, paklava...",
    emoji: "🍽️",
  },
  {
    id: 66,
    category: "food",
    categoryLabel: "Lezzet & Sofra",
    question:
      "Çocukken kokusunu alır almaz mutfağa koştuğun, bugün bile bir yerde kokusunu duyduğunda seni anında o yıllara ışınlayan yemek veya hamur işi hangisi?",
    hint: "Fırından yeni çıkmış kek, pişi, qutab ya da anne köftesi?",
    emoji: "🥐",
  },
  {
    id: 67,
    category: "food",
    categoryLabel: "Lezzet & Sofra",
    question:
      "Hafta sonu acelesiz, müziğin kısık sesle çaldığı ideal bir ikili kahvaltı sofrası kuruyoruz: masada olmazsa olmaz dediğin 3 şey nedir?",
    hint: "Biri çayları demliyor, diğeri yumurtanın başında!",
    emoji: "🧀",
  },
  {
    id: 68,
    category: "food",
    categoryLabel: "Lezzet & Sofra",
    question:
      "Herkesin bayıla bayıla yediği ama senin bir türlü ısınamadığın ya da tam tersi çoğu kişinin burun kıvırdığı ama senin çok sevdiğin o tartışmalı yiyecek ne?",
    hint: "Damak tadı kırmızı çizgileri masaya yatırılıyor!",
    emoji: "🌶️",
  },
  {
    id: 69,
    category: "food",
    categoryLabel: "Lezzet & Sofra",
    question:
      "İkimiz bu kış bir akşam telefonları sessize alıp sıfırdan el açması ya da bol emekli bir tarif deneyecek olsak, mutfakta neye meydan okurduk?",
    hint: "Hamur yoğurma ve doğrama görevlerini şimdiden paylaşalım!",
    emoji: "🥟",
  },
  {
    id: 70,
    category: "food",
    categoryLabel: "Lezzet & Sofra",
    question:
      "Bugüne kadar bir seyahatte, küçük bir esnaf lokantasında ya da sokak tezgâhında yediğin ve tadını hâlâ unutamadığın en efsane şey neydi?",
    hint: "Sırf onu tekrar yemek için bile o şehre gidilir dediğin lezzet!",
    emoji: "🌮",
  },

  // ============================================================================
  // 8. "Film & Evren" (10 Cards — Movies, Series & Games, IDs 71–80)
  // ============================================================================
  {
    id: 71,
    category: "universe",
    categoryLabel: "Film & Evren",
    question:
      "Karlı bir şatoda geçen 'Knives Out' tarzı bir cinayet gizemi filminin içinde olsak; sence aramızda katili ilk kim çözer, kim kesinlikle yanlış şüpheliye takılıp kalır?",
    hint: "İpuçlarını birleştiren dedektif kim, ortalığı karıştıran kim?",
    emoji: "🔍",
  },
  {
    id: 72,
    category: "universe",
    categoryLabel: "Film & Evren",
    question:
      "Sevdiğin bir dizi, film ya da oyun evreninin içine tam 1 haftalığına konuk karakter olarak girebilsen, tehlikesizce gezmek ve atmosferini yaşamak için hangisini seçerdin?",
    hint: "Orada ilk kimin kapısını çalar ya da hangi mekâna uğrardın?",
    emoji: "🌌",
  },
  {
    id: 73,
    category: "universe",
    categoryLabel: "Film & Evren",
    question:
      "Aynı günü tekrar tekrar yaşadığın bir zaman döngüsü (time-loop) filmine sıkışsan; ilk panik geçtikten sonra o sonsuz günü nasıl değerlendirmeye başlardın?",
    hint: "Yeni bir yetenek mi öğrenirdin, yoksa çılgın deneyler mi yapardın?",
    emoji: "🔄",
  },
  {
    id: 74,
    category: "universe",
    categoryLabel: "Film & Evren",
    question:
      "İkimiz zorlu bulmacalar ve engellerle dolu bir co-op macera oyununun (It Takes Two gibi) içine düşsek; sence hangi konuda harika bir takım olurduk, nerede birbirimize bağırırdık?",
    hint: "Zamanlamalı zıplama bölümlerinde kim kimi bekler?",
    emoji: "🎮",
  },
  {
    id: 75,
    category: "universe",
    categoryLabel: "Film & Evren",
    question:
      "Zombi salgını ya da kıyamet sonrası (post-apocalyptic) bir gerilim senaryosu başlasa; ilk 48 saatte bizim hayatta kalma planımız ne olurdu ve sence kaçıncı bölüme kadar sağ kalırdık?",
    hint: "Kıbrıs bir ada olduğu için avantajlı mıyız yoksa kapana mı kısıldık?",
    emoji: "🧟",
  },
  {
    id: 76,
    category: "universe",
    categoryLabel: "Film & Evren",
    question:
      "Hafızandan sadece tek bir filmi, diziyi ya da oyunu tamamen silip bu gece ilk kez izliyormuş/oynuyormuş heyecanıyla sıfırdan deneyimleme şansın olsa hangisini seçerdin?",
    hint: "Finalindeki ters köşeyi ilk kez yaşamanın tadı paha biçilemez!",
    emoji: "🧠",
  },
  {
    id: 77,
    category: "universe",
    categoryLabel: "Film & Evren",
    question:
      "Bir soygun (heist) filminin ekibini kuruyoruz: ikimizin bu plandaki kod adları ve görevleri ne olurdu? (Beyin takımı, kılık değiştiren, sürücü, teknoloji uzmanı...)",
    hint: "Plan bozulduğunda doğaçlama kurtarışı kim yapar?",
    emoji: "💼",
  },
  {
    id: 78,
    category: "universe",
    categoryLabel: "Film & Evren",
    question:
      "Psikolojik gerilim veya korku filminde ıssız bir kış evindeyken alt kattan tuhaf bir tıkırtı gelse; eline fener alıp bakmaya inen kişi mi olurdun, kapıyı kilitleyip bekleyen mi?",
    hint: "Korku filmlerindeki klasik hataları yapmayacağımıza emin miyiz?",
    emoji: "🔦",
  },
  {
    id: 79,
    category: "universe",
    categoryLabel: "Film & Evren",
    question:
      "Bugüne kadar izlediğin filmler veya diziler arasında 'Keşke sonu böyle bitmeseydi, ben yazsam şöyle bitirirdim' dediğin en unutulmaz yapım hangisi?",
    hint: "Senarist koltuğu bu akşam sende!",
    emoji: "🎬",
  },
  {
    id: 80,
    category: "universe",
    categoryLabel: "Film & Evren",
    question:
      "Gece battaniyeyi çekip art arda 3 film izleyeceğimiz bir kış maratonu yapsak; seçeceğin seri ya da üçleme hangisi olurdu?",
    hint: "Yüzüklerin Efendisi, Harry Potter, Nolan filmleri ya da gizem seçkisi?",
    emoji: "📽️",
  },

  // ============================================================================
  // 9. "İtiraf & Küçük Sırlar" (10 Cards — Innocent Confessions & Quirks, IDs 81–90)
  // ============================================================================
  {
    id: 81,
    category: "confessions",
    categoryLabel: "İtiraf & Küçük Sırlar",
    question:
      "Benimle ilk tanıştığın zaman içinden geçirdiğin ilk izlenim neydi ve zamanla beni tanıdıkça en çok hangi düşüncen tamamen değişti?",
    hint: "Dürüstlük serbest, ilk günkü tahminler ortaya dökülsün!",
    emoji: "👀",
  },
  {
    id: 82,
    category: "confessions",
    categoryLabel: "İtiraf & Küçük Sırlar",
    question:
      "Çocukken yaptığın, o zamanlar dünyanın en büyük suçuymuş gibi korktuğun ama bugün hatırladıkça gülümseyerek anlattığın en komik yaramazlık ya da beyaz yalan neydi?",
    hint: "Kırılan bir eşya mı, saklanan karne mi, gizli kaçamak mı?",
    emoji: "🙈",
  },
  {
    id: 83,
    category: "confessions",
    categoryLabel: "İtiraf & Küçük Sırlar",
    question:
      "Evde tek başınayken yaptığın, dışarıdan biri görse çok tuhaf veya komik bulacağı ama sana aşırı keyif veren küçük bir alışkanlığın var mı?",
    hint: "Kendi kendine sesli konuşmak, ayna karşısı konserleri...",
    emoji: "🎤",
  },
  {
    id: 84,
    category: "confessions",
    categoryLabel: "İtiraf & Küçük Sırlar",
    question:
      "Eskiden 'Ben bunu asla sevmem / asla yapmam' deyip büyük konuştuğun ama sonradan müptelası olduğun bir alışkanlık, müzik ya da uğraş var mı?",
    hint: "Büyük lokma ye ama büyük konuşma kartı!",
    emoji: "🙊",
  },
  {
    id: 85,
    category: "confessions",
    categoryLabel: "İtiraf & Küçük Sırlar",
    question:
      "Benim farkında olmadan sık sık yaptığım ve senin dışarıdan belli etmesen bile içten içe çok tatlı bulduğun küçük bir huyum veya kelimem hangisi?",
    hint: "Duyması en kalp ısıtan küçük itiraf!",
    emoji: "🥰",
  },
  {
    id: 86,
    category: "confessions",
    categoryLabel: "İtiraf & Küçük Sırlar",
    question:
      "Bir ortama girdiğinde konuyu hiç bilmediğin halde bozuntuya vermeyip 'Hıı evet, kesinlikle!' diyerek geçiştirdiğin komik bir an yaşadın mı?",
    hint: "İkna kabiliyeti yüksek kurtarış anıları!",
    emoji: "🎭",
  },
  {
    id: 87,
    category: "confessions",
    categoryLabel: "İtiraf & Küçük Sırlar",
    question:
      "Telefonunun ekran süresinde ya da YouTube/Instagram algoritmanda gece uyumadan önce izlemekten kendini alamadığın en alakasız, tuhaf içerik türü ne?",
    hint: "Halı yıkama videoları mı, doğada kulübe yapanlar mı, yemek videoları mı?",
    emoji: "📲",
  },
  {
    id: 88,
    category: "confessions",
    categoryLabel: "İtiraf & Küçük Sırlar",
    question:
      "Bugüne kadar aldığın bir hediyeyi veya ikramı hiç beğenmediğin halde kırmamak için dünyanın en mutlu insanı gibi rol yaptığın bir an oldu mu?",
    hint: "Oscar ödüllü kibarlık performansları!",
    emoji: "🎀",
  },
  {
    id: 89,
    category: "confessions",
    categoryLabel: "İtiraf & Küçük Sırlar",
    question:
      "İkimizin arasında yaşanmış bir olayda o an haklı çıkmak için inat ettiğin ama sonradan içten içe 'Aslında o haklıydı galiba' dediğin tatlı bir an var mı?",
    hint: "Yılbaşı gecesi barış ve itiraf dokunulmazlığı var!",
    emoji: "🏳️",
  },
  {
    id: 90,
    category: "confessions",
    categoryLabel: "İtiraf & Küçük Sırlar",
    question:
      "Yetişkin bir insan olmana rağmen hâlâ tam olarak nasıl yapıldığını anlamadığın veya her seferinde ertelediğin o 'yetişkin işi' nedir?",
    hint: "Resmi evrak işleri, ütü, bitki bakımı ya da banka prosedürleri?",
    emoji: "📋",
  },

  // ============================================================================
  // 10. "Sıcak Koltuk" (10 Cards — Quick, Direct & Playful Rapid-Fire, IDs 91–100)
  // ============================================================================
  {
    id: 91,
    category: "hotseat",
    categoryLabel: "Sıcak Koltuk",
    question:
      "Bende ilk fark ettiğin ama o an dile getirmediğin ilk küçük detay neydi? Düşünmeden aklına gelen ilk şeyi söyle!",
    hint: "5 saniye kuralı: fazla filtrelemeden ilk cevabı ver!",
    emoji: "⚡",
  },
  {
    id: 92,
    category: "hotseat",
    categoryLabel: "Sıcak Koltuk",
    question:
      "Şu an önümüzde sihirli kırmızı bir buton olsa ve basınca ikimizi bu akşamlığına herhangi bir yere ışınlasa, nereyi seçerdin?",
    hint: "İlk aklına düşen yer neresi oldu?",
    emoji: "🔴",
  },
  {
    id: 93,
    category: "hotseat",
    categoryLabel: "Sıcak Koltuk",
    question:
      "Bu yıl ikimizin birlikte yaşadığı tüm anlar arasından en favori tek sahnen hangisi?",
    hint: "Gözünün önüne ilk gelen o kareyi anlat!",
    emoji: "📸",
  },
  {
    id: 94,
    category: "hotseat",
    categoryLabel: "Sıcak Koltuk",
    question:
      "Şu anki ruh halini ve bu akşamımızın modunu sadece tek bir kelimeyle (ya da bir şarkı adıyla) nasıl özetlersin?",
    hint: "Tek kelime, net his!",
    emoji: "✨",
  },
  {
    id: 95,
    category: "hotseat",
    categoryLabel: "Sıcak Koltuk",
    question:
      "Yarın sabahtan itibaren bütün sorumluluklar 3 günlüğüne iptal olsa, sabah uyanınca bana ilk ne teklif ederdin?",
    hint: "Alarm yok, iş yok, tamamen özgürüz!",
    emoji: "☀️",
  },
  {
    id: 96,
    category: "hotseat",
    categoryLabel: "Sıcak Koltuk",
    question:
      "İkimiz bir ikili olarak bir yarışma programına katılsak; bilgi yarışmasında mı, yemek yarışmasında mı, yoksa hayatta kalma parkurunda mı şampiyon olurduk?",
    hint: "Kupayı hangisinde eve getiriyoruz?",
    emoji: "🏆",
  },
  {
    id: 97,
    category: "hotseat",
    categoryLabel: "Sıcak Koltuk",
    question:
      "Benimle ilgili seni her seferinde istemsizce gülümseten en karakteristik özelliğim ne?",
    hint: "İçinden geçen ilk samimi cevap!",
    emoji: "😊",
  },
  {
    id: 98,
    category: "hotseat",
    categoryLabel: "Sıcak Koltuk",
    question:
      "Şu an ikimize ortak bir yeni yıl mottosu seçsen, 2027’nin manşeti ne olurdu?",
    hint: "Kısa, akılda kalıcı ve tamamen bize özel!",
    emoji: "🗞️",
  },
  {
    id: 99,
    category: "hotseat",
    categoryLabel: "Sıcak Koltuk",
    question:
      "Birlikte yaşlanınca sence ikimiz mahallenin nasıl bir çifti olacağız? Hızlıca 3 sıfatla tarif et!",
    hint: "Çay demleyen neşeli çift mi, dünyayı gezen enerjik ikili mi?",
    emoji: "👵",
  },
  {
    id: 100,
    category: "hotseat",
    categoryLabel: "Sıcak Koltuk",
    question:
      "100. kart özel sorusu: Şu an karşımdaki kişiye bu yıl hayatında olduğu için tek bir cümleyle teşekkür etsen, ne söylersin?",
    hint: "Göz göze, içten bir kapanış cümlesi! ❤️",
    emoji: "🎄",
  },
];
