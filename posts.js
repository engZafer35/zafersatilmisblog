const posts = [
  {
    id: "remove-duplicate-chars",
    title: "C ile String İçinde Tekrarlanan Karakterleri Temizleme",
    sourceFile: "C interview Questions/removeDuplicate string.txt",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Bu çözümde bir metin içindeki tekrar eden karakterleri kaldırmak için çift döngü yaklaşımı kullanılıyor. Her karakterin kendinden önce görünüp görünmediği kontrol ediliyor.",
    preview:
      "İlk döngü bütün karakterleri gezerken, iç döngü ilgili karakterin daha önce işlenip işlenmediğini arıyor. Eğer karakter ilk kez görülüyorsa sonuç dizisinin bir sonraki pozisyonuna yazılıyor. Bu yöntem sade ve okunabilir bir temel sunuyor; özellikle string manipülasyon sorularında mantık akışını net göstermesi açısından faydalı.",
    content: [
      "Fonksiyonun ana fikri oldukça yalın: metni soldan sağa gezerken her karakterin daha önce görülüp görülmediğini kontrol etmek.",
      "İç döngü, mevcut karakterin önceki tüm karakterlerle karşılaştırmasını yapıyor. Eğer eşleşme bulunmazsa karakter korunuyor ve dizi içinde öne taşınıyor.",
      "Bu teknik O(n^2) karmaşıklığa sahip olsa da mülakat tipi sorular için mantığı anlaşılır bir çözüm sunuyor. Gelişmiş versiyonlarda ASCII tabloyu kullanan bir sayaç dizisiyle daha hızlı çözümler üretilebilir.",
      "Ayrıca bu yaklaşım in-place çalıştığı için ek bir büyük tampon ihtiyacı doğurmuyor."
    ]
  },
  {
    id: "dynamic-2d-array-c",
    title: "C Dilinde Dinamik 2D Dizi Tahsisi",
    sourceFile: "C interview Questions/dynamically allocate a 2D array in C.txt",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "2 boyutlu bir diziyi tek parça bellek bloğu olarak ayırıp pointer aritmetiğiyle erişmek, C'de performanslı ve cache dostu bir yöntemdir.",
    preview:
      "Örnekte `malloc(r * c * sizeof(int))` ile tek bir lineer alan ayrılıyor ve hücre erişimi `*(arr + i*c + j)` ifadesiyle yapılıyor. Bu yöntem hem bellek yerleşimi açısından düzenli bir yapı sağlar hem de çok boyutlu veriyi düşük seviyede yönetmeyi öğretir.",
    content: [
      "Dinamik 2D dizi oluştururken satır-satır pointer dizisi yerine tek blok ayırmak çoğu zaman daha iyi bir bellek lokalitesi sağlar.",
      "Satır ve sütun indekslerini lineer adrese dönüştürmek için klasik formül `i * c + j` kullanılır. Bu formül, her satırın `c` kadar eleman içerdiği varsayımıyla çalışır.",
      "Kod örneği önce bu alanı sıralı değerlerle doldurup ardından bastırarak erişimin doğru kurulduğunu doğruluyor.",
      "Gerçek projede bu yaklaşımı kullanırken `malloc` dönüşü kontrol edilmeli ve iş bittiğinde `free(arr)` ile bellek serbest bırakılmalıdır."
    ]
  },
  {
    id: "reverse-string-pointer",
    title: "Pointer Kullanarak String Ters Çevirme",
    sourceFile: "C interview Questions/reverseString.txt",
    image:
      "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "String ters çevirme problemi, pointer mantığını ve bellek üzerinde doğrudan işlem yapmayı pratik etmek için ideal bir klasik sorudur.",
    preview:
      "Başlangıç (`begin`) ve bitiş (`end`) işaretçileri kullanılarak karakterler karşılıklı olarak swap edilir. Döngü dizinin yarısına kadar ilerlediği için işlem verimli tamamlanır. Bu yaklaşım, C'de pointer aritmetiğine hakimiyet kazanmak için güçlü bir alıştırmadır.",
    content: [
      "Fonksiyon önce `strlen` ile uzunluğu bulur, ardından iki pointer tanımlar: biri ilk karakteri, diğeri son karakteri işaret eder.",
      "Her adımda iki uçtaki karakterler yer değiştirir. Sonra `begin` bir adım ileri, `end` bir adım geri alınır.",
      "Dizi ortasına ulaşıldığında tüm karakterler ters çevrilmiş olur. Bu teknik ekstra dizi kullanmadan yerinde dönüşüm yapar.",
      "Gömülü tarafta benzer işlemler, protokol paketlerini parse ederken veya log formatlarını işlerken sıkça karşımıza çıkar."
    ]
  },
  {
    id: "decimal-to-binary",
    title: "Ondalıktan İkiliye Dönüşüm Mantığı",
    sourceFile: "C interview Questions/decToBinary.txt",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Bir tam sayıyı ikili gösterime çevirmek için en temel yöntem, sayıyı sürekli 2'ye bölüp kalanları bir dizide toplamaktır.",
    preview:
      "Her bölüm işleminde kalan değer (0 veya 1) kaydedilir. İşlem sonunda kalanlar tersten okunarak doğru binary çıktı elde edilir. Bu yaklaşım dijital sistemler ve bit seviyesinde düşünme için temel bir yapı taşıdır.",
    content: [
      "Algoritma `while (n > 0)` döngüsüyle çalışır. Her adımda `n % 2` o anki en düşük anlamlı biti verir.",
      "Aynı anda `n = n / 2` ile sayı küçültülür ve bir sonraki bit elde edilir.",
      "Döngü sonunda bitler ters sırada oluştuğu için çıktı dizi sonundan başa doğru basılır.",
      "Mikrodenetleyici uygulamalarında register analizi yaparken bu düşünce biçimi oldukça kritiktir."
    ]
  },
  {
    id: "quadratic-root-finder",
    title: "İkinci Dereceden Denklem Köklerini Hesaplama",
    sourceFile: "C interview Questions/find_roots.txt",
    image:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Diskriminant tabanlı kök hesabı, matematiksel formülü C fonksiyonuna doğru çevirebilme pratiği sunar.",
    preview:
      "Örnekte `sqrt(b*b - 4*a*c)` ile diskriminantın karekökü alınıyor ve iki farklı kök pointer üzerinden geri döndürülüyor. Sayısal hesaplarda doğru tür seçimi (`double`) ve işlem sırası önemlidir.",
    content: [
      "Fonksiyon, katsayıları aldıktan sonra önce diskriminant bileşenini hesaplıyor.",
      "Ardından klasik formül kullanılarak iki kök ayrı ayrı üretilip `root1` ve `root2` adreslerine yazılıyor.",
      "Bu yöntemde dikkat edilmesi gereken iki nokta var: diskriminantın negatif olma ihtimali ve `a` katsayısının sıfır olmaması.",
      "Üretim kodunda bu kontroller eklenerek fonksiyon daha güvenli hale getirilebilir."
    ]
  },
  {
    id: "word-sorting-basics",
    title: "Kelime Dizilerini Basit Karşılaştırma ile Sıralama",
    sourceFile: "C interview Questions/sort_words.txt",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Kelime listelerini sıralarken swap tabanlı basit yaklaşımlar, algoritma mantığını anlatmak için iyi bir başlangıçtır.",
    preview:
      "Bu örnekte kelimeler ilk karaktere göre karşılaştırılıyor ve gerekli durumlarda adresler yer değiştiriyor. Öğretici bir başlangıç olsa da gerçek kullanımda `strcmp` ile tam kelime karşılaştırması yapmak daha doğru sonuç verir.",
    content: [
      "Fonksiyon iki iç içe döngü ile tüm kelime çiftlerini karşılaştırarak ilerliyor.",
      "Karşılaştırma şartı sadece ilk karaktere bakıyor; bu nedenle alfabetik sıralama için sınırlı bir doğruluk sunuyor.",
      "Yine de pointer değişimi (`char *adr`) ile swap işlemini açık biçimde göstermesi öğretici bir avantaj.",
      "Bir sonraki adım olarak karşılaştırma mantığını `strcmp` tabanına taşıyıp daha gerçekçi bir sıralama elde edebilirsin."
    ]
  }
];
