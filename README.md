# গরুর ফার্ম ওয়েবসাইট

React ও Vite দিয়ে তৈরি একটি গরুর ফার্মের ওয়েবসাইট। প্রাকৃতিক দুধ, গরুর প্রজাতি ও পণ্য সম্পর্কে তথ্য এবং যোগাযোগ ফর্ম রয়েছে।

## চালানোর নিয়ম

```bash
npm install
npm run dev
```

ব্রাউজারে খুলুন: [http://localhost:5173](http://localhost:5173)

## প্রোডাকশন বিল্ড

```bash
npm run build
npm run preview
```

## সাইটের অংশসমূহ

- **হোম** – হিরো সেকশন ও সংক্ষিপ্ত পরিচয়
- **আমাদের সম্পর্কে** – ফার্মের নীতি (প্রাকৃতিক খাবার, পরিষ্কার পরিবেশ, তাজা দুধ)
- **গরু** – গরুর প্রজাতি (লাল সিন্ধি, হলস্টেইন, সাহিওয়াল, দেশি)
- **পণ্য** – তাজা দুধ, দই, ঘি
- **যোগাযোগ** – ঠিকানা, ফোন ও ফর্ম

## Netlify এ হোস্ট করার নিয়ম

### উপায় ১: GitHub দিয়ে (সবচেয়ে সহজ)

1. **GitHub এ প্রজেক্ট আপলোড করুন**
   - [github.com](https://github.com) এ লগইন করুন
   - নতুন রিপোজিটরি বানান (Create repository)
   - প্রজেক্ট ফোল্ডার খুলে টার্মিনালে চালান:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

2. **Netlify এ সাইট বানান**
   - [netlify.com](https://netlify.com) এ যান ও লগইন করুন (GitHub দিয়ে সাইন আপ করতে পারেন)
   - **Add new site** → **Import an existing project**
   - **GitHub** চয়ন করে আপনার রিপোজিটরি সিলেক্ট করুন
   - Build settings এমন থাকলেই হবে (প্রজেক্টে `netlify.toml` আছে):
     - **Build command:** `npm run build`
     - **Publish directory:** `dist`
   - **Deploy site** চাপুন

3. কয়েক মিনিট পর সাইট লাইভ হবে। Netlify একটা লিংক দেবে (যেমন: `random-name-123.netlify.app`)।

### উপায় ২: ড্র্যাগ অ্যান্ড ড্রপ (GitHub ছাড়া)

1. নিজের কম্পিউটারে বিল্ড নিন:
   ```bash
   npm install
   npm run build
   ```
2. প্রজেক্ট ফোল্ডারে `dist` নামের ফোল্ডার তৈরি হবে।
3. [app.netlify.com](https://app.netlify.com) এ যান → **Add new site** → **Deploy manually**
4. **dist** ফোল্ডারটাকে টেনে Netlify এর বক্সে ছেড়ে দিন (ড্র্যাগ অ্যান্ড ড্রপ)।
5. ডিপ্লয় শেষ হলে সাইটের লিংক পাবেন।

> **নোট:** ড্র্যাগ অ্যান্ড ড্রপ করলে পরে কোড আপডেট করলে আবার বিল্ড করে নতুন `dist` ড্র্যাগ করতে হবে। GitHub দিয়ে কানেক্ট করলে প্রতিবার `git push` করলেই অটো ডিপ্লয় হয়।

## টেকনোলজি

- React 19
- Vite 7
- CSS (কোনো অতিরিক্ত UI লাইব্রেরি নেই)
