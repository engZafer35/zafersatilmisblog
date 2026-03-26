# Blog Site

Bu proje sade ve genişletilebilir bir kişisel blog arayüzüdür.

## Çalıştırma

1. `index.html` dosyasını tarayıcıda aç.
2. Kartlardan birine tıklayıp detay sayfasına geç.

## Yeni yazı ekleme

Yeni yazı eklemek için `posts.js` içindeki `posts` dizisine aşağıdaki yapıda bir obje ekle:

```js
{
  id: "benzersiz-id",
  title: "Yazı başlığı",
  sourceFile: "Kaynak dosya yolu",
  image: "https://...",
  excerpt: "Kısa özet",
  preview: "Kart içinde görünecek birkaç paragraf",
  content: [
    "Detay sayfasındaki paragraf 1",
    "Detay sayfasındaki paragraf 2"
  ]
}
```

`id` alanı benzersiz olmalıdır. Detay bağlantısı bu alana göre kurulur.
