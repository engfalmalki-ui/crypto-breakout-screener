# Crypto Breakout Screener Dashboard MVP

نسخة أولى للتجربة على الجوال والمتصفح. البيانات حالياً Mock Data، والمرحلة الجاية نربط API حقيقي.

## التشغيل المحلي
```bash
npm install
npm run dev
```
افتح: http://localhost:3000

## الخطة القادمة
1. إضافة API route: `/api/scan`
2. ربط CoinGecko/CoinMarketCap للـ price/volume/market cap
3. إضافة حساب RSI/EMA/MACD
4. حفظ الإشارات في Supabase
5. إرسال Telegram alerts
