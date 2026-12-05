# Class 12 – Registration API

Node.js, Express ও MongoDB দিয়ে বানানো একটা Registration API।
Password সরাসরি সেভ না করে **bcrypt** দিয়ে hash করে রাখা হয়।

## ব্যবহৃত প্যাকেজ
- express
- mongoose
- bcrypt
- dotenv
- nodemon

## ফোল্ডার স্ট্রাকচার
```
├── models/
│   └── registrationSchema.js   # MongoDB Schema
├── index.js                    # Server ও Route
├── .env.example                # কোন কোন env variable লাগবে
└── package.json
```

## কীভাবে চালাবেন
1. `npm install`
2. `.env.example` কপি করে `.env` বানান, নিজের MongoDB তথ্য বসান
3. `npm start`

## API

### POST `/registration`
**Body (JSON):**
```json
{
  "username": "abir",
  "email": "abir@gmail.com",
  "password": "12345678"
}
```
- কোনো ফিল্ড খালি থাকলে → `{ "error": "invalid info" }`
- সফল হলে → password hash করে Database-এ সেভ হয়
