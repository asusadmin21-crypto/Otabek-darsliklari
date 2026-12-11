# Buyruq generatori

Chap tomonda forma (ariza turi, buyruq raqami, xodim, sanalar, asos), o'ng tomonda hujjat jonli ko'rinishda (PDF yoki Word). Tayyor hujjatni PDF yoki .docx qilib yuklab olish mumkin. Hammasi brauzerda ishlaydi, server kerak emas. Kiritilgan ma'lumotlar brauzerda (localStorage) saqlanadi.

```bash
npm install
npm run dev     # http://localhost:5173
```

## Tuzilishi

- `src/templates.ts` — ariza turlari, maydonlar va buyruq matni (yangi tur shu yerga qo'shiladi)
- `src/pdf.ts` — PDF (pdfmake)
- `src/word.ts` — Word .docx (docx)
- `src/App.tsx` — forma va preview
