# Job Filter Engine - Free Demo Deployment

Bu proje domain almadan once ucretsiz canli demo olarak yayinlanabilir.

## 1. Git Kur

Git bu bilgisayarda henuz bulunmuyor. Kurulum:

https://git-scm.com/download/win

Kurulumda varsayilan ayarlari kullanabilirsin.

## 2. GitHub'a Yukle

GitHub'da yeni bir repository ac:

https://github.com/new

Onerilen repo adi:

`job-filter-engine`

Sonra bu klasorde terminal acip:

```powershell
git init
git add .
git commit -m "Initial Job Filter Engine prototype"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADIN/job-filter-engine.git
git push -u origin main
```

## 3. Render Free Web Service

Render'a gir:

https://render.com/

GitHub ile baglan, `job-filter-engine` reposunu sec.

Build command bos kalabilir.

Start command:

```bash
npm start
```

Render `PORT` degerini otomatik verir.

## 4. Database

Render'da free PostgreSQL olusturup `DATABASE_URL` environment variable olarak bagla.

Database yoksa uygulama seed/mock ilanlarla calisir. Database baglaninca ayni API gercek veri deposuna hazir olur.

## 5. LinkedIn

LinkedIn verisi icin dogrudan sayfa kazima yapmayacagiz. Resmi LinkedIn Talent Solutions erisimi veya approved provider/API key geldiginde Render environment variables kismina sunlari ekle:

```bash
LINKEDIN_PROVIDER_API_KEY=...
LINKEDIN_PROVIDER_BASE_URL=...
```

Bu iki deger gelince API otomatik LinkedIn provider moduna gecer.

## 6. Domain Sonra

Demo yayindayken Render sana gecici bir URL verir.

Domaini daha sonra aliriz ve DNS uzerinden bu Render servisine baglariz.
