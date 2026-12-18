window.TRIG_BANK_BATCHES = window.TRIG_BANK_BATCHES || {};
window.TRIG_BANK_BATCHES.batch2 = [
  {
    "id": 61,
    "code": "TRG-061",
    "level": "L1",
    "cognitiveTag": "C2 - Memahami",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Aturan Sinus Dasar",
    "grade": "Kelas 10",
    "indicator": "Menentukan panjang sisi segitiga sembarang menggunakan aturan sinus secara langsung.",
    "question": "Perhatikan gambar segitiga $ABC$ berikut. Diketahui panjang sisi $BC = 8\\text{ cm}$, besar $\\angle A = 30^\\circ$, dan besar $\\angle B = 45^\\circ$. Panjang sisi $AC$ adalah ....",
    "options": {
      "A": "$4\\sqrt{2}\\text{ cm}$",
      "B": "$4\\sqrt{3}\\text{ cm}$",
      "C": "$8\\sqrt{2}\\text{ cm}$",
      "D": "$8\\sqrt{3}\\text{ cm}$",
      "E": "$16\\sqrt{2}\\text{ cm}$"
    },
    "answer": "C",
    "explanation": "Gunakan aturan sinus pada $\\triangle ABC$:\n$$\\frac{AC}{\\sin B} = \\frac{BC}{\\sin A}$$\nSubstitusikan nilai yang diketahui:\n$$\\frac{AC}{\\sin 45^\\circ} = \\frac{8}{\\sin 30^\\circ}$$\n$$AC = \\frac{8 \\cdot \\frac{1}{2}\\sqrt{2}}{\\frac{1}{2}} = 8\\sqrt{2}\\text{ cm}$$\nJadi, panjang sisi $AC$ adalah $8\\sqrt{2}\\text{ cm}$ (C).",
    "hasDiagram": true,
    "diagram": {
      "type": "general-triangle",
      "caption": "Segitiga ABC dengan BC = 8 cm, ∠A = 30°, dan ∠B = 45°",
      "vertices": ["A", "B", "C"],
      "sidesRatio": [15.45, 8, 11.31],
      "sideLabels": { "BC": "8 cm", "AC": "?" },
      "angleLabels": { "A": "30°", "B": "45°" },
      "fill": true
    }
  },
  {
    "id": 62,
    "code": "TRG-062",
    "level": "L1",
    "cognitiveTag": "C1 - Mengingat",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Rumus Aturan Kosinus",
    "grade": "Kelas 10",
    "indicator": "Mengidentifikasi bentuk rumus aturan kosinus yang tepat pada segitiga sembarang.",
    "question": "Pada suatu segitiga $PQR$ dengan panjang sisi di hadapan sudut $P$, $Q$, dan $R$ berturut-turut adalah $p$, $q$, dan $r$, pernyataan aturan kosinus yang benar untuk menyatakan $q^2$ adalah ....",
    "options": {
      "A": "$q^2 = p^2 + r^2 - 2pr\\cos Q$",
      "B": "$q^2 = p^2 + r^2 + 2pr\\cos Q$",
      "C": "$q^2 = p^2 + r^2 - pr\\cos Q$",
      "D": "$q^2 = p^2 + r^2 - 2pr\\sin Q$",
      "E": "$q^2 = p^2 - r^2 + 2pr\\cos Q$"
    },
    "answer": "A",
    "explanation": "Menurut aturan kosinus pada segitiga $PQR$, kuadrat panjang suatu sisi sama dengan jumlah kuadrat dua sisi lainnya dikurangi dua kali hasil kali kedua sisi tersebut dengan kosinus sudut yang diapitnya.\nSudut yang diapit oleh sisi $p$ dan $r$ adalah sudut $Q$, sehingga:\n$$q^2 = p^2 + r^2 - 2pr\\cos Q$$\nJadi, pernyataan yang benar adalah (A).",
    "hasDiagram": false
  },
  {
    "id": 63,
    "code": "TRG-063",
    "level": "L1",
    "cognitiveTag": "C2 - Memahami",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Luas Segitiga (Sisi-Sudut-Sisi)",
    "grade": "Kelas 10",
    "indicator": "Menghitung luas segitiga apabila diketahui dua sisi dan satu sudut apitnya.",
    "question": "Diketahui segitiga $ABC$ dengan panjang sisi $a = 10\\text{ cm}$, $b = 12\\text{ cm}$, dan besar $\\angle C = 30^\\circ$. Luas segitiga $ABC$ adalah ....",
    "options": {
      "A": "$15\\text{ cm}^2$",
      "B": "$20\\text{ cm}^2$",
      "C": "$30\\sqrt{3}\\text{ cm}^2$",
      "D": "$30\\text{ cm}^2$",
      "E": "$60\\text{ cm}^2$"
    },
    "answer": "D",
    "explanation": "Luas segitiga yang diketahui dua sisi dan sudut apitnya adalah:\n$$L = \\frac{1}{2} \\cdot a \\cdot b \\cdot \\sin C$$\nSubstitusikan $a = 10$, $b = 12$, dan $C = 30^\\circ$:\n$$L = \\frac{1}{2}(10)(12)\\sin 30^\\circ = 60 \\cdot \\frac{1}{2} = 30\\text{ cm}^2$$\nJadi, luas segitiga $ABC$ adalah $30\\text{ cm}^2$ (D).",
    "hasDiagram": false
  },
  {
    "id": 64,
    "code": "TRG-064",
    "level": "L1",
    "cognitiveTag": "C2 - Memahami",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Aturan Kosinus Dasar (SAS)",
    "grade": "Kelas 10",
    "indicator": "Menghitung panjang sisi ketiga segitiga dengan aturan kosinus jika diketahui dua sisi dan sudut apitnya.",
    "question": "Perhatikan gambar segitiga $PQR$ berikut. Diketahui panjang sisi $PQ = 5\\text{ cm}$, $PR = 8\\text{ cm}$, dan besar $\\angle P = 60^\\circ$. Panjang sisi $QR$ adalah ....",
    "options": {
      "A": "$6\\text{ cm}$",
      "B": "$7\\text{ cm}$",
      "C": "$\\sqrt{69}\\text{ cm}$",
      "D": "$9\\text{ cm}$",
      "E": "$\\sqrt{129}\\text{ cm}$"
    },
    "answer": "B",
    "explanation": "Gunakan aturan kosinus pada $\\triangle PQR$:\n$$QR^2 = PQ^2 + PR^2 - 2(PQ)(PR)\\cos P$$\n$$QR^2 = 5^2 + 8^2 - 2(5)(8)\\cos 60^\\circ$$\n$$QR^2 = 25 + 64 - 80\\left(\\frac{1}{2}\\right) = 89 - 40 = 49$$\n$$QR = \\sqrt{49} = 7\\text{ cm}$$\nJadi, panjang sisi $QR$ adalah $7\\text{ cm}$ (B).",
    "hasDiagram": true,
    "diagram": {
      "type": "general-triangle",
      "caption": "Segitiga PQR dengan PQ = 5 cm, PR = 8 cm, dan ∠P = 60°",
      "vertices": ["P", "Q", "R"],
      "sidesRatio": [5, 7, 8],
      "sideLabels": { "AB": "5 cm", "BC": "?", "AC": "8 cm" },
      "angleLabels": { "A": "60°" },
      "fill": true
    }
  },
  {
    "id": 65,
    "code": "TRG-065",
    "level": "L1",
    "cognitiveTag": "C2 - Memahami",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Aturan Sinus dan Lingkaran Luar Segitiga",
    "grade": "Kelas 10",
    "indicator": "Menentukan jari-jari lingkaran luar segitiga menggunakan perluasan aturan sinus.",
    "question": "Diketahui segitiga $ABC$ dengan panjang sisi $a = 12\\text{ cm}$ dan besar $\\angle A = 30^\\circ$. Panjang jari-jari lingkaran luar segitiga $ABC$ adalah ....",
    "options": {
      "A": "$3\\text{ cm}$",
      "B": "$4\\text{ cm}$",
      "C": "$6\\text{ cm}$",
      "D": "$6\\sqrt{3}\\text{ cm}$",
      "E": "$12\\text{ cm}$"
    },
    "answer": "E",
    "explanation": "Berdasarkan perluasan aturan sinus, hubungan panjang sisi, sudut di hadapannya, dan jari-jari lingkaran luar $R$ adalah:\n$$\\frac{a}{\\sin A} = 2R \\implies R = \\frac{a}{2\\sin A}$$\nSubstitusikan $a = 12$ dan $A = 30^\\circ$:\n$$R = \\frac{12}{2 \\cdot \\frac{1}{2}} = \\frac{12}{1} = 12\\text{ cm}$$\nJadi, panjang jari-jari lingkaran luar segitiga $ABC$ adalah $12\\text{ cm}$ (E).",
    "hasDiagram": false
  },
  {
    "id": 66,
    "code": "TRG-066",
    "level": "L1",
    "cognitiveTag": "C2 - Memahami",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Jenis Segitiga Berdasarkan Aturan Kosinus",
    "grade": "Kelas 10",
    "indicator": "Mengklasifikasikan jenis segitiga (lancip, siku-siku, atau tumpul) menggunakan nilai kosinus sudut terbesarnya.",
    "question": "Panjang sisi-sisi sebuah segitiga $ABC$ berturut-turut adalah $a = 6\\text{ cm}$, $b = 8\\text{ cm}$, dan $c = 11\\text{ cm}$. Dengan menggunakan aturan kosinus pada sudut terbesarnya ($\\angle C$), jenis segitiga tersebut adalah ....",
    "options": {
      "A": "segitiga lancip karena $\\cos C > 0$",
      "B": "segitiga siku-siku karena $\\cos C = 0$",
      "C": "segitiga tumpul karena $\\cos C = -\\frac{7}{32} < 0$",
      "D": "segitiga tumpul karena $\\cos C = \\frac{7}{32} > 0$",
      "E": "segitiga lancip karena $\\cos C = -\\frac{7}{32} < 0$"
    },
    "answer": "C",
    "explanation": "Sudut terbesar berada di hadapan sisi terpanjang, yaitu $c = 11\\text{ cm}$.\nDengan aturan kosinus:\n$$\\cos C = \\frac{a^2 + b^2 - c^2}{2ab} = \\frac{6^2 + 8^2 - 11^2}{2(6)(8)} = \\frac{36 + 64 - 121}{96} = -\\frac{21}{96} = -\\frac{7}{32}$$\nKarena $\\cos C < 0$, maka $90^\\circ < C < 180^\\circ$ (sudut tumpul).\nJadi, segitiga tersebut adalah segitiga tumpul karena $\\cos C = -\\frac{7}{32} < 0$ (C).",
    "hasDiagram": false
  },
  {
    "id": 67,
    "code": "TRG-067",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Aturan Sinus dengan Penentuan Sudut Ketiga",
    "grade": "Kelas 10",
    "indicator": "Menerapkan sifat jumlah sudut segitiga dan aturan sinus untuk menentukan panjang sisi segitiga.",
    "question": "Perhatikan gambar segitiga $ABC$ di bawah ini. Diketahui panjang sisi $AB = 12\\text{ cm}$, $\\angle A = 45^\\circ$, dan $\\angle B = 75^\\circ$. Panjang sisi $BC$ adalah ....",
    "options": {
      "A": "$4\\sqrt{3}\\text{ cm}$",
      "B": "$4\\sqrt{6}\\text{ cm}$",
      "C": "$6\\sqrt{2}\\text{ cm}$",
      "D": "$6\\sqrt{6}\\text{ cm}$",
      "E": "$8\\sqrt{3}\\text{ cm}$"
    },
    "answer": "B",
    "explanation": "Tentukan terlebih dahulu besar $\\angle C$:\n$$\\angle C = 180^\\circ - (45^\\circ + 75^\\circ) = 60^\\circ$$\nTerapkan aturan sinus pada $\\triangle ABC$:\n$$\\frac{BC}{\\sin A} = \\frac{AB}{\\sin C}$$\n$$\\frac{BC}{\\sin 45^\\circ} = \\frac{12}{\\sin 60^\\circ}$$\n$$BC = \\frac{12 \\cdot \\frac{1}{2}\\sqrt{2}}{\\frac{1}{2}\\sqrt{3}} = \\frac{12\\sqrt{2}}{\\sqrt{3}} = \\frac{12\\sqrt{6}}{3} = 4\\sqrt{6}\\text{ cm}$$\nJadi, panjang sisi $BC$ adalah $4\\sqrt{6}\\text{ cm}$ (B).",
    "hasDiagram": true,
    "diagram": {
      "type": "general-triangle",
      "caption": "Segitiga ABC dengan AB = 12 cm, ∠A = 45°, dan ∠B = 75°",
      "vertices": ["A", "B", "C"],
      "sidesRatio": [12, 9.8, 13.38],
      "sideLabels": { "AB": "12 cm", "BC": "?" },
      "angleLabels": { "A": "45°", "B": "75°" },
      "fill": true
    }
  },
  {
    "id": 68,
    "code": "TRG-068",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Kasus Ambigu Aturan Sinus",
    "grade": "Kelas 10",
    "indicator": "Menentukan banyak segitiga yang mungkin dibentuk pada kasus sisi-sisi-sudut (SSA) menggunakan aturan sinus.",
    "question": "Diketahui pada segitiga $ABC$, panjang sisi $a = 7\\text{ cm}$, sisi $b = 10\\text{ cm}$, dan besar $\\angle A = 30^\\circ$. Banyak segitiga berbeda yang dapat dibentuk beserta alasan yang tepat adalah ....",
    "options": {
      "A": "tidak ada segitiga karena $a < b\\sin A$",
      "B": "tepat $1$ segitiga siku-siku karena $a = b\\sin A$",
      "C": "tepat $1$ segitiga karena $a \\ge b$",
      "D": "tepat $2$ segitiga karena $a > b > b\\sin A$",
      "E": "tepat $2$ segitiga karena $b\\sin A < a < b$"
    },
    "answer": "E",
    "explanation": "Hitung terlebih dahulu tinggi minimum dari titik $C$ terhadap sisi $c$:\n$$h = b\\sin A = 10 \\cdot \\sin 30^\\circ = 10 \\cdot \\frac{1}{2} = 5\\text{ cm}$$\nBandingkan nilai $h$, $a$, dan $b$:\n$$5 < 7 < 10 \\implies b\\sin A < a < b$$\nDari aturan sinus diperoleh $\\sin B = \\frac{b\\sin A}{a} = \\frac{5}{7} \\in (0, 1)$, yang menghasilkan dua sudut valid: $B_1$ (lancip) dan $B_2 = 180^\\circ - B_1$ (tumpul), dengan $A + B_2 < 180^\\circ$ karena $a < b \\implies A < B_1$.\nJadi, dapat dibentuk tepat $2$ segitiga karena $b\\sin A < a < b$ (E).",
    "hasDiagram": false
  },
  {
    "id": 69,
    "code": "TRG-069",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Aturan Kosinus Mencari Besar Sudut (SSS)",
    "grade": "Kelas 10",
    "indicator": "Menentukan besar sudut segitiga jika diketahui panjang ketiga sisinya menggunakan aturan kosinus.",
    "question": "Diketahui segitiga $KLM$ dengan panjang sisi $KL = 5\\text{ cm}$, $LM = 7\\text{ cm}$, dan $KM = 3\\text{ cm}$. Besar $\\angle MKL$ adalah ....",
    "options": {
      "A": "$120^\\circ$",
      "B": "$135^\\circ$",
      "C": "$150^\\circ$",
      "D": "$60^\\circ$",
      "E": "$30^\\circ$"
    },
    "answer": "A",
    "explanation": "Sudut $MKL$ berada di titik $K$ dengan sisi di hadapannya adalah $LM = 7\\text{ cm}$.\nGunakan aturan kosinus:\n$$\\cos(\\angle MKL) = \\frac{KL^2 + KM^2 - LM^2}{2 \\cdot KL \\cdot KM}$$\n$$\\cos(\\angle MKL) = \\frac{5^2 + 3^2 - 7^2}{2(5)(3)} = \\frac{25 + 9 - 49}{30} = \\frac{-15}{30} = -\\frac{1}{2}$$\nKarena $0^\\circ < \\angle MKL < 180^\\circ$ dan nilai kosinusnya $-\\frac{1}{2}$, maka $\\angle MKL = 120^\\circ$.\nJadi, jawabannya adalah (A).",
    "hasDiagram": false
  },
  {
    "id": 70,
    "code": "TRG-070",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Lingkaran Luar dan Sudut Segitiga Lancip",
    "grade": "Kelas 10",
    "indicator": "Menentukan jari-jari lingkaran luar dan besar sudut ketiga segitiga lancip menggunakan aturan sinus.",
    "question": "Perhatikan gambar segitiga lancip $ABC$ yang terletak di dalam lingkaran luarnya berikut. Diketahui panjang $BC = 8\\sqrt{3}\\text{ cm}$, $AC = 8\\sqrt{2}\\text{ cm}$, dan $\\angle B = 45^\\circ$. Panjang jari-jari lingkaran luar ($R$) dan besar $\\angle C$ berturut-turut adalah ....",
    "options": {
      "A": "$R = 8\\text{ cm}$ dan $\\angle C = 15^\\circ$",
      "B": "$R = 16\\text{ cm}$ dan $\\angle C = 75^\\circ$",
      "C": "$R = 8\\sqrt{2}\\text{ cm}$ dan $\\angle C = 60^\\circ$",
      "D": "$R = 8\\text{ cm}$ dan $\\angle C = 75^\\circ$",
      "E": "$R = 4\\sqrt{2}\\text{ cm}$ dan $\\angle C = 75^\\circ$"
    },
    "answer": "D",
    "explanation": "Gunakan perluasan aturan sinus pada sisi $AC$ dan $\\angle B$:\n$$2R = \\frac{AC}{\\sin B} = \\frac{8\\sqrt{2}}{\\frac{1}{2}\\sqrt{2}} = 16 \\implies R = 8\\text{ cm}$$\nSelanjutnya tentukan $\\angle A$ menggunakan sisi $BC = 8\\sqrt{3}\\text{ cm}$:\n$$\\sin A = \\frac{BC}{2R} = \\frac{8\\sqrt{3}}{16} = \\frac{\\sqrt{3}}{2}$$\nKarena $\\triangle ABC$ merupakan segitiga lancip, maka $\\angle A = 60^\\circ$.\nDengan demikian, $\\angle C = 180^\\circ - (45^\\circ + 60^\\circ) = 75^\\circ$.\nJadi, $R = 8\\text{ cm}$ dan $\\angle C = 75^\\circ$ (D).",
    "hasDiagram": true,
    "diagram": {
      "type": "general-triangle",
      "caption": "Segitiga lancip ABC di dalam lingkaran luar berjari-jari R",
      "vertices": ["A", "B", "C"],
      "sidesRatio": [15.45, 13.86, 11.31],
      "sideLabels": { "BC": "8√3 cm", "AC": "8√2 cm" },
      "angleLabels": { "B": "45°" },
      "circumcircle": true,
      "circumradiusLabel": "R",
      "fill": true
    }
  },
  {
    "id": 71,
    "code": "TRG-071",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Luas Segitiga (Sudut-Sisi-Sudut)",
    "grade": "Kelas 10",
    "indicator": "Menghitung luas segitiga apabila diketahui panjang satu sisi dan dua sudut menggunakan rumus luas trigonometri.",
    "question": "Diketahui segitiga $ABC$ dengan panjang sisi $c = 12\\text{ cm}$, besar $\\angle A = 30^\\circ$, dan besar $\\angle C = 120^\\circ$. Luas segitiga $ABC$ adalah ....",
    "options": {
      "A": "$12\\sqrt{3}\\text{ cm}^2$",
      "B": "$18\\sqrt{3}\\text{ cm}^2$",
      "C": "$24\\sqrt{3}\\text{ cm}^2$",
      "D": "$36\\text{ cm}^2$",
      "E": "$36\\sqrt{3}\\text{ cm}^2$"
    },
    "answer": "A",
    "explanation": "Tentukan terlebih dahulu besar $\\angle B$:\n$$\\angle B = 180^\\circ - (30^\\circ + 120^\\circ) = 30^\\circ$$\nGunakan rumus luas segitiga sudut-sisi-sudut:\n$$L = \\frac{c^2 \\cdot \\sin A \\cdot \\sin B}{2\\sin C}$$\n$$L = \\frac{12^2 \\cdot \\sin 30^\\circ \\cdot \\sin 30^\\circ}{2\\sin 120^\\circ} = \\frac{144 \\cdot \\frac{1}{2} \\cdot \\frac{1}{2}}{2 \\cdot \\frac{1}{2}\\sqrt{3}} = \\frac{36}{\\sqrt{3}} = 12\\sqrt{3}\\text{ cm}^2$$\nJadi, luas segitiga $ABC$ adalah $12\\sqrt{3}\\text{ cm}^2$ (A).",
    "hasDiagram": false
  },
  {
    "id": 72,
    "code": "TRG-072",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Rumus Heron dan Sinus Sudut Segitiga",
    "grade": "Kelas 10",
    "indicator": "Menghubungkan rumus Heron dan rumus luas sinus untuk menentukan nilai sinus sudut segitiga.",
    "question": "Diketahui panjang sisi-sisi segitiga $ABC$ adalah $a = 13\\text{ cm}$, $b = 14\\text{ cm}$, dan $c = 15\\text{ cm}$. Nilai $\\sin A$ adalah ....",
    "options": {
      "A": "$\\frac{3}{5}$",
      "B": "$\\frac{12}{13}$",
      "C": "$\\frac{56}{65}$",
      "D": "$\\frac{4}{5}$",
      "E": "$\\frac{14}{15}$"
    },
    "answer": "D",
    "explanation": "Hitung setengah keliling segitiga $ABC$:\n$$s = \\frac{13 + 14 + 15}{2} = 21\\text{ cm}$$\nDengan rumus Heron, luas segitiga $ABC$ adalah:\n$$L = \\sqrt{s(s - a)(s - b)(s - c)} = \\sqrt{21(8)(7)(6)} = \\sqrt{7^2 \\cdot 3^2 \\cdot 16} = 7 \\cdot 3 \\cdot 4 = 84\\text{ cm}^2$$\nHubungkan dengan rumus luas $L = \\frac{1}{2}bc\\sin A$:\n$$84 = \\frac{1}{2}(14)(15)\\sin A = 105\\sin A \\implies \\sin A = \\frac{84}{105} = \\frac{4}{5}$$\nJadi, nilai $\\sin A$ adalah $\\frac{4}{5}$ (D).",
    "hasDiagram": false
  },
  {
    "id": 73,
    "code": "TRG-073",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Luas Jajargenjang dengan Trigonometri",
    "grade": "Kelas 10",
    "indicator": "Menghitung luas jajargenjang apabila diketahui keliling, perbandingan sisi, dan besar satu sudutnya.",
    "question": "Perhatikan gambar jajargenjang $ABCD$ berikut. Diketahui keliling jajargenjang $ABCD$ adalah $36\\text{ cm}$, perbandingan panjang sisi $AB : AD = 5 : 4$, dan besar $\\angle BAD = 120^\\circ$. Luas jajargenjang $ABCD$ adalah ....",
    "options": {
      "A": "$20\\sqrt{3}\\text{ cm}^2$",
      "B": "$40\\text{ cm}^2$",
      "C": "$40\\sqrt{3}\\text{ cm}^2$",
      "D": "$80\\text{ cm}^2$",
      "E": "$80\\sqrt{3}\\text{ cm}^2$"
    },
    "answer": "C",
    "explanation": "Misalkan $AB = 5x$ dan $AD = 4x$. Dari keliling jajargenjang:\n$$2(AB + AD) = 36 \\implies 2(5x + 4x) = 36 \\implies 18x = 36 \\implies x = 2$$\nSehingga $AB = 10\\text{ cm}$ dan $AD = 8\\text{ cm}$.\nLuas jajargenjang adalah dua kali luas $\\triangle ABD$:\n$$L_{ABCD} = AB \\cdot AD \\cdot \\sin(\\angle BAD) = 10 \\cdot 8 \\cdot \\sin 120^\\circ = 80 \\cdot \\frac{\\sqrt{3}}{2} = 40\\sqrt{3}\\text{ cm}^2$$\nJadi, luas jajargenjang $ABCD$ adalah $40\\sqrt{3}\\text{ cm}^2$ (C).",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Jajargenjang ABCD dengan AB : AD = 5 : 4 dan ∠BAD = 120°",
      "points": [
        { "id": "A", "x": 0, "y": 0, "label": "A", "dot": true },
        { "id": "B", "x": 10, "y": 0, "label": "B", "dot": true },
        { "id": "C", "x": 6, "y": 6.93, "label": "C", "dot": true },
        { "id": "D", "x": -4, "y": 6.93, "label": "D", "dot": true }
      ],
      "polygons": [
        { "points": ["A", "B", "C", "D"], "fill": "rgba(79,70,229,0.08)", "stroke": "#4f46e5" }
      ],
      "segments": [
        { "from": "A", "to": "B", "label": "5x", "color": "indigo" },
        { "from": "B", "to": "C", "color": "indigo" },
        { "from": "C", "to": "D", "color": "indigo" },
        { "from": "D", "to": "A", "label": "4x", "color": "indigo" }
      ],
      "angles": [
        { "vertex": "A", "from": "B", "to": "D", "label": "120°", "color": "rose" }
      ]
    }
  },
  {
    "id": 74,
    "code": "TRG-074",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Luas Segi-n Beraturan dalam Lingkaran",
    "grade": "Kelas 10",
    "indicator": "Menghitung luas segi banyak beraturan yang dilukis di dalam lingkaran menggunakan rumus luas segitiga trigonometri.",
    "question": "Sebuah segi delapan beraturan (oktagon) dilukis di dalam lingkaran berjari-jari $6\\text{ cm}$ sehingga seluruh titik sudutnya terletak pada keliling lingkaran tersebut. Luas segi delapan beraturan tersebut adalah ....",
    "options": {
      "A": "$18\\sqrt{2}\\text{ cm}^2$",
      "B": "$36\\sqrt{2}\\text{ cm}^2$",
      "C": "$72\\text{ cm}^2$",
      "D": "$72\\sqrt{3}\\text{ cm}^2$",
      "E": "$72\\sqrt{2}\\text{ cm}^2$"
    },
    "answer": "E",
    "explanation": "Segi delapan beraturan dapat dibagi menjadi $8$ segitiga sama kaki kongruen dengan panjang dua sisi sama dengan jari-jari $r = 6\\text{ cm}$ dan sudut pusat:\n$$\\theta = \\frac{360^\\circ}{8} = 45^\\circ$$\nLuas segi delapan beraturan adalah:\n$$L = 8 \\times \\frac{1}{2} r^2 \\sin 45^\\circ = 4(6^2)\\left(\\frac{\\sqrt{2}}{2}\\right) = 4(36)\\left(\\frac{\\sqrt{2}}{2}\\right) = 72\\sqrt{2}\\text{ cm}^2$$\nJadi, luas segi delapan beraturan tersebut adalah $72\\sqrt{2}\\text{ cm}^2$ (E).",
    "hasDiagram": false
  },
  {
    "id": 75,
    "code": "TRG-075",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Luas Segi Empat dari Diagonal dan Sudut Apit",
    "grade": "Kelas 10",
    "indicator": "Menentukan luas segi empat berdasarkan panjang kedua diagonal dan sudut perpotongannya.",
    "question": "Sebuah taman berbentuk segi empat $ABCD$ memiliki panjang diagonal $AC = 14\\text{ m}$ dan $BD = 12\\text{ m}$. Jika kedua diagonal tersebut berpotongan membentuk sudut $135^\\circ$, maka luas taman tersebut adalah ....",
    "options": {
      "A": "$21\\sqrt{2}\\text{ m}^2$",
      "B": "$42\\sqrt{2}\\text{ m}^2$",
      "C": "$42\\sqrt{3}\\text{ m}^2$",
      "D": "$84\\text{ m}^2$",
      "E": "$84\\sqrt{2}\\text{ m}^2$"
    },
    "answer": "B",
    "explanation": "Luas sembarang segi empat dengan panjang diagonal $d_1, d_2$ dan sudut perpotongan $\\theta$ adalah:\n$$L = \\frac{1}{2} \\cdot d_1 \\cdot d_2 \\cdot \\sin\\theta$$\nSubstitusikan $d_1 = 14$, $d_2 = 12$, dan $\\theta = 135^\\circ$:\n$$L = \\frac{1}{2}(14)(12)\\sin 135^\\circ = 84 \\cdot \\frac{\\sqrt{2}}{2} = 42\\sqrt{2}\\text{ m}^2$$\nJadi, luas taman tersebut adalah $42\\sqrt{2}\\text{ m}^2$ (B).",
    "hasDiagram": false
  },
  {
    "id": 76,
    "code": "TRG-076",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Luas Segi Empat Sembarang (Pembagian Dua Segitiga)",
    "grade": "Kelas 10",
    "indicator": "Menghitung luas segi empat sembarang dengan membaginya menjadi dua segitiga dan menerapkan rumus luas trigonometri.",
    "question": "Perhatikan gambar segi empat $ABCD$ berikut. Diketahui panjang $AB = 6\\text{ cm}$, $BC = 8\\text{ cm}$, $CD = 12\\text{ cm}$, $\\angle ABC = 90^\\circ$, dan $\\angle ACD = 60^\\circ$. Luas segi empat $ABCD$ adalah ....",
    "options": {
      "A": "$(24 + 15\\sqrt{3})\\text{ cm}^2$",
      "B": "$(24 + 30\\sqrt{2})\\text{ cm}^2$",
      "C": "$(48 + 30\\sqrt{3})\\text{ cm}^2$",
      "D": "$(24 + 30\\sqrt{3})\\text{ cm}^2$",
      "E": "$(24 + 60\\sqrt{3})\\text{ cm}^2$"
    },
    "answer": "D",
    "explanation": "Bagi segi empat $ABCD$ menjadi $\\triangle ABC$ dan $\\triangle ACD$ menggunakan diagonal $AC$.\nPada $\\triangle ABC$ yang siku-siku di $B$:\n$$AC = \\sqrt{AB^2 + BC^2} = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ cm}$$\n$$L_{\\triangle ABC} = \\frac{1}{2} \\cdot AB \\cdot BC = \\frac{1}{2}(6)(8) = 24\\text{ cm}^2$$\nPada $\\triangle ACD$:\n$$L_{\\triangle ACD} = \\frac{1}{2} \\cdot AC \\cdot CD \\cdot \\sin(\\angle ACD) = \\frac{1}{2}(10)(12)\\sin 60^\\circ = 60 \\cdot \\frac{\\sqrt{3}}{2} = 30\\sqrt{3}\\text{ cm}^2$$\nJadi, luas segi empat $ABCD$ adalah $(24 + 30\\sqrt{3})\\text{ cm}^2$ (D).",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Segi empat ABCD dengan ∠ABC = 90°, AB = 6 cm, BC = 8 cm, CD = 12 cm, dan ∠ACD = 60°",
      "points": [
        { "id": "A", "x": 0, "y": 6, "label": "A", "dot": true },
        { "id": "B", "x": 0, "y": 0, "label": "B", "dot": true },
        { "id": "C", "x": 8, "y": 0, "label": "C", "dot": true },
        { "id": "D", "x": 9.44, "y": 11.91, "label": "D", "dot": true }
      ],
      "polygons": [
        { "points": ["A", "B", "C", "D"], "fill": "rgba(13,148,136,0.08)", "stroke": "#0d9488" }
      ],
      "segments": [
        { "from": "A", "to": "B", "label": "6 cm", "color": "teal" },
        { "from": "B", "to": "C", "label": "8 cm", "color": "teal" },
        { "from": "C", "to": "D", "label": "12 cm", "color": "teal" },
        { "from": "D", "to": "A", "color": "teal" },
        { "from": "A", "to": "C", "dashed": true, "color": "indigo" }
      ],
      "angles": [
        { "vertex": "B", "from": "C", "to": "A", "rightAngle": true, "color": "slate" },
        { "vertex": "C", "from": "D", "to": "A", "label": "60°", "color": "rose" }
      ]
    }
  },
  {
    "id": 77,
    "code": "TRG-077",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Aturan Kosinus pada Diagonal Jajargenjang",
    "grade": "Kelas 10",
    "indicator": "Menerapkan aturan kosinus untuk menentukan hubungan panjang kedua diagonal jajargenjang.",
    "question": "Sebuah jajargenjang $PQRS$ memiliki panjang sisi $PQ = 8\\text{ cm}$, $PS = 5\\text{ cm}$, dan besar $\\angle SPQ = 60^\\circ$. Nilai $PR^2 - QS^2$ adalah ....",
    "options": {
      "A": "$80$",
      "B": "$40$",
      "C": "$49$",
      "D": "$129$",
      "E": "$178$"
    },
    "answer": "A",
    "explanation": "Pada $\\triangle PQS$ dengan $\\angle SPQ = 60^\\circ$:\n$$QS^2 = PQ^2 + PS^2 - 2(PQ)(PS)\\cos 60^\\circ = 8^2 + 5^2 - 2(8)(5)\\left(\\frac{1}{2}\\right) = 89 - 40 = 49$$\nKarena sudut berdekatan pada jajargenjang saling berpelurus, maka $\\angle PQR = 180^\\circ - 60^\\circ = 120^\\circ$ dan $QR = PS = 5\\text{ cm}$.\nPada $\\triangle PQR$:\n$$PR^2 = PQ^2 + QR^2 - 2(PQ)(QR)\\cos 120^\\circ = 8^2 + 5^2 - 2(8)(5)\\left(-\\frac{1}{2}\\right) = 89 + 40 = 129$$\nMaka $PR^2 - QS^2 = 129 - 49 = 80$.\nJadi, jawabannya adalah $80$ (A).",
    "hasDiagram": false
  },
  {
    "id": 78,
    "code": "TRG-078",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Gabungan Aturan Kosinus dan Aturan Sinus",
    "grade": "Kelas 10",
    "indicator": "Mengombinasikan aturan kosinus dan aturan sinus untuk menentukan nilai sinus sudut pada segitiga.",
    "question": "Pada segitiga $ABC$, diketahui panjang sisi $a = 4\\text{ cm}$, $b = 6\\text{ cm}$, dan $\\cos C = \\frac{1}{4}$. Nilai $\\sin A$ adalah ....",
    "options": {
      "A": "$\\frac{\\sqrt{10}}{4}$",
      "B": "$\\frac{\\sqrt{15}}{4}$",
      "C": "$\\frac{\\sqrt{6}}{4}$",
      "D": "$\\frac{3\\sqrt{6}}{8}$",
      "E": "$\\frac{\\sqrt{6}}{2}$"
    },
    "answer": "C",
    "explanation": "Tentukan panjang sisi $c$ dengan aturan kosinus:\n$$c^2 = a^2 + b^2 - 2ab\\cos C = 4^2 + 6^2 - 2(4)(6)\\left(\\frac{1}{4}\\right) = 16 + 36 - 12 = 40 \\implies c = 2\\sqrt{10}\\text{ cm}$$\nKarena $0^\\circ < C < 180^\\circ$, nilai $\\sin C$ positif:\n$$\\sin C = \\sqrt{1 - \\cos^2 C} = \\sqrt{1 - \\frac{1}{16}} = \\frac{\\sqrt{15}}{4}$$\nDengan aturan sinus:\n$$\\sin A = \\frac{a \\cdot \\sin C}{c} = \\frac{4 \\cdot \\frac{\\sqrt{15}}{4}}{2\\sqrt{10}} = \\frac{\\sqrt{15}}{2\\sqrt{10}} = \\frac{\\sqrt{3}}{2\\sqrt{2}} = \\frac{\\sqrt{6}}{4}$$\nJadi, nilai $\\sin A$ adalah $\\frac{\\sqrt{6}}{4}$ (C).",
    "hasDiagram": false
  },
  {
    "id": 79,
    "code": "TRG-079",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Segi Empat Tali Busur dengan Aturan Kosinus",
    "grade": "Kelas 10",
    "indicator": "Menerapkan sifat sudut berhadapan pada segi empat tali busur dan aturan kosinus untuk menentukan kosinus sudutnya.",
    "question": "Perhatikan gambar segi empat tali busur $ABCD$ berikut yang seluruh titik sudutnya terletak pada keliling lingkaran. Diketahui panjang $AB = 5\\text{ cm}$, $BC = 7\\text{ cm}$, $CD = 3\\text{ cm}$, dan $AD = 5\\text{ cm}$. Nilai $\\cos B$ adalah ....",
    "options": {
      "A": "$-\\frac{2}{5}$",
      "B": "$\\frac{1}{5}$",
      "C": "$\\frac{3}{5}$",
      "D": "$\\frac{1}{2}$",
      "E": "$\\frac{2}{5}$"
    },
    "answer": "E",
    "explanation": "Pada segi empat tali busur $ABCD$, sudut yang berhadapan saling berpelurus sehingga $\\angle D = 180^\\circ - \\angle B$, akibatnya $\\cos D = -\\cos B$.\nGunakan aturan kosinus pada $\\triangle ABC$ dan $\\triangle ACD$ untuk menyatakan $AC^2$:\n$$AC^2 = AB^2 + BC^2 - 2(AB)(BC)\\cos B = 5^2 + 7^2 - 2(5)(7)\\cos B = 74 - 70\\cos B$$\n$$AC^2 = AD^2 + CD^2 - 2(AD)(CD)\\cos D = 5^2 + 3^2 - 2(5)(3)(-\\cos B) = 34 + 30\\cos B$$\nSamakan kedua persamaan $AC^2$:\n$$74 - 70\\cos B = 34 + 30\\cos B \\implies 40 = 100\\cos B \\implies \\cos B = \\frac{40}{100} = \\frac{2}{5}$$\nJadi, nilai $\\cos B$ adalah $\\frac{2}{5}$ (E).",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Segi empat tali busur ABCD di dalam lingkaran",
      "points": [
        { "id": "O", "x": 0, "y": 0, "dot": false },
        { "id": "A", "x": -3.2, "y": 1.85, "label": "A", "dot": true },
        { "id": "B", "x": -2.12, "y": -3.03, "label": "B", "dot": true },
        { "id": "C", "x": 3.54, "y": 1.09, "label": "C", "dot": true },
        { "id": "D", "x": 1.56, "y": 3.35, "label": "D", "dot": true }
      ],
      "circles": [
        { "center": "O", "radius": 3.7, "stroke": "#94a3b8", "dashed": true }
      ],
      "polygons": [
        { "points": ["A", "B", "C", "D"], "fill": "rgba(79,70,229,0.07)", "stroke": "#4f46e5" }
      ],
      "segments": [
        { "from": "A", "to": "B", "label": "5 cm", "color": "indigo" },
        { "from": "B", "to": "C", "label": "7 cm", "color": "indigo" },
        { "from": "C", "to": "D", "label": "3 cm", "color": "indigo" },
        { "from": "D", "to": "A", "label": "5 cm", "color": "indigo" },
        { "from": "A", "to": "C", "dashed": true, "color": "slate" }
      ],
      "angles": [
        { "vertex": "B", "from": "C", "to": "A", "label": "B", "color": "rose" }
      ]
    }
  },
  {
    "id": 80,
    "code": "TRG-080",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Perbandingan Sisi, Aturan Kosinus, dan Luas Segitiga",
    "grade": "Kelas 10",
    "indicator": "Menghitung luas segitiga dari perbandingan panjang sisi dan kelilingnya menggunakan aturan kosinus.",
    "question": "Pada segitiga $ABC$, diketahui perbandingan panjang sisi $a : b : c = 7 : 8 : 13$. Jika keliling segitiga tersebut adalah $56\\text{ cm}$, maka luas segitiga $ABC$ adalah ....",
    "options": {
      "A": "$28\\sqrt{3}\\text{ cm}^2$",
      "B": "$56\\sqrt{3}\\text{ cm}^2$",
      "C": "$112\\text{ cm}^2$",
      "D": "$112\\sqrt{3}\\text{ cm}^2$",
      "E": "$14\\sqrt{3}\\text{ cm}^2$"
    },
    "answer": "B",
    "explanation": "Misalkan $a = 7k$, $b = 8k$, dan $c = 13k$. Dari keliling segitiga:\n$$7k + 8k + 13k = 56 \\implies 28k = 56 \\implies k = 2$$\nDiperoleh $a = 14\\text{ cm}$, $b = 16\\text{ cm}$, dan $c = 26\\text{ cm}$.\nTentukan besar sudut terbesar $\\angle C$ menggunakan aturan kosinus (cukup dari perbandingannya):\n$$\\cos C = \\frac{7^2 + 8^2 - 13^2}{2(7)(8)} = \\frac{49 + 64 - 169}{112} = \\frac{-56}{112} = -\\frac{1}{2} \\implies \\angle C = 120^\\circ$$\nHitung luas segitiga $ABC$:\n$$L = \\frac{1}{2}ab\\sin C = \\frac{1}{2}(14)(16)\\sin 120^\\circ = 112 \\cdot \\frac{\\sqrt{3}}{2} = 56\\sqrt{3}\\text{ cm}^2$$\nJadi, luas segitiga $ABC$ adalah $56\\sqrt{3}\\text{ cm}^2$ (B).",
    "hasDiagram": false
  },
  {
    "id": 81,
    "code": "TRG-081",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Panjang Garis Berat Segitiga (Aturan Kosinus)",
    "grade": "Kelas 10",
    "indicator": "Menentukan panjang garis berat segitiga dengan menerapkan aturan kosinus.",
    "question": "Diketahui segitiga $ABC$ dengan panjang sisi $AB = 6\\text{ cm}$, $AC = 10\\text{ cm}$, dan besar $\\angle BAC = 60^\\circ$. Jika titik $M$ merupakan titik tengah sisi $BC$, maka panjang garis berat $AM$ adalah ....",
    "options": {
      "A": "$\\sqrt{19}\\text{ cm}$",
      "B": "$2\\sqrt{19}\\text{ cm}$",
      "C": "$5\\text{ cm}$",
      "D": "$6\\text{ cm}$",
      "E": "$7\\text{ cm}$"
    },
    "answer": "E",
    "explanation": "Pertama, tentukan $BC^2$ pada $\\triangle ABC$ menggunakan aturan kosinus:\n$$BC^2 = AB^2 + AC^2 - 2(AB)(AC)\\cos 60^\\circ = 36 + 100 - 2(6)(10)\\left(\\frac{1}{2}\\right) = 76$$\nPerpanjang $AM$ hingga titik $D$ sedemikian sehingga $MD = AM$, membentuk jajargenjang $ABDC$ dengan $\\angle ABD = 180^\\circ - 60^\\circ = 120^\\circ$ dan $BD = AC = 10\\text{ cm}$ (atau gunakan dalil garis berat $AM^2 = \\frac{1}{2}AB^2 + \\frac{1}{2}AC^2 - \\frac{1}{4}BC^2$).\nSubstitusikan nilai-nilai kuadrat sisinya:\n$$AM^2 = \\frac{1}{2}(6^2) + \\frac{1}{2}(10^2) - \\frac{1}{4}(76) = 18 + 50 - 19 = 49$$\n$$AM = \\sqrt{49} = 7\\text{ cm}$$\nJadi, panjang garis berat $AM$ adalah $7\\text{ cm}$ (E).",
    "hasDiagram": false
  },
  {
    "id": 82,
    "code": "TRG-082",
    "level": "L3",
    "cognitiveTag": "C4 - Menganalisis",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Panjang Garis Bagi Sudut Segitiga dengan Luas",
    "grade": "Kelas 10",
    "indicator": "Menganalisis kekekalan luas segitiga yang terbagi oleh garis bagi sudut untuk menentukan panjang garis bagi tersebut.",
    "question": "Perhatikan gambar segitiga $ABC$ berikut. Diketahui panjang $AB = 6\\text{ cm}$, $AC = 12\\text{ cm}$, dan besar $\\angle BAC = 120^\\circ$. Jika ruas garis $AD$ merupakan garis bagi $\\angle BAC$ dengan titik $D$ terletak pada sisi $BC$, maka panjang garis bagi $AD$ adalah ....",
    "options": {
      "A": "$3\\text{ cm}$",
      "B": "$4\\text{ cm}$",
      "C": "$4\\sqrt{3}\\text{ cm}$",
      "D": "$6\\text{ cm}$",
      "E": "$8\\text{ cm}$"
    },
    "answer": "B",
    "explanation": "Karena $AD$ adalah garis bagi $\\angle BAC = 120^\\circ$, maka $\\angle BAD = \\angle CAD = 60^\\circ$.\nGunakan prinsip kekekalan luas segitiga:\n$$L_{\\triangle ABC} = L_{\\triangle ABD} + L_{\\triangle ACD}$$\n$$\\frac{1}{2}(AB)(AC)\\sin 120^\\circ = \\frac{1}{2}(AB)(AD)\\sin 60^\\circ + \\frac{1}{2}(AC)(AD)\\sin 60^\\circ$$\nSubstitusikan $AB = 6$, $AC = 12$, dan ingat bahwa $\\sin 120^\\circ = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$:\n$$\\frac{1}{2}(6)(12)\\left(\\frac{\\sqrt{3}}{2}\\right) = \\frac{1}{2}(6 + 12)(AD)\\left(\\frac{\\sqrt{3}}{2}\\right)$$\nBagi kedua ruas dengan $\\frac{\\sqrt{3}}{4}$:\n$$72 = 18 \\cdot AD \\implies AD = 4\\text{ cm}$$\nJadi, panjang garis bagi $AD$ adalah $4\\text{ cm}$ (B).",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Segitiga ABC dengan garis bagi AD pada ∠BAC = 120°",
      "points": [
        { "id": "B", "x": 0, "y": 0, "label": "B", "dot": true },
        { "id": "D", "x": 5.29, "y": 0, "label": "D", "dot": true },
        { "id": "C", "x": 15.87, "y": 0, "label": "C", "dot": true },
        { "id": "A", "x": 4.54, "y": 3.93, "label": "A", "dot": true }
      ],
      "polygons": [
        { "points": ["A", "B", "C"], "fill": "rgba(79,70,229,0.06)", "stroke": "#4f46e5" }
      ],
      "segments": [
        { "from": "A", "to": "B", "label": "6 cm", "color": "indigo" },
        { "from": "A", "to": "C", "label": "12 cm", "color": "indigo" },
        { "from": "B", "to": "C", "color": "indigo" },
        { "from": "A", "to": "D", "label": "AD = ?", "dashed": true, "color": "rose" }
      ],
      "angles": [
        { "vertex": "A", "from": "B", "to": "D", "label": "60°", "color": "teal" },
        { "vertex": "A", "from": "D", "to": "C", "label": "60°", "color": "amber" }
      ]
    }
  },
  {
    "id": 83,
    "code": "TRG-083",
    "level": "L3",
    "cognitiveTag": "C4 - Menganalisis",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Penalaran Aljabar dengan Aturan Kosinus",
    "grade": "Kelas 10",
    "indicator": "Menganalisis relasi kuadrat sisi-sisi segitiga melalui aturan kosinus untuk menentukan besar sudut lain pada segitiga.",
    "question": "Panjang sisi-sisi sebuah segitiga $ABC$ memenuhi hubungan $a^2 + b^2 - c^2 = ab\\sqrt{3}$ serta perbandingan $a : b = \\sqrt{3} : 2$. Besar $\\angle A$ pada segitiga $ABC$ tersebut adalah ....",
    "options": {
      "A": "$60^\\circ$",
      "B": "$30^\\circ$",
      "C": "$45^\\circ$",
      "D": "$90^\\circ$",
      "E": "$120^\\circ$"
    },
    "answer": "A",
    "explanation": "Dari aturan kosinus, $a^2 + b^2 - c^2 = 2ab\\cos C$. Bandingkan dengan hubungan yang diberikan:\n$$2ab\\cos C = ab\\sqrt{3} \\implies \\cos C = \\frac{\\sqrt{3}}{2} \\implies \\angle C = 30^\\circ$$\nMisalkan $a = k\\sqrt{3}$ dan $b = 2k$ dengan $k > 0$. Substitusikan ke persamaan awal untuk mencari $c$:\n$$c^2 = a^2 + b^2 - ab\\sqrt{3} = (k\\sqrt{3})^2 + (2k)^2 - (k\\sqrt{3})(2k)\\sqrt{3}$$\n$$c^2 = 3k^2 + 4k^2 - 6k^2 = k^2 \\implies c = k$$\nSekarang hitung $\\cos A$ dengan aturan kosinus (atau perhatikan $a^2 + c^2 = 3k^2 + k^2 = 4k^2 = b^2$, sehingga siku-siku di $B$):\n$$\\cos A = \\frac{b^2 + c^2 - a^2}{2bc} = \\frac{4k^2 + k^2 - 3k^2}{2(2k)(k)} = \\frac{2k^2}{4k^2} = \\frac{1}{2} \\implies \\angle A = 60^\\circ$$\nJadi, besar $\\angle A$ adalah $60^\\circ$ (A).",
    "hasDiagram": false
  },
  {
    "id": 84,
    "code": "TRG-084",
    "level": "L3",
    "cognitiveTag": "C4 - Menganalisis",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Optimasi Panjang Sisi Segitiga dengan Aturan Kosinus",
    "grade": "Kelas 10",
    "indicator": "Mengoptimalkan panjang sisi segitiga apabila diketahui sudut apit dan jumlah dua sisi lainnya menggunakan aturan kosinus dan fungsi kuadrat.",
    "question": "Diketahui segitiga $ABC$ memiliki besar $\\angle C = 120^\\circ$ dan jumlah panjang dua sisi pengapitnya memenuhi $a + b = 12\\text{ cm}$. Panjang sisi $c$ minimum yang mungkin terjadi pada segitiga tersebut adalah ....",
    "options": {
      "A": "$6\\text{ cm}$",
      "B": "$4\\sqrt{3}\\text{ cm}$",
      "C": "$6\\sqrt{2}\\text{ cm}$",
      "D": "$6\\sqrt{3}\\text{ cm}$",
      "E": "$12\\text{ cm}$"
    },
    "answer": "D",
    "explanation": "Dengan aturan kosinus untuk $\\angle C = 120^\\circ$ ($\\cos 120^\\circ = -\\frac{1}{2}$):\n$$c^2 = a^2 + b^2 - 2ab\\cos 120^\\circ = a^2 + b^2 + ab$$\nUbah ke dalam bentuk $(a + b)$:\n$$c^2 = (a + b)^2 - ab = 12^2 - ab = 144 - ab$$\nAgar $c$ bernilai minimum, nilai $ab$ harus maksimum. Substitusikan $b = 12 - a$:\n$$ab = a(12 - a) = -a^2 + 12a = -(a - 6)^2 + 36$$\nNilai maksimum $ab$ adalah $36$, tercapai saat $a = b = 6\\text{ cm}$.\nMaka $c_{\\min}^2 = 144 - 36 = 108 \\implies c_{\\min} = \\sqrt{108} = 6\\sqrt{3}\\text{ cm}$.\nJadi, panjang sisi $c$ minimum adalah $6\\sqrt{3}\\text{ cm}$ (D).",
    "hasDiagram": false
  },
  {
    "id": 85,
    "code": "TRG-085",
    "level": "L3",
    "cognitiveTag": "C4 - Menganalisis",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Segitiga Bersisian (Aturan Kosinus Ganda)",
    "grade": "Kelas 10",
    "indicator": "Menerapkan aturan kosinus secara berantai pada dua segitiga yang bersekutu sudut untuk menentukan panjang ruas garis dalam segitiga.",
    "question": "Perhatikan gambar segitiga $ABC$ berikut. Titik $D$ terletak pada sisi $BC$ sedemikian sehingga $BD = 3\\text{ cm}$ dan $DC = 6\\text{ cm}$. Jika diketahui $AB = 7\\text{ cm}$ dan $AC = 10\\text{ cm}$, maka panjang ruas garis $AD$ adalah ....",
    "options": {
      "A": "$2\\sqrt{11}\\text{ cm}$",
      "B": "$6\\text{ cm}$",
      "C": "$4\\sqrt{3}\\text{ cm}$",
      "D": "$2\\sqrt{17}\\text{ cm}$",
      "E": "$8\\text{ cm}$"
    },
    "answer": "C",
    "explanation": "Panjang sisi $BC = BD + DC = 3 + 6 = 9\\text{ cm}$.\nLangkah 1: Tentukan $\\cos B$ pada $\\triangle ABC$ dengan aturan kosinus:\n$$\\cos B = \\frac{AB^2 + BC^2 - AC^2}{2 \\cdot AB \\cdot BC} = \\frac{7^2 + 9^2 - 10^2}{2(7)(9)} = \\frac{49 + 81 - 100}{126} = \\frac{30}{126} = \\frac{5}{21}$$\nLangkah 2: Terapkan aturan kosinus pada $\\triangle ABD$ dengan sudut yang sama ($\\angle B$):\n$$AD^2 = AB^2 + BD^2 - 2(AB)(BD)\\cos B$$\n$$AD^2 = 7^2 + 3^2 - 2(7)(3)\\left(\\frac{5}{21}\\right) = 49 + 9 - 42\\left(\\frac{5}{21}\\right) = 58 - 10 = 48$$\n$$AD = \\sqrt{48} = 4\\sqrt{3}\\text{ cm}$$\nJadi, panjang ruas garis $AD$ adalah $4\\sqrt{3}\\text{ cm}$ (C).",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Segitiga ABC dengan titik D pada BC sehingga BD = 3 cm dan DC = 6 cm",
      "points": [
        { "id": "B", "x": 0, "y": 0, "label": "B", "dot": true },
        { "id": "D", "x": 3, "y": 0, "label": "D", "dot": true },
        { "id": "C", "x": 9, "y": 0, "label": "C", "dot": true },
        { "id": "A", "x": 1.67, "y": 6.8, "label": "A", "dot": true }
      ],
      "polygons": [
        { "points": ["A", "B", "C"], "fill": "rgba(13,148,136,0.06)", "stroke": "#0d9488" }
      ],
      "segments": [
        { "from": "A", "to": "B", "label": "7 cm", "color": "teal" },
        { "from": "A", "to": "C", "label": "10 cm", "color": "teal" },
        { "from": "B", "to": "D", "label": "3 cm", "color": "teal" },
        { "from": "D", "to": "C", "label": "6 cm", "color": "teal" },
        { "from": "A", "to": "D", "label": "AD = ?", "dashed": true, "color": "rose" }
      ]
    }
  },
  {
    "id": 86,
    "code": "TRG-086",
    "level": "L3",
    "cognitiveTag": "C5 - Mengevaluasi",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Evaluasi Eksistensi dan Sifat Segitiga",
    "grade": "Kelas 10",
    "indicator": "Mengevaluasi kebenaran beberapa pernyataan mengenai unsur-unsur segitiga berdasarkan informasi dua sisi dan luasnya.",
    "question": "Diberikan segitiga $ABC$ dengan panjang sisi $b = 8\\text{ cm}$, $c = 10\\text{ cm}$, dan luas segitiga $L = 20\\sqrt{3}\\text{ cm}^2$. Perhatikan empat pernyataan berikut terkait segitiga $ABC$:\n(1) Besar $\\angle A$ pasti $60^\\circ$.\n(2) Terdapat tepat dua segitiga berbeda yang memenuhi kondisi tersebut.\n(3) Panjang sisi $a$ yang mungkin adalah $2\\sqrt{21}\\text{ cm}$ atau $2\\sqrt{61}\\text{ cm}$.\n(4) Panjang jari-jari lingkaran luar untuk kedua kemungkinan segitiga tersebut adalah sama.\nPernyataan yang benar adalah ....",
    "options": {
      "A": "(1) dan (3)",
      "B": "(2) dan (3)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "answer": "B",
    "explanation": "Dari rumus luas segitiga:\n$$L = \\frac{1}{2}bc\\sin A \\implies 20\\sqrt{3} = \\frac{1}{2}(8)(10)\\sin A = 40\\sin A \\implies \\sin A = \\frac{\\sqrt{3}}{2}$$\nKarena $0^\\circ < A < 180^\\circ$, terdapat dua kemungkinan besar sudut: $\\angle A = 60^\\circ$ atau $\\angle A = 120^\\circ$.\n- Pernyataan (1) SALAH karena $\\angle A$ juga bisa $120^\\circ$.\n- Pernyataan (2) BENAR karena kedua sudut menghasilkan dua segitiga berbeda.\n- Pernyataan (3) BENAR: untuk $A = 60^\\circ$, $a^2 = 64 + 100 - 2(8)(10)\\left(\\frac{1}{2}\\right) = 84 \\implies a = 2\\sqrt{21}\\text{ cm}$; untuk $A = 120^\\circ$, $a^2 = 64 + 100 - 2(8)(10)\\left(-\\frac{1}{2}\\right) = 244 \\implies a = 2\\sqrt{61}\\text{ cm}$.\n- Pernyataan (4) SALAH karena $R = \\frac{a}{2\\sin A}$ dengan $\\sin A$ sama ($\\frac{\\sqrt{3}}{2}$) tetapi nilai $a$ berbeda, sehingga $R_1 = 2\\sqrt{7}\\text{ cm} \\neq R_2 = \\frac{2\\sqrt{183}}{3}\\text{ cm}$.\nJadi, pernyataan yang benar adalah (2) dan (3) (B).",
    "hasDiagram": false
  },
  {
    "id": 87,
    "code": "TRG-087",
    "level": "L3",
    "cognitiveTag": "C4 - Menganalisis",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Perbandingan Luas Segi-n Beraturan Dalam dan Luar Lingkaran",
    "grade": "Kelas 10",
    "indicator": "Menganalisis perbandingan luas segi-12 beraturan di dalam lingkaran dengan segi-6 beraturan di luar lingkaran yang sama.",
    "question": "Diketahui sebuah lingkaran berjari-jari $R$. Di dalam lingkaran tersebut dilukis segi dua belas beraturan (seluruh titik sudutnya pada keliling lingkaran), sedangkan di luar lingkaran dilukis segi enam beraturan (seluruh sisinya menyinggung lingkaran). Perbandingan luas segi dua belas beraturan terhadap luas segi enam beraturan tersebut adalah ....",
    "options": {
      "A": "$1 : 2$",
      "B": "$2 : 3$",
      "C": "$3 : 4$",
      "D": "$2 : \\sqrt{3}$",
      "E": "$\\sqrt{3} : 2$"
    },
    "answer": "E",
    "explanation": "1) Luas segi-12 beraturan di dalam lingkaran berjari-jari $R$ terdiri dari $12$ segitiga sama kaki bersudut pusat $\\frac{360^\\circ}{12} = 30^\\circ$:\n$$L_{12} = 12 \\cdot \\frac{1}{2} R^2 \\sin 30^\\circ = 6R^2 \\cdot \\frac{1}{2} = 3R^2$$\n2) Luas segi-6 beraturan di luar lingkaran berjari-jari $R$ terdiri dari $6$ segitiga sama sisi dengan tinggi (apotema) $= R$ dan sudut puncak $60^\\circ$.\nSetengah panjang sisi segi-6 adalah $R\\tan 30^\\circ = \\frac{R}{\\sqrt{3}}$, sehingga panjang satu sisi adalah $\\frac{2R}{\\sqrt{3}}$.\n$$L_6 = 6 \\cdot \\frac{1}{2} \\cdot \\left(\\frac{2R}{\\sqrt{3}}\\right) \\cdot R = \\frac{6R^2}{\\sqrt{3}} = 2\\sqrt{3}\\,R^2$$\n3) Perbandingan luasnya:\n$$\\frac{L_{12}}{L_6} = \\frac{3R^2}{2\\sqrt{3}\\,R^2} = \\frac{\\sqrt{3}}{2}$$\nJadi, perbandingannya adalah $\\sqrt{3} : 2$ (E).",
    "hasDiagram": false
  },
  {
    "id": 88,
    "code": "TRG-088",
    "level": "L3",
    "cognitiveTag": "C4 - Menganalisis",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Luas Segi Empat Tali Busur",
    "grade": "Kelas 10",
    "indicator": "Mengintegrasikan aturan kosinus, sifat sudut segi empat tali busur, dan rumus luas sinus untuk menghitung luas segi empat tali busur.",
    "question": "Perhatikan gambar segi empat tali busur $ABCD$ yang titik-titik sudutnya berada pada lingkaran berikut. Diketahui panjang $AB = 2\\text{ cm}$, $BC = 6\\text{ cm}$, $CD = 5\\text{ cm}$, dan $AD = 3\\text{ cm}$. Luas segi empat tali busur $ABCD$ adalah ....",
    "options": {
      "A": "$3\\sqrt{5}\\text{ cm}^2$",
      "B": "$4\\sqrt{5}\\text{ cm}^2$",
      "C": "$5\\sqrt{5}\\text{ cm}^2$",
      "D": "$6\\sqrt{5}\\text{ cm}^2$",
      "E": "$12\\sqrt{5}\\text{ cm}^2$"
    },
    "answer": "D",
    "explanation": "Karena $ABCD$ segi empat tali busur, maka $\\angle D = 180^\\circ - \\angle B$, sehingga $\\cos D = -\\cos B$ dan $\\sin D = \\sin B$.\nSamakan $AC^2$ dari $\\triangle ABC$ dan $\\triangle ACD$:\n$$2^2 + 6^2 - 2(2)(6)\\cos B = 3^2 + 5^2 - 2(3)(5)(-\\cos B)$$\n$$40 - 24\\cos B = 34 + 30\\cos B \\implies 54\\cos B = 6 \\implies \\cos B = \\frac{1}{9}$$\nTentukan $\\sin B$ (karena $0^\\circ < B < 180^\\circ$, $\\sin B > 0$):\n$$\\sin B = \\sqrt{1 - \\left(\\frac{1}{9}\\right)^2} = \\frac{\\sqrt{80}}{9} = \\frac{4\\sqrt{5}}{9}$$\nHitung luas $ABCD = L_{\\triangle ABC} + L_{\\triangle ACD}$:\n$$L_{ABCD} = \\frac{1}{2}(AB \\cdot BC + AD \\cdot CD)\\sin B = \\frac{1}{2}(12 + 15)\\left(\\frac{4\\sqrt{5}}{9}\\right) = \\frac{27}{2} \\cdot \\frac{4\\sqrt{5}}{9} = 6\\sqrt{5}\\text{ cm}^2$$\nJadi, luas segi empat tali busur $ABCD$ adalah $6\\sqrt{5}\\text{ cm}^2$ (D).",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Segi empat tali busur ABCD dengan AB = 2 cm, BC = 6 cm, CD = 5 cm, dan AD = 3 cm",
      "points": [
        { "id": "O", "x": 0, "y": 0, "dot": false },
        { "id": "A", "x": -2.66, "y": 1.54, "label": "A", "dot": true },
        { "id": "B", "x": -3.04, "y": -0.43, "label": "B", "dot": true },
        { "id": "C", "x": 2.93, "y": -0.91, "label": "C", "dot": true },
        { "id": "D", "x": -0.09, "y": 3.07, "label": "D", "dot": true }
      ],
      "circles": [
        { "center": "O", "radius": 3.07, "stroke": "#94a3b8", "dashed": true }
      ],
      "polygons": [
        { "points": ["A", "B", "C", "D"], "fill": "rgba(190,18,60,0.07)", "stroke": "#be123c" }
      ],
      "segments": [
        { "from": "A", "to": "B", "label": "2 cm", "color": "rose" },
        { "from": "B", "to": "C", "label": "6 cm", "color": "rose" },
        { "from": "C", "to": "D", "label": "5 cm", "color": "rose" },
        { "from": "D", "to": "A", "label": "3 cm", "color": "rose" },
        { "from": "A", "to": "C", "dashed": true, "color": "slate" }
      ]
    }
  },
  {
    "id": 89,
    "code": "TRG-089",
    "level": "L3",
    "cognitiveTag": "C4 - Menganalisis",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Integrasi Barisan Aritmetika dan Aturan Kosinus",
    "grade": "Kelas 10",
    "indicator": "Mengombinasikan konsep barisan aritmetika, keliling segitiga, dan aturan kosinus untuk menentukan luas segitiga.",
    "question": "Panjang sisi-sisi sebuah segitiga $ABC$ memenuhi $a < b < c$ dan membentuk barisan aritmetika. Jika keliling segitiga tersebut adalah $30\\text{ cm}$ dan besar sudut terbesarnya ($\\angle C$) adalah $120^\\circ$, maka luas segitiga $ABC$ adalah ....",
    "options": {
      "A": "$15\\sqrt{3}\\text{ cm}^2$",
      "B": "$15\\text{ cm}^2$",
      "C": "$21\\sqrt{3}\\text{ cm}^2$",
      "D": "$30\\sqrt{3}\\text{ cm}^2$",
      "E": "$35\\sqrt{3}\\text{ cm}^2$"
    },
    "answer": "A",
    "explanation": "Karena $a, b, c$ membentuk barisan aritmetika dengan beda $d > 0$, tuliskan $a = b - d$ dan $c = b + d$.\nDari keliling segitiga:\n$$(b - d) + b + (b + d) = 30 \\implies 3b = 30 \\implies b = 10\\text{ cm}$$\nSehingga $a = 10 - d$ dan $c = 10 + d$. Terapkan aturan kosinus pada $\\angle C = 120^\\circ$:\n$$(10 + d)^2 = (10 - d)^2 + 10^2 - 2(10 - d)(10)\\left(-\\frac{1}{2}\\right)$$\n$$100 + 20d + d^2 = 100 - 20d + d^2 + 100 + 100 - 10d$$\n$$50d = 200 \\implies d = 4\\text{ cm}$$\nDiperoleh $a = 6\\text{ cm}$, $b = 10\\text{ cm}$, dan $c = 14\\text{ cm}$.\nLuas segitiga $ABC = \\frac{1}{2}ab\\sin 120^\\circ = \\frac{1}{2}(6)(10)\\left(\\frac{\\sqrt{3}}{2}\\right) = 15\\sqrt{3}\\text{ cm}^2$.\nJadi, jawabannya adalah (A).",
    "hasDiagram": false
  },
  {
    "id": 90,
    "code": "TRG-090",
    "level": "L3",
    "cognitiveTag": "C6 - Mencipta",
    "topicId": 3,
    "topic": "Aturan Sinus, Aturan Kosinus, & Luas Segitiga",
    "subtopic": "Sintesis Aturan Sinus, Aturan Kosinus, dan Luas Segitiga",
    "grade": "Kelas 10",
    "indicator": "Mensintesis aturan sinus, aturan kosinus, dan manipulasi aljabar untuk menentukan luas segitiga tanpa mencari masing-masing sisi.",
    "question": "Diketahui segitiga $ABC$ memenuhi hubungan $\\frac{\\sin A + \\sin B}{\\sin C} = \\frac{5}{4}$, panjang sisi $c = 8\\text{ cm}$, dan besar $\\angle C = 60^\\circ$. Luas segitiga $ABC$ adalah ....",
    "options": {
      "A": "$2\\sqrt{3}\\text{ cm}^2$",
      "B": "$3\\text{ cm}^2$",
      "C": "$3\\sqrt{3}\\text{ cm}^2$",
      "D": "$6\\sqrt{3}\\text{ cm}^2$",
      "E": "$\\frac{9\\sqrt{3}}{2}\\text{ cm}^2$"
    },
    "answer": "C",
    "explanation": "Menurut aturan sinus, $\\sin A : \\sin B : \\sin C = a : b : c$, sehingga:\n$$\\frac{\\sin A + \\sin B}{\\sin C} = \\frac{a + b}{c} = \\frac{5}{4}$$\nKarena $c = 8\\text{ cm}$, maka $a + b = \\frac{5}{4}(8) = 10\\text{ cm}$.\nTerapkan aturan kosinus pada $\\angle C = 60^\\circ$:\n$$c^2 = a^2 + b^2 - 2ab\\cos 60^\\circ = a^2 + b^2 - ab = (a + b)^2 - 3ab$$\nSubstitusikan $c = 8$ dan $a + b = 10$:\n$$8^2 = 10^2 - 3ab \\implies 64 = 100 - 3ab \\implies 3ab = 36 \\implies ab = 12$$\nHitung luas segitiga $ABC$:\n$$L = \\frac{1}{2}ab\\sin 60^\\circ = \\frac{1}{2}(12)\\left(\\frac{\\sqrt{3}}{2}\\right) = 3\\sqrt{3}\\text{ cm}^2$$\nJadi, luas segitiga $ABC$ adalah $3\\sqrt{3}\\text{ cm}^2$ (C).",
    "hasDiagram": false
  },
  {
    "id": 91,
    "code": "TRG-091",
    "level": "L1",
    "cognitiveTag": "C2 - Memahami",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Sudut Elevasi Puncak Menara",
    "grade": "Kelas 10",
    "indicator": "Menghitung tinggi menara dari jarak mendatar dan sudut elevasi menggunakan perbandingan tangen.",
    "question": "Perhatikan ilustrasi pengukuran tinggi menara berikut. Dari suatu titik $A$ di permukaan tanah yang berjarak $30\\text{ m}$ dari kaki menara, puncak menara terlihat dengan sudut elevasi $60^\\circ$. Tinggi menara tersebut adalah ....",
    "options": {
      "A": "$10\\sqrt{3}\\text{ m}$",
      "B": "$30\\sqrt{3}\\text{ m}$",
      "C": "$15\\sqrt{3}\\text{ m}$",
      "D": "$15\\text{ m}$",
      "E": "$60\\text{ m}$"
    },
    "answer": "B",
    "explanation": "Misalkan tinggi menara adalah $t$. Dari segitiga siku-siku yang terbentuk antara titik $A$, kaki menara, dan puncak menara:\n$$\\tan 60^\\circ = \\frac{t}{30}$$\n$$\\sqrt{3} = \\frac{t}{30} \\implies t = 30\\sqrt{3}\\text{ m}$$\nJadi, tinggi menara tersebut adalah $30\\sqrt{3}\\text{ m}$ (B).",
    "hasDiagram": true,
    "diagram": {
      "type": "elevation",
      "caption": "Pengukuran tinggi menara dari titik A dengan sudut elevasi 60°",
      "scene": "tower-single",
      "heightLabel": "t = ?",
      "distanceLabel": "30 m",
      "angle1": "60°",
      "angle1Deg": 60,
      "subjectLabel": "Menara",
      "observerLabel": "A"
    }
  },
  {
    "id": 92,
    "code": "TRG-092",
    "level": "L1",
    "cognitiveTag": "C1 - Mengingat",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Hubungan Sudut Depresi dan Sudut Elevasi",
    "grade": "Kelas 10",
    "indicator": "Mengidentifikasi kesamaan besar sudut depresi dan sudut elevasi berdasarkan sifat sudut dalam berseberangan.",
    "question": "Seorang petugas pemantau berdiri di puncak menara pengawas dan mengamati sebuah perahu di laut dengan sudut depresi $35^\\circ$. Jika garis pandang antara petugas dan perahu lurus serta permukaan laut mendatar, maka besar sudut elevasi puncak menara apabila dilihat dari perahu adalah ....",
    "options": {
      "A": "$55^\\circ$",
      "B": "$145^\\circ$",
      "C": "$70^\\circ$",
      "D": "$125^\\circ$",
      "E": "$35^\\circ$"
    },
    "answer": "E",
    "explanation": "Garis horizontal dari puncak menara sejajar dengan garis mendatar permukaan laut, dan garis pandang bertindak sebagai garis potong (transversal).\nSudut depresi dari puncak menara dan sudut elevasi dari perahu membentuk pasangan sudut dalam berseberangan, sehingga besar keduanya selalu sama, yaitu $35^\\circ$.\nJadi, jawabannya adalah (E).",
    "hasDiagram": false
  },
  {
    "id": 93,
    "code": "TRG-093",
    "level": "L1",
    "cognitiveTag": "C2 - Memahami",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Sudut Elevasi dengan Tinggi Mata Pengamat",
    "grade": "Kelas 10",
    "indicator": "Menentukan tinggi tiang dengan memperhitungkan tinggi mata pengamat dan sudut elevasi.",
    "question": "Budi yang memiliki tinggi mata $1{,}6\\text{ m}$ dari permukaan tanah berdiri pada jarak $12\\text{ m}$ dari sebuah tiang lampu jalan. Jika Budi melihat puncak tiang lampu dengan sudut elevasi $45^\\circ$, maka tinggi tiang lampu jalan tersebut dari permukaan tanah adalah ....",
    "options": {
      "A": "$10{,}4\\text{ m}$",
      "B": "$12{,}0\\text{ m}$",
      "C": "$13{,}6\\text{ m}$",
      "D": "$(12\\sqrt{2} + 1{,}6)\\text{ m}$",
      "E": "$15{,}2\\text{ m}$"
    },
    "answer": "C",
    "explanation": "Hitung terlebih dahulu tinggi bagian tiang di atas garis horizontal mata Budi ($y$):\n$$\\tan 45^\\circ = \\frac{y}{12} \\implies 1 = \\frac{y}{12} \\implies y = 12\\text{ m}$$\nTambahkan dengan tinggi mata Budi dari tanah ($1{,}6\\text{ m}$):\n$$H = 12 + 1{,}6 = 13{,}6\\text{ m}$$\nJadi, tinggi tiang lampu jalan tersebut adalah $13{,}6\\text{ m}$ (C).",
    "hasDiagram": false
  },
  {
    "id": 94,
    "code": "TRG-094",
    "level": "L1",
    "cognitiveTag": "C2 - Memahami",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Tangga Bersandar pada Dinding",
    "grade": "Kelas 10",
    "indicator": "Menentukan jarak kaki tangga terhadap dinding menggunakan perbandingan kosinus.",
    "question": "Perhatikan gambar tangga yang bersandar pada dinding vertikal berikut. Sebuah tangga sepanjang $6\\text{ m}$ disandarkan pada dinding rumah sehingga membentuk sudut $60^\\circ$ terhadap lantai mendatar. Jarak ujung bawah tangga ke dinding adalah ....",
    "options": {
      "A": "$3\\text{ m}$",
      "B": "$3\\sqrt{2}\\text{ m}$",
      "C": "$3\\sqrt{3}\\text{ m}$",
      "D": "$2\\sqrt{3}\\text{ m}$",
      "E": "$6\\sqrt{3}\\text{ m}$"
    },
    "answer": "A",
    "explanation": "Misalkan jarak ujung bawah tangga ke dinding adalah $x$. Pada segitiga siku-siku yang dibentuk tangga, lantai, dan dinding:\n$$\\cos 60^\\circ = \\frac{x}{6}$$\n$$\\frac{1}{2} = \\frac{x}{6} \\implies x = 3\\text{ m}$$\nJadi, jarak ujung bawah tangga ke dinding adalah $3\\text{ m}$ (A).",
    "hasDiagram": true,
    "diagram": {
      "type": "elevation",
      "caption": "Tangga sepanjang 6 m bersandar pada dinding dengan sudut 60° terhadap lantai",
      "scene": "ladder-wall",
      "hypotenuseLabel": "6 m",
      "distanceLabel": "x = ?",
      "angle1": "60°",
      "angle1Deg": 60
    }
  },
  {
    "id": 95,
    "code": "TRG-095",
    "level": "L1",
    "cognitiveTag": "C1 - Mengingat",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Konsep Jurusan Tiga Angka (Bearing)",
    "grade": "Kelas 10",
    "indicator": "Mengonversi arah mata angin utama ke dalam notasi jurusan tiga angka (bearing).",
    "question": "Dalam navigasi maritim, sebuah kapal berlayar tepat ke arah Barat Daya. Penulisan arah pelayaran kapal tersebut dalam sistem jurusan tiga angka (bearing) adalah ....",
    "options": {
      "A": "$045^\\circ$",
      "B": "$135^\\circ$",
      "C": "$215^\\circ$",
      "D": "$225^\\circ$",
      "E": "$315^\\circ$"
    },
    "answer": "D",
    "explanation": "Jurusan tiga angka diukur searah jarum jam mulai dari arah Utara ($000^\\circ$):\n- Timur $= 090^\\circ$, Selatan $= 180^\\circ$, Barat $= 270^\\circ$.\n- Arah Barat Daya terletak tepat di tengah antara Selatan ($180^\\circ$) dan Barat ($270^\\circ$), yaitu $180^\\circ + 45^\\circ = 225^\\circ$.\nJadi, jurusan tiga angka untuk arah Barat Daya adalah $225^\\circ$ (D).",
    "hasDiagram": false
  },
  {
    "id": 96,
    "code": "TRG-096",
    "level": "L1",
    "cognitiveTag": "C2 - Memahami",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Sudut Depresi dari Tebing",
    "grade": "Kelas 10",
    "indicator": "Menghitung jarak mendatar objek di laut dari kaki tebing berdasarkan ketinggian tebing dan sudut depresi.",
    "question": "Dari puncak sebuah tebing setinggi $40\\text{ m}$ di atas permukaan laut, seorang penjaga pantai melihat sebuah pelampung dengan sudut depresi $30^\\circ$. Jarak mendatar pelampung tersebut dari kaki tebing adalah ....",
    "options": {
      "A": "$20\\text{ m}$",
      "B": "$20\\sqrt{3}\\text{ m}$",
      "C": "$\\frac{40}{3}\\sqrt{3}\\text{ m}$",
      "D": "$80\\text{ m}$",
      "E": "$40\\sqrt{3}\\text{ m}$"
    },
    "answer": "E",
    "explanation": "Sudut depresi $30^\\circ$ sama dengan sudut elevasi puncak tebing dari pelampung. Misalkan jarak mendatar pelampung ke kaki tebing adalah $x$:\n$$\\tan 30^\\circ = \\frac{40}{x}$$\n$$\\frac{1}{\\sqrt{3}} = \\frac{40}{x} \\implies x = 40\\sqrt{3}\\text{ m}$$\nJadi, jarak mendatar pelampung dari kaki tebing adalah $40\\sqrt{3}\\text{ m}$ (E).",
    "hasDiagram": false
  },
  {
    "id": 97,
    "code": "TRG-097",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Sudut Depresi dari Mercusuar di Atas Tebing",
    "grade": "Kelas 10",
    "indicator": "Menghitung jarak garis pandang dari puncak mercusuar di atas tebing ke kapal berdasarkan sudut depresi.",
    "question": "Perhatikan ilustrasi mercusuar di atas tebing berikut. Sebuah mercusuar setinggi $25\\text{ m}$ berdiri tepat di tepi tebing karang yang tingginya $35\\text{ m}$ di atas permukaan air laut. Dari puncak mercusuar, penjaga melihat sebuah kapal nelayan dengan sudut depresi $60^\\circ$. Jarak langsung (garis pandang) dari puncak mercusuar ke kapal nelayan tersebut adalah ....",
    "options": {
      "A": "$20\\sqrt{3}\\text{ m}$",
      "B": "$30\\sqrt{3}\\text{ m}$",
      "C": "$40\\sqrt{3}\\text{ m}$",
      "D": "$60\\sqrt{3}\\text{ m}$",
      "E": "$120\\text{ m}$"
    },
    "answer": "C",
    "explanation": "Ketinggian total puncak mercusuar dari permukaan laut adalah:\n$$H = 25 + 35 = 60\\text{ m}$$\nSudut depresi $60^\\circ$ sama dengan sudut elevasi dari kapal ke puncak mercusuar. Misalkan panjang garis pandang adalah $s$:\n$$\\sin 60^\\circ = \\frac{H}{s} \\implies \\frac{\\sqrt{3}}{2} = \\frac{60}{s}$$\n$$s = \\frac{120}{\\sqrt{3}} = \\frac{120\\sqrt{3}}{3} = 40\\sqrt{3}\\text{ m}$$\nJadi, jarak langsung dari puncak mercusuar ke kapal adalah $40\\sqrt{3}\\text{ m}$ (C).",
    "hasDiagram": true,
    "diagram": {
      "type": "elevation",
      "caption": "Pengamatan kapal dari puncak mercusuar setinggi total 60 m dengan sudut depresi 60°",
      "scene": "cliff-ship-depression",
      "heightLabel": "60 m",
      "hypotenuseLabel": "s = ?",
      "angle1": "60°",
      "angle1Deg": 60,
      "subjectLabel": "Mercusuar + Tebing"
    }
  },
  {
    "id": 98,
    "code": "TRG-098",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Perubahan Ketinggian Balon Udara Tertambat",
    "grade": "Kelas 10",
    "indicator": "Menghitung selisih ketinggian balon udara akibat perubahan sudut elevasi tali tambatannya.",
    "question": "Sebuah balon udara ditambatkan pada pasak di permukaan tanah dengan tali tegang sepanjang $80\\text{ m}$. Mula-mula tali balon membentuk sudut $60^\\circ$ terhadap tanah. Beberapa saat kemudian angin bertiup lebih kencang sehingga sudut tali terhadap tanah berubah menjadi $30^\\circ$. Penurunan ketinggian balon udara dari posisi awal ke posisi akhir adalah ....",
    "options": {
      "A": "$40\\text{ m}$",
      "B": "$40(\\sqrt{3} - 1)\\text{ m}$",
      "C": "$40(\\sqrt{3} + 1)\\text{ m}$",
      "D": "$80(\\sqrt{3} - 1)\\text{ m}$",
      "E": "$40(2 - \\sqrt{3})\\text{ m}$"
    },
    "answer": "B",
    "explanation": "Ketinggian awal balon udara saat sudut $60^\\circ$:\n$$h_1 = 80\\sin 60^\\circ = 80\\left(\\frac{\\sqrt{3}}{2}\\right) = 40\\sqrt{3}\\text{ m}$$\nKetinggian akhir balon udara saat sudut $30^\\circ$:\n$$h_2 = 80\\sin 30^\\circ = 80\\left(\\frac{1}{2}\\right) = 40\\text{ m}$$\nPenurunan ketinggian balon udara:\n$$\\Delta h = h_1 - h_2 = 40\\sqrt{3} - 40 = 40(\\sqrt{3} - 1)\\text{ m}$$\nJadi, penurunan ketinggian balon udara adalah $40(\\sqrt{3} - 1)\\text{ m}$ (B).",
    "hasDiagram": false
  },
  {
    "id": 99,
    "code": "TRG-099",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Navigasi Jurusan Tiga Angka Satu Segmen",
    "grade": "Kelas 10",
    "indicator": "Menguraikan perpindahan kapal pada jurusan tiga angka tertentu ke dalam komponen arah mata angin (Timur-Barat dan Utara-Selatan).",
    "question": "Sebuah kapal kargo berlayar lurus dari pelabuhan $P$ menuju pulau $Q$ sejauh $40\\text{ km}$ dengan jurusan tiga angka $120^\\circ$. Posisi pulau $Q$ relatif terhadap pelabuhan $P$ adalah ....",
    "options": {
      "A": "$20\\text{ km}$ ke Timur dan $20\\sqrt{3}\\text{ km}$ ke Selatan",
      "B": "$20\\sqrt{3}\\text{ km}$ ke Timur dan $20\\text{ km}$ ke Utara",
      "C": "$20\\text{ km}$ ke Barat dan $20\\sqrt{3}\\text{ km}$ ke Selatan",
      "D": "$20\\sqrt{3}\\text{ km}$ ke Timur dan $20\\text{ km}$ ke Selatan",
      "E": "$20\\sqrt{2}\\text{ km}$ ke Timur dan $20\\sqrt{2}\\text{ km}$ ke Selatan"
    },
    "answer": "D",
    "explanation": "Jurusan tiga angka $120^\\circ$ berada di antara Timur ($090^\\circ$) dan Selatan ($180^\\circ$), tepatnya $120^\\circ - 90^\\circ = 30^\\circ$ ke arah Selatan dari Timur.\nKomponen perpindahan ke arah Timur:\n$$x = 40\\sin 120^\\circ = 40\\cos 30^\\circ = 40\\left(\\frac{\\sqrt{3}}{2}\\right) = 20\\sqrt{3}\\text{ km}$$\nKomponen perpindahan ke arah Selatan:\n$$y = 40\\sin 30^\\circ = 40\\left(\\frac{1}{2}\\right) = 20\\text{ km}$$\n(Atau dengan rumus koordinat bearing: $y_{\\text{Utara}} = 40\\cos 120^\\circ = -20\\text{ km}$, berarti $20\\text{ km}$ ke Selatan).\nJadi, posisi pulau $Q$ adalah $20\\sqrt{3}\\text{ km}$ ke Timur dan $20\\text{ km}$ ke Selatan dari $P$ (D).",
    "hasDiagram": false
  },
  {
    "id": 100,
    "code": "TRG-100",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Tiang Bendera di Atas Gedung",
    "grade": "Kelas 10",
    "indicator": "Menghitung tinggi tiang bendera di atas atap gedung menggunakan selisih dua perbandingan tangen sudut elevasi.",
    "question": "Perhatikan gambar tiang bendera yang dipasang vertikal di atas atap sebuah gedung berikut. Dari suatu titik di tanah yang berjarak $18\\text{ m}$ dari kaki gedung, sudut elevasi ke pangkal tiang (atap gedung) adalah $30^\\circ$ dan sudut elevasi ke puncak tiang bendera adalah $60^\\circ$. Tinggi tiang bendera tersebut adalah ....",
    "options": {
      "A": "$12\\sqrt{3}\\text{ m}$",
      "B": "$6\\sqrt{3}\\text{ m}$",
      "C": "$18\\sqrt{3}\\text{ m}$",
      "D": "$12\\text{ m}$",
      "E": "$18(\\sqrt{3} - 1)\\text{ m}$"
    },
    "answer": "A",
    "explanation": "Hitung tinggi gedung ($h_1$) dari sudut elevasi $30^\\circ$:\n$$h_1 = 18\\tan 30^\\circ = 18\\left(\\frac{\\sqrt{3}}{3}\\right) = 6\\sqrt{3}\\text{ m}$$\nHitung tinggi total puncak tiang dari tanah ($h_2$) dengan sudut elevasi $60^\\circ$:\n$$h_2 = 18\\tan 60^\\circ = 18\\sqrt{3}\\text{ m}$$\nMaka tinggi tiang bendera ($t$) adalah:\n$$t = h_2 - h_1 = 18\\sqrt{3} - 6\\sqrt{3} = 12\\sqrt{3}\\text{ m}$$\nJadi, tinggi tiang bendera tersebut adalah $12\\sqrt{3}\\text{ m}$ (A).",
    "hasDiagram": true,
    "diagram": {
      "type": "elevation",
      "caption": "Pengamatan pangkal dan puncak tiang bendera di atas gedung dari jarak 18 m",
      "scene": "flagpole-on-building",
      "distanceLabel": "18 m",
      "upperHeightLabel": "t = ?",
      "angle1": "30°",
      "angle2": "60°",
      "angle1Deg": 30,
      "angle2Deg": 60
    }
  },
  {
    "id": 101,
    "code": "TRG-101",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Dua Pengamat Berlawanan Pihak Terhadap Menara",
    "grade": "Kelas 10",
    "indicator": "Menghitung jarak antara dua pengamat yang berada pada sisi berlawanan terhadap suatu menara.",
    "question": "Dua orang pengamat $A$ dan $B$ berdiri di tanah datar pada sisi yang berlawanan terhadap sebuah menara pemancar setinggi $30\\text{ m}$ sehingga $A$, kaki menara, dan $B$ terletak segaris. Jika sudut elevasi puncak menara dari $A$ adalah $45^\\circ$ dan dari $B$ adalah $30^\\circ$, maka jarak antara pengamat $A$ dan pengamat $B$ adalah ....",
    "options": {
      "A": "$30(\\sqrt{3} - 1)\\text{ m}$",
      "B": "$15(\\sqrt{3} + 1)\\text{ m}$",
      "C": "$10(\\sqrt{3} + 3)\\text{ m}$",
      "D": "$30(\\sqrt{3} + 1)\\text{ m}$",
      "E": "$60\\sqrt{3}\\text{ m}$"
    },
    "answer": "D",
    "explanation": "Hitung jarak masing-masing pengamat ke kaki menara:\n- Jarak $A$ ke kaki menara: $x_1 = \\frac{30}{\\tan 45^\\circ} = \\frac{30}{1} = 30\\text{ m}$.\n- Jarak $B$ ke kaki menara: $x_2 = \\frac{30}{\\tan 30^\\circ} = \\frac{30}{1/\\sqrt{3}} = 30\\sqrt{3}\\text{ m}$.\nKarena $A$ dan $B$ berada pada sisi yang berlawanan terhadap menara, jarak $AB$ adalah jumlah keduanya:\n$$AB = x_1 + x_2 = 30 + 30\\sqrt{3} = 30(\\sqrt{3} + 1)\\text{ m}$$\nJadi, jarak antara pengamat $A$ dan $B$ adalah $30(\\sqrt{3} + 1)\\text{ m}$ (D).",
    "hasDiagram": false
  },
  {
    "id": 102,
    "code": "TRG-102",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Dua Perahu Dilihat dari Puncak Mercusuar",
    "grade": "Kelas 10",
    "indicator": "Menghitung jarak antara dua perahu yang segaris pada sisi yang sama dilihat dari puncak mercusuar dengan sudut depresi.",
    "question": "Dari puncak sebuah mercusuar setinggi $60\\text{ m}$ di atas permukaan laut, terlihat dua perahu $P$ dan $Q$ berada segaris dengan kaki mercusuar pada sisi yang sama. Sudut depresi ke perahu $P$ adalah $60^\\circ$ dan sudut depresi ke perahu $Q$ adalah $45^\\circ$. Jarak antara perahu $P$ dan perahu $Q$ adalah ....",
    "options": {
      "A": "$20(3 + \\sqrt{3})\\text{ m}$",
      "B": "$60(\\sqrt{3} - 1)\\text{ m}$",
      "C": "$20(3 - \\sqrt{3})\\text{ m}$",
      "D": "$30(2 - \\sqrt{3})\\text{ m}$",
      "E": "$20\\sqrt{3}\\text{ m}$"
    },
    "answer": "C",
    "explanation": "Hitung jarak masing-masing perahu ke kaki mercusuar:\n- Jarak ke perahu $P$ (sudut depresi $60^\\circ$): $d_P = \\frac{60}{\\tan 60^\\circ} = \\frac{60}{\\sqrt{3}} = 20\\sqrt{3}\\text{ m}$.\n- Jarak ke perahu $Q$ (sudut depresi $45^\\circ$): $d_Q = \\frac{60}{\\tan 45^\\circ} = \\frac{60}{1} = 60\\text{ m}$.\nKarena kedua perahu berada pada sisi yang sama dan $d_Q > d_P$, jarak keduanya adalah:\n$$PQ = d_Q - d_P = 60 - 20\\sqrt{3} = 20(3 - \\sqrt{3})\\text{ m}$$\nJadi, jarak antara perahu $P$ dan $Q$ adalah $20(3 - \\sqrt{3})\\text{ m}$ (C).",
    "hasDiagram": false
  },
  {
    "id": 103,
    "code": "TRG-103",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Ketinggian Layang-Layang dengan Tinggi Tangan Pengamat",
    "grade": "Kelas 10",
    "indicator": "Menghitung ketinggian layang-layang dari permukaan tanah berdasarkan panjang benang, sudut elevasi, dan tinggi tangan pemegang benang.",
    "question": "Perhatikan gambar seorang anak yang sedang menerbangkan layang-layang berikut. Panjang benang layang-layang yang terulur lurus adalah $50\\text{ m}$ dan membentuk sudut elevasi $37^\\circ$ terhadap garis mendatar. Jika tinggi tangan anak pemegang benang dari permukaan tanah adalah $1{,}2\\text{ m}$ dan diketahui $\\sin 37^\\circ = 0{,}6$, maka ketinggian layang-layang dari permukaan tanah adalah ....",
    "options": {
      "A": "$28{,}8\\text{ m}$",
      "B": "$30{,}0\\text{ m}$",
      "C": "$40{,}0\\text{ m}$",
      "D": "$41{,}2\\text{ m}$",
      "E": "$31{,}2\\text{ m}$"
    },
    "answer": "E",
    "explanation": "Hitung ketinggian layang-layang di atas posisi tangan anak ($y$):\n$$\\sin 37^\\circ = \\frac{y}{50} \\implies y = 50 \\cdot (0{,}6) = 30\\text{ m}$$\nTambahkan dengan tinggi tangan anak dari permukaan tanah ($1{,}2\\text{ m}$):\n$$H = 30 + 1{,}2 = 31{,}2\\text{ m}$$\nJadi, ketinggian layang-layang dari permukaan tanah adalah $31{,}2\\text{ m}$ (E).",
    "hasDiagram": true,
    "diagram": {
      "type": "elevation",
      "caption": "Pengukuran ketinggian layang-layang dengan panjang benang 50 m dan sudut elevasi 37°",
      "scene": "kite-balloon",
      "observerHeight": "1,2 m",
      "hypotenuseLabel": "50 m",
      "heightLabel": "H = ?",
      "angle1": "37°",
      "angle1Deg": 37
    }
  },
  {
    "id": 104,
    "code": "TRG-104",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Navigasi Jurusan Tiga Angka Dua Segmen (Aturan Kosinus)",
    "grade": "Kelas 10",
    "indicator": "Menentukan jarak langsung antara titik awal dan titik akhir pelayaran dua segmen menggunakan bearing dan aturan kosinus.",
    "question": "Sebuah kapal berangkat dari pelabuhan $A$ menuju pelabuhan $B$ sejauh $60\\text{ km}$ dengan jurusan tiga angka $040^\\circ$. Dari pelabuhan $B$, kapal melanjutkan perjalanan menuju pelabuhan $C$ sejauh $80\\text{ km}$ dengan jurusan tiga angka $160^\\circ$. Jarak langsung dari pelabuhan $A$ ke pelabuhan $C$ adalah ....",
    "options": {
      "A": "$20\\sqrt{7}\\text{ km}$",
      "B": "$20\\sqrt{13}\\text{ km}$",
      "C": "$100\\text{ km}$",
      "D": "$20\\sqrt{37}\\text{ km}$",
      "E": "$140\\text{ km}$"
    },
    "answer": "B",
    "explanation": "Tentukan terlebih dahulu besar $\\angle ABC$ di pelabuhan $B$:\n- Arah balik dari $B$ ke $A$ adalah $040^\\circ + 180^\\circ = 220^\\circ$.\n- Arah dari $B$ ke $C$ adalah $160^\\circ$.\n- Sehingga $\\angle ABC = 220^\\circ - 160^\\circ = 60^\\circ$.\nTerapkan aturan kosinus pada $\\triangle ABC$:\n$$AC^2 = AB^2 + BC^2 - 2(AB)(BC)\\cos 60^\\circ$$\n$$AC^2 = 60^2 + 80^2 - 2(60)(80)\\left(\\frac{1}{2}\\right) = 3600 + 6400 - 4800 = 5200$$\n$$AC = \\sqrt{5200} = \\sqrt{400 \\cdot 13} = 20\\sqrt{13}\\text{ km}$$\nJadi, jarak langsung dari pelabuhan $A$ ke pelabuhan $C$ adalah $20\\sqrt{13}\\text{ km}$ (B).",
    "hasDiagram": false
  },
  {
    "id": 105,
    "code": "TRG-105",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Jarak Dua Kapal Berangkat Bersamaan (Bearing & Aturan Kosinus)",
    "grade": "Kelas 10",
    "indicator": "Menghitung jarak dua kapal yang berangkat dari pelabuhan yang sama pada dua jurusan tiga angka berbeda setelah selang waktu tertentu.",
    "question": "Dua buah kapal $K_1$ dan $K_2$ berangkat bersamaan dari pelabuhan $O$. Kapal $K_1$ berlayar dengan kecepatan $20\\text{ km/jam}$ pada jurusan tiga angka $030^\\circ$, sedangkan kapal $K_2$ berlayar dengan kecepatan $30\\text{ km/jam}$ pada jurusan tiga angka $150^\\circ$. Jarak kedua kapal setelah berlayar selama $2\\text{ jam}$ adalah ....",
    "options": {
      "A": "$20\\sqrt{19}\\text{ km}$",
      "B": "$10\\sqrt{19}\\text{ km}$",
      "C": "$20\\sqrt{7}\\text{ km}$",
      "D": "$20\\sqrt{13}\\text{ km}$",
      "E": "$100\\text{ km}$"
    },
    "answer": "A",
    "explanation": "Setelah $2\\text{ jam}$, jarak masing-masing kapal dari pelabuhan $O$ adalah:\n- $OK_1 = 20 \\times 2 = 40\\text{ km}$\n- $OK_2 = 30 \\times 2 = 60\\text{ km}$\nBesar sudut apit lintasan kedua kapal di titik $O$:\n$$\\angle K_1 O K_2 = 150^\\circ - 030^\\circ = 120^\\circ$$\nGunakan aturan kosinus pada $\\triangle OK_1 K_2$:\n$$K_1 K_2^2 = 40^2 + 60^2 - 2(40)(60)\\cos 120^\\circ = 1600 + 3600 - 4800\\left(-\\frac{1}{2}\\right) = 5200 + 2400 = 7600$$\n$$K_1 K_2 = \\sqrt{7600} = \\sqrt{400 \\cdot 19} = 20\\sqrt{19}\\text{ km}$$\nJadi, jarak kedua kapal setelah $2\\text{ jam}$ adalah $20\\sqrt{19}\\text{ km}$ (A).",
    "hasDiagram": false
  },
  {
    "id": 106,
    "code": "TRG-106",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Menentukan Jurusan Tiga Angka dari Lintasan Dua Segmen",
    "grade": "Kelas 10",
    "indicator": "Menentukan jurusan tiga angka langsung dari titik awal ke titik akhir setelah menempuh lintasan dua segmen.",
    "question": "Perhatikan diagram lintasan pelayaran berikut. Sebuah perahu patroli berlayar dari pos $P$ menuju pos $Q$ sejauh $15\\text{ km}$ dengan jurusan tiga angka $055^\\circ$, kemudian berbelok menuju pos $R$ sejauh $15\\sqrt{3}\\text{ km}$ dengan jurusan tiga angka $145^\\circ$. Besar jurusan tiga angka dari pos $P$ langsung menuju pos $R$ adalah ....",
    "options": {
      "A": "$085^\\circ$",
      "B": "$105^\\circ$",
      "C": "$115^\\circ$",
      "D": "$125^\\circ$",
      "E": "$295^\\circ$"
    },
    "answer": "C",
    "explanation": "Tentukan terlebih dahulu besar sudut dalam $\\angle PQR$ di pos $Q$:\n- Arah balik dari $Q$ ke $P$ adalah $055^\\circ + 180^\\circ = 235^\\circ$.\n- Arah dari $Q$ ke $R$ adalah $145^\\circ$.\n- Maka $\\angle PQR = 235^\\circ - 145^\\circ = 90^\\circ$, sehingga $\\triangle PQR$ siku-siku di $Q$.\nTentukan besar $\\angle QPR$ menggunakan perbandingan tangen:\n$$\\tan(\\angle QPR) = \\frac{QR}{PQ} = \\frac{15\\sqrt{3}}{15} = \\sqrt{3} \\implies \\angle QPR = 60^\\circ$$\nKarena pos $R$ berada di sisi searah jarum jam dari ruas garis $PQ$, maka jurusan tiga angka $R$ dari $P$ adalah:\n$$055^\\circ + 60^\\circ = 115^\\circ$$\nJadi, jawabannya adalah $115^\\circ$ (C).",
    "hasDiagram": true,
    "diagram": {
      "type": "bearing",
      "caption": "Lintasan perahu patroli dari pos P ke Q (055°) lalu ke R (145°)",
      "points": [
        { "id": "P", "label": "P", "x": 0, "y": 0, "showNorth": true },
        { "id": "Q", "label": "Q", "x": 12.29, "y": 8.6, "showNorth": true },
        { "id": "R", "label": "R", "x": 27.19, "y": -12.68 }
      ],
      "segments": [
        { "from": "P", "to": "Q", "label": "15 km", "color": "indigo" },
        { "from": "Q", "to": "R", "label": "15√3 km", "color": "teal" },
        { "from": "P", "to": "R", "dashed": true, "color": "rose" }
      ],
      "bearings": [
        { "at": "P", "to": "Q", "angleLabel": "055°" },
        { "at": "Q", "to": "R", "angleLabel": "145°" }
      ]
    }
  },
  {
    "id": 107,
    "code": "TRG-107",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Survei Pemetaan Jarak Melintasi Danau (Aturan Sinus)",
    "grade": "Kelas 10",
    "indicator": "Menerapkan aturan sinus untuk mengukur jarak tak langsung antara dua titik yang terhalang danau.",
    "question": "Seorang surveyor ingin mengukur jarak antara dua patok $A$ dan $B$ yang terpisah oleh sebuah danau. Ia menetapkan titik $C$ di daratan sedemikian rupa sehingga $AC = 120\\text{ m}$, $\\angle BAC = 75^\\circ$, dan $\\angle ACB = 60^\\circ$. Jarak antara patok $A$ dan patok $B$ adalah ....",
    "options": {
      "A": "$40\\sqrt{6}\\text{ m}$",
      "B": "$60\\sqrt{2}\\text{ m}$",
      "C": "$60\\sqrt{3}\\text{ m}$",
      "D": "$60\\sqrt{6}\\text{ m}$",
      "E": "$120\\sqrt{6}\\text{ m}$"
    },
    "answer": "D",
    "explanation": "Tentukan besar sudut ketiga $\\angle ABC$ pada $\\triangle ABC$:\n$$\\angle ABC = 180^\\circ - (75^\\circ + 60^\\circ) = 45^\\circ$$\nTerapkan aturan sinus untuk mencari panjang $AB$:\n$$\\frac{AB}{\\sin(\\angle ACB)} = \\frac{AC}{\\sin(\\angle ABC)}$$\n$$\\frac{AB}{\\sin 60^\\circ} = \\frac{120}{\\sin 45^\\circ}$$\n$$AB = \\frac{120 \\cdot \\frac{1}{2}\\sqrt{3}}{\\frac{1}{2}\\sqrt{2}} = \\frac{120\\sqrt{3}}{\\sqrt{2}} = 60\\sqrt{6}\\text{ m}$$\nJadi, jarak antara patok $A$ dan $B$ adalah $60\\sqrt{6}\\text{ m}$ (D).",
    "hasDiagram": false
  },
  {
    "id": 108,
    "code": "TRG-108",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Kecepatan Kapal Berdasarkan Perubahan Sudut Depresi",
    "grade": "Kelas 10",
    "indicator": "Menghitung kecepatan kapal yang bergerak mendekati menara berdasarkan perubahan sudut depresi dalam selang waktu tertentu.",
    "question": "Dari puncak menara kontrol setinggi $45\\text{ m}$ di tepi pantai, seorang petugas melihat sebuah perahu motor melaju lurus mendekati menara dengan kecepatan konstan. Pada suatu saat sudut depresi perahu adalah $30^\\circ$, dan tepat $10\\text{ detik}$ kemudian sudut depresinya berubah menjadi $60^\\circ$. Kecepatan perahu motor tersebut adalah ....",
    "options": {
      "A": "$3\\sqrt{3}\\text{ m/s}$",
      "B": "$1{,}5\\sqrt{3}\\text{ m/s}$",
      "C": "$4{,}5\\sqrt{3}\\text{ m/s}$",
      "D": "$6\\sqrt{3}\\text{ m/s}$",
      "E": "$30\\sqrt{3}\\text{ m/s}$"
    },
    "answer": "A",
    "explanation": "Hitung jarak mendatar perahu terhadap kaki menara pada kedua pengamatan:\n- Saat sudut depresi $30^\\circ$: $x_1 = \\frac{45}{\\tan 30^\\circ} = \\frac{45}{1/\\sqrt{3}} = 45\\sqrt{3}\\text{ m}$.\n- Saat sudut depresi $60^\\circ$: $x_2 = \\frac{45}{\\tan 60^\\circ} = \\frac{45}{\\sqrt{3}} = 15\\sqrt{3}\\text{ m}$.\nJarak yang ditempuh perahu selama $10\\text{ detik}$:\n$$\\Delta x = x_1 - x_2 = 45\\sqrt{3} - 15\\sqrt{3} = 30\\sqrt{3}\\text{ m}$$\nKecepatan perahu motor:\n$$v = \\frac{\\Delta x}{t} = \\frac{30\\sqrt{3}}{10} = 3\\sqrt{3}\\text{ m/s}$$\nJadi, kecepatan perahu motor tersebut adalah $3\\sqrt{3}\\text{ m/s}$ (A).",
    "hasDiagram": false
  },
  {
    "id": 109,
    "code": "TRG-109",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Dua Pengamat Sepihak Mencari Tinggi Menara",
    "grade": "Kelas 10",
    "indicator": "Menghitung tinggi menara dari dua titik pengamatan segaris pada sisi yang sama dengan jarak dan dua sudut elevasi yang diketahui.",
    "question": "Perhatikan gambar pengukuran tinggi menara oleh dua pengamat $A$ dan $B$ yang berada segaris pada sisi yang sama berikut. Jarak antara pengamat $A$ dan $B$ adalah $40\\text{ m}$. Sudut elevasi puncak menara dari titik $A$ adalah $30^\\circ$ dan dari titik $B$ adalah $60^\\circ$. Jika tinggi mata pengamat diabaikan, tinggi menara tersebut adalah ....",
    "options": {
      "A": "$20\\text{ m}$",
      "B": "$20\\sqrt{3}\\text{ m}$",
      "C": "$40\\sqrt{3}\\text{ m}$",
      "D": "$20(\\sqrt{3} + 1)\\text{ m}$",
      "E": "$40\\text{ m}$"
    },
    "answer": "B",
    "explanation": "Misalkan tinggi menara $t$ dan jarak titik $B$ ke kaki menara adalah $x$.\nDari titik $B$: $\\tan 60^\\circ = \\frac{t}{x} \\implies x = \\frac{t}{\\sqrt{3}}$.\nDari titik $A$: $\\tan 30^\\circ = \\frac{t}{x + 40} \\implies x + 40 = t\\sqrt{3}$.\nSubstitusikan $x = \\frac{t}{\\sqrt{3}}$ ke persamaan kedua:\n$$\\frac{t}{\\sqrt{3}} + 40 = t\\sqrt{3} \\implies 40 = t\\left(\\sqrt{3} - \\frac{1}{\\sqrt{3}}\\right) = t \\cdot \\frac{2}{\\sqrt{3}}$$\n$$t = \\frac{40\\sqrt{3}}{2} = 20\\sqrt{3}\\text{ m}$$\nJadi, tinggi menara tersebut adalah $20\\sqrt{3}\\text{ m}$ (B).",
    "hasDiagram": true,
    "diagram": {
      "type": "elevation",
      "caption": "Pengukuran tinggi menara dari dua titik sepihak A dan B berjarak 40 m",
      "scene": "tower-two-same-side",
      "heightLabel": "t = ?",
      "distanceLabel": "40 m",
      "angle1": "30°",
      "angle2": "60°",
      "angle1Deg": 30,
      "angle2Deg": 60,
      "observerLabel": "A",
      "observer2Label": "B"
    }
  },
  {
    "id": 110,
    "code": "TRG-110",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Kecepatan Pesawat dengan Perubahan Sudut Elevasi",
    "grade": "Kelas 10",
    "indicator": "Menghitung kecepatan pesawat yang terbang mendatar pada ketinggian tetap berdasarkan perubahan sudut elevasi.",
    "question": "Sebuah pesawat terbang melintas mendatar pada ketinggian tetap $1200\\text{ m}$ di atas sebuah stasiun radar. Pada suatu saat, pesawat terdeteksi pada sudut elevasi $45^\\circ$. Setelah $10\\text{ detik}$ terbang lurus menjauhi stasiun radar pada arah yang sama, sudut elevasinya turun menjadi $30^\\circ$. Kecepatan terbang pesawat tersebut adalah ....",
    "options": {
      "A": "$120\\sqrt{3}\\text{ m/s}$",
      "B": "$120(\\sqrt{3} + 1)\\text{ m/s}$",
      "C": "$60(\\sqrt{3} - 1)\\text{ m/s}$",
      "D": "$40(3 - \\sqrt{3})\\text{ m/s}$",
      "E": "$120(\\sqrt{3} - 1)\\text{ m/s}$"
    },
    "answer": "E",
    "explanation": "Hitung jarak mendatar pesawat terhadap stasiun radar pada posisi awal dan akhir:\n- Awal ($45^\\circ$): $x_1 = \\frac{1200}{\\tan 45^\\circ} = 1200\\text{ m}$.\n- Akhir ($30^\\circ$): $x_2 = \\frac{1200}{\\tan 30^\\circ} = 1200\\sqrt{3}\\text{ m}$.\nJarak mendatar yang ditempuh pesawat selama $10\\text{ detik}$:\n$$\\Delta x = x_2 - x_1 = 1200\\sqrt{3} - 1200 = 1200(\\sqrt{3} - 1)\\text{ m}$$\nKecepatan pesawat:\n$$v = \\frac{\\Delta x}{t} = \\frac{1200(\\sqrt{3} - 1)}{10} = 120(\\sqrt{3} - 1)\\text{ m/s}$$\nJadi, kecepatan terbang pesawat tersebut adalah $120(\\sqrt{3} - 1)\\text{ m/s}$ (E).",
    "hasDiagram": false
  },
  {
    "id": 111,
    "code": "TRG-111",
    "level": "L2",
    "cognitiveTag": "C3 - Menerapkan",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Pergeseran Tangga pada Dinding",
    "grade": "Kelas 10",
    "indicator": "Menghitung jarak pergeseran kaki tangga pada lantai ketika sudut kemiringan tangga berubah.",
    "question": "Sebuah tangga sepanjang $10\\text{ m}$ bersandar pada dinding vertikal sehingga ujung bawahnya membentuk sudut $60^\\circ$ terhadap lantai mendatar. Jika ujung bawah tangga digeser menjauhi dinding hingga membentuk sudut $45^\\circ$ terhadap lantai, maka jarak pergeseran ujung bawah tangga pada lantai adalah ....",
    "options": {
      "A": "$5(\\sqrt{2} - 1)\\text{ m}$",
      "B": "$5(\\sqrt{3} - \\sqrt{2})\\text{ m}$",
      "C": "$5(\\sqrt{2} + 1)\\text{ m}$",
      "D": "$10(\\sqrt{2} - 1)\\text{ m}$",
      "E": "$5(\\sqrt{3} - 1)\\text{ m}$"
    },
    "answer": "A",
    "explanation": "Hitung jarak ujung bawah tangga dari dinding pada kedua posisi:\n- Posisi awal ($60^\\circ$): $x_1 = 10\\cos 60^\\circ = 10\\left(\\frac{1}{2}\\right) = 5\\text{ m}$.\n- Posisi akhir ($45^\\circ$): $x_2 = 10\\cos 45^\\circ = 10\\left(\\frac{\\sqrt{2}}{2}\\right) = 5\\sqrt{2}\\text{ m}$.\nJarak pergeseran ujung bawah tangga di lantai:\n$$\\Delta x = x_2 - x_1 = 5\\sqrt{2} - 5 = 5(\\sqrt{2} - 1)\\text{ m}$$\nJadi, jarak pergeseran ujung bawah tangga adalah $5(\\sqrt{2} - 1)\\text{ m}$ (A).",
    "hasDiagram": false
  },
  {
    "id": 112,
    "code": "TRG-112",
    "level": "L3",
    "cognitiveTag": "C4 - Menganalisis",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Dua Gedung Berbeda Tinggi (Elevasi dan Depresi)",
    "grade": "Kelas 10",
    "indicator": "Menganalisis hubungan sudut elevasi dan sudut depresi dari puncak suatu gedung ke puncak dan kaki gedung lain untuk menentukan tinggi gedung.",
    "question": "Perhatikan gambar dua gedung $A$ dan $B$ yang berdiri tegak di atas tanah datar berikut. Dari puncak gedung $A$, sudut elevasi ke puncak gedung $B$ adalah $30^\\circ$ dan sudut depresi ke kaki gedung $B$ adalah $60^\\circ$. Jika tinggi gedung $A$ adalah $24\\text{ m}$, maka tinggi gedung $B$ adalah ....",
    "options": {
      "A": "$8\\text{ m}$",
      "B": "$24\\sqrt{3}\\text{ m}$",
      "C": "$28\\text{ m}$",
      "D": "$32\\text{ m}$",
      "E": "$48\\text{ m}$"
    },
    "answer": "D",
    "explanation": "Misalkan jarak mendatar kedua gedung adalah $d$, tinggi gedung $A$ adalah $h_A = 24\\text{ m}$, dan tinggi gedung $B$ adalah $h_B$.\n1) Dari sudut depresi $60^\\circ$ ke kaki gedung $B$:\n$$\\tan 60^\\circ = \\frac{h_A}{d} \\implies \\sqrt{3} = \\frac{24}{d} \\implies d = \\frac{24}{\\sqrt{3}} = 8\\sqrt{3}\\text{ m}$$\n2) Dari sudut elevasi $30^\\circ$ ke puncak gedung $B$:\n$$\\tan 30^\\circ = \\frac{h_B - h_A}{d} \\implies \\frac{1}{\\sqrt{3}} = \\frac{h_B - 24}{8\\sqrt{3}}$$\n$$h_B - 24 = 8 \\implies h_B = 32\\text{ m}$$\nJadi, tinggi gedung $B$ adalah $32\\text{ m}$ (D).",
    "hasDiagram": true,
    "diagram": {
      "type": "elevation",
      "caption": "Pengamatan puncak (elevasi 30°) dan kaki (depresi 60°) gedung B dari puncak gedung A setinggi 24 m",
      "scene": "two-buildings",
      "heightLabel": "24 m",
      "upperHeightLabel": "hB = ?",
      "angle1": "30°",
      "angle2": "60°",
      "angle1Deg": 30,
      "angle2Deg": 60,
      "observerLabel": "Gedung A",
      "subjectLabel": "Gedung B"
    }
  },
  {
    "id": 113,
    "code": "TRG-113",
    "level": "L3",
    "cognitiveTag": "C4 - Menganalisis",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Jarak Terdekat Lintasan Kapal ke Pulau Karang (Bearing)",
    "grade": "Kelas 10",
    "indicator": "Menganalisis perubahan sudut bearing sebuah objek selama kapal melaju lurus untuk menentukan jarak terdekat lintasan kapal ke objek tersebut.",
    "question": "Sebuah kapal berlayar lurus dari titik $A$ ke arah Timur ($090^\\circ$) dengan kecepatan tetap $12\\text{ km/jam}$. Saat berada di titik $A$, awak kapal melihat sebuah pulau karang $M$ pada jurusan tiga angka $060^\\circ$. Setelah berlayar selama $2\\text{ jam}$ hingga tiba di titik $B$, pulau karang $M$ terlihat pada jurusan tiga angka $030^\\circ$. Jika kapal melanjutkan pelayaran lurus ke Timur, jarak terdekat antara lintasan kapal dan pulau karang $M$ adalah ....",
    "options": {
      "A": "$12\\text{ km}$",
      "B": "$12\\sqrt{3}\\text{ km}$",
      "C": "$24\\text{ km}$",
      "D": "$24\\sqrt{3}\\text{ km}$",
      "E": "$36\\text{ km}$"
    },
    "answer": "B",
    "explanation": "Jarak tempuh kapal dari $A$ ke $B$ selama $2\\text{ jam}$ adalah $AB = 12 \\times 2 = 24\\text{ km}$ ke arah Timur ($090^\\circ$).\nTentukan sudut-sudut pada $\\triangle ABM$:\n- Di titik $A$: $\\angle MAB = 090^\\circ - 060^\\circ = 30^\\circ$.\n- Di titik $B$: arah $BM$ ($030^\\circ$) membentuk sudut $90^\\circ - 30^\\circ = 60^\\circ$ terhadap perpanjangan arah Timur, sehingga sudut dalam $\\angle ABM = 180^\\circ - 60^\\circ = 120^\\circ$.\n- Maka $\\angle AMB = 180^\\circ - (30^\\circ + 120^\\circ) = 30^\\circ$.\nKarena $\\angle MAB = \\angle AMB = 30^\\circ$, maka $\\triangle ABM$ sama kaki dengan $BM = AB = 24\\text{ km}$.\nJarak terdekat $d$ adalah jarak tegak lurus dari $M$ ke garis lurus lintasan $AB$ (membentuk sudut $60^\\circ$ di $B$):\n$$d = BM\\sin 60^\\circ = 24 \\cdot \\frac{\\sqrt{3}}{2} = 12\\sqrt{3}\\text{ km}$$\nJadi, jarak terdekat lintasan kapal ke pulau karang $M$ adalah $12\\sqrt{3}\\text{ km}$ (B).",
    "hasDiagram": false
  },
  {
    "id": 114,
    "code": "TRG-114",
    "level": "L3",
    "cognitiveTag": "C4 - Menganalisis",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Pengukuran Tinggi Menara di Atas Lereng Bukit",
    "grade": "Kelas 10",
    "indicator": "Memodelkan segitiga miring pada lereng bukit dan menerapkan aturan sinus untuk menghitung tinggi menara vertikal.",
    "question": "Sebuah menara pemancar berdiri vertikal di puncak bukit yang lerengnya memiliki sudut kemiringan $15^\\circ$ terhadap bidang mendatar. Dari titik $P$ pada lereng bukit yang berjarak $40\\text{ m}$ (diukur sepanjang lereng) dari kaki menara $Q$, puncak menara $T$ terlihat dengan sudut elevasi $45^\\circ$ terhadap garis mendatar. Tinggi menara pemancar ($QT$) tersebut adalah ....",
    "options": {
      "A": "$20\\text{ m}$",
      "B": "$20\\sqrt{3}\\text{ m}$",
      "C": "$40\\sqrt{2}\\text{ m}$",
      "D": "$10\\sqrt{6}\\text{ m}$",
      "E": "$20\\sqrt{2}\\text{ m}$"
    },
    "answer": "E",
    "explanation": "Tinjau $\\triangle PQT$ dengan $P$ titik pengamat, $Q$ kaki menara, dan $T$ puncak menara:\n- Lereng $PQ$ membentuk sudut $15^\\circ$ terhadap horizontal, sedangkan garis pandang $PT$ membentuk sudut $45^\\circ$ terhadap horizontal, sehingga:\n$$\\angle QPT = 45^\\circ - 15^\\circ = 30^\\circ$$\n- Menara $QT$ berdiri vertikal ($90^\\circ$ terhadap horizontal) dan garis pandang $PT$ bersudut $45^\\circ$ terhadap horizontal, sehingga sudut puncak:\n$$\\angle PTQ = 90^\\circ - 45^\\circ = 45^\\circ$$\nTerapkan aturan sinus pada $\\triangle PQT$:\n$$\\frac{QT}{\\sin(\\angle QPT)} = \\frac{PQ}{\\sin(\\angle PTQ)} \\implies \\frac{QT}{\\sin 30^\\circ} = \\frac{40}{\\sin 45^\\circ}$$\n$$QT = \\frac{40 \\cdot \\frac{1}{2}}{\\frac{1}{2}\\sqrt{2}} = \\frac{40}{\\sqrt{2}} = 20\\sqrt{2}\\text{ m}$$\nJadi, tinggi menara pemancar tersebut adalah $20\\sqrt{2}\\text{ m}$ (E).",
    "hasDiagram": false
  },
  {
    "id": 115,
    "code": "TRG-115",
    "level": "L3",
    "cognitiveTag": "C4 - Menganalisis",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Navigasi Triangulasi Tiga Pelabuhan (Bearing & Aturan Sinus)",
    "grade": "Kelas 10",
    "indicator": "Menganalisis peta navigasi tiga pelabuhan dengan berbagai jurusan tiga angka menggunakan aturan sinus dan bearing balik.",
    "question": "Perhatikan peta navigasi tiga pelabuhan $A$, $B$, dan $C$ berikut. Pelabuhan $B$ berjarak $40\\text{ km}$ dari pelabuhan $A$ pada jurusan tiga angka $030^\\circ$. Pelabuhan $C$ terletak pada jurusan tiga angka $105^\\circ$ dari $A$ sekaligus pada jurusan tiga angka $150^\\circ$ dari $B$. Jarak dari pelabuhan $A$ ke pelabuhan $C$ serta jurusan tiga angka dari $C$ ke $B$ berturut-turut adalah ....",
    "options": {
      "A": "$20\\sqrt{6}\\text{ km}$ dan $315^\\circ$",
      "B": "$20\\sqrt{3}\\text{ km}$ dan $330^\\circ$",
      "C": "$20\\sqrt{6}\\text{ km}$ dan $330^\\circ$",
      "D": "$40\\sqrt{6}\\text{ km}$ dan $330^\\circ$",
      "E": "$20\\sqrt{6}\\text{ km}$ dan $285^\\circ$"
    },
    "answer": "C",
    "explanation": "Tentukan sudut-sudut dalam $\\triangle ABC$:\n- Di $A$: $\\angle BAC = 105^\\circ - 030^\\circ = 75^\\circ$.\n- Di $B$: arah balik dari $B$ ke $A$ adalah $030^\\circ + 180^\\circ = 210^\\circ$, sedangkan arah ke $C$ adalah $150^\\circ$, sehingga $\\angle ABC = 210^\\circ - 150^\\circ = 60^\\circ$.\n- Di $C$: $\\angle ACB = 180^\\circ - (75^\\circ + 60^\\circ) = 45^\\circ$.\nHitung jarak $AC$ dengan aturan sinus:\n$$\\frac{AC}{\\sin 60^\\circ} = \\frac{AB}{\\sin 45^\\circ} \\implies AC = \\frac{40 \\cdot \\frac{1}{2}\\sqrt{3}}{\\frac{1}{2}\\sqrt{2}} = \\frac{40\\sqrt{3}}{\\sqrt{2}} = 20\\sqrt{6}\\text{ km}$$\nJurusan tiga angka balik dari $C$ ke $B$ adalah arah dari $B$ ke $C$ ditambah $180^\\circ$:\n$$150^\\circ + 180^\\circ = 330^\\circ$$\nJadi, jarak $AC = 20\\sqrt{6}\\text{ km}$ dan jurusan tiga angka dari $C$ ke $B$ adalah $330^\\circ$ (C).",
    "hasDiagram": true,
    "diagram": {
      "type": "bearing",
      "caption": "Peta posisi tiga pelabuhan A, B, dan C dengan jurusan tiga angka",
      "points": [
        { "id": "A", "label": "A", "x": 0, "y": 0, "showNorth": true },
        { "id": "B", "label": "B", "x": 20, "y": 34.64, "showNorth": true },
        { "id": "C", "label": "C", "x": 47.32, "y": -12.68 }
      ],
      "segments": [
        { "from": "A", "to": "B", "label": "40 km", "color": "indigo" },
        { "from": "B", "to": "C", "color": "teal" },
        { "from": "A", "to": "C", "label": "AC = ?", "dashed": true, "color": "rose" }
      ],
      "bearings": [
        { "at": "A", "to": "B", "angleLabel": "030°" },
        { "at": "A", "to": "C", "angleLabel": "105°" },
        { "at": "B", "to": "C", "angleLabel": "150°" }
      ]
    }
  },
  {
    "id": 116,
    "code": "TRG-116",
    "level": "L3",
    "cognitiveTag": "C4 - Menganalisis",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Pengamatan Menara 3D dari Dua Arah Mata Angin Saling Tegak Lurus",
    "grade": "Kelas 10",
    "indicator": "Mengintegrasikan konsep sudut elevasi pada bidang vertikal dan teorema Pythagoras pada bidang horizontal untuk menentukan tinggi menara.",
    "question": "Sebuah menara berdiri vertikal di titik $O$ pada lapangan datar. Pengamat $A$ berada tepat di sebelah Selatan menara dan melihat puncak menara $T$ dengan sudut elevasi $30^\\circ$. Pengamat $B$ berada tepat di sebelah Timur menara dan melihat puncak menara $T$ dengan sudut elevasi $45^\\circ$. Jika jarak mendatar antara pengamat $A$ dan pengamat $B$ adalah $20\\text{ m}$, maka tinggi menara tersebut adalah ....",
    "options": {
      "A": "$10\\text{ m}$",
      "B": "$10\\sqrt{2}\\text{ m}$",
      "C": "$10\\sqrt{3}\\text{ m}$",
      "D": "$5\\sqrt{2}\\text{ m}$",
      "E": "$20\\text{ m}$"
    },
    "answer": "A",
    "explanation": "Misalkan tinggi menara $OT = h$.\n- Pada segitiga vertikal $\\triangle AOT$ (siku-siku di $O$):\n$$OA = \\frac{h}{\\tan 30^\\circ} = h\\sqrt{3}$$\n- Pada segitiga vertikal $\\triangle BOT$ (siku-siku di $O$):\n$$OB = \\frac{h}{\\tan 45^\\circ} = h$$\nKarena $A$ berada di arah Selatan $O$ dan $B$ di arah Timur $O$, maka $\\angle AOB = 90^\\circ$.\nTerapkan teorema Pythagoras pada $\\triangle AOB$ di bidang datar:\n$$OA^2 + OB^2 = AB^2 \\implies (h\\sqrt{3})^2 + h^2 = 20^2$$\n$$3h^2 + h^2 = 400 \\implies 4h^2 = 400 \\implies h^2 = 100 \\implies h = 10\\text{ m}$$\nJadi, tinggi menara tersebut adalah $10\\text{ m}$ (A).",
    "hasDiagram": false
  },
  {
    "id": 117,
    "code": "TRG-117",
    "level": "L3",
    "cognitiveTag": "C5 - Mengevaluasi",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Pemodelan Ketinggian Drone Melintasi Pengamat",
    "grade": "Kelas 10",
    "indicator": "Memodelkan lintasan drone yang melewati tepat di atas pengamat dari barat ke timur untuk menghitung ketinggian terbangnya.",
    "question": "Sebuah drone pemantau terbang mendatar lurus dari arah barat ke timur pada ketinggian tetap $h\\text{ meter}$ dengan kecepatan konstan $20\\text{ m/s}$. Seorang operator di tanah (tepat di bawah garis lintasan drone) mengamati drone pada sudut elevasi $30^\\circ$ di sebelah baratnya. Tepat $12\\text{ detik}$ kemudian, drone telah melewati atas kepala operator dan teramati pada sudut elevasi $60^\\circ$ di sebelah timurnya. Ketinggian terbang drone ($h$) tersebut adalah ....",
    "options": {
      "A": "$60\\text{ m}$",
      "B": "$80\\sqrt{3}\\text{ m}$",
      "C": "$120\\sqrt{3}\\text{ m}$",
      "D": "$180\\text{ m}$",
      "E": "$60\\sqrt{3}\\text{ m}$"
    },
    "answer": "E",
    "explanation": "Total jarak mendatar yang ditempuh drone selama $12\\text{ detik}$:\n$$s = v \\cdot t = 20 \\times 12 = 240\\text{ m}$$\nKarena drone mula-mula berada di barat lalu melintas hingga ke timur operator (berlawanan sisi), jarak tempuh $s$ merupakan jumlah jarak mendatar barat ($x_1$) dan timur ($x_2$):\n- $x_1 = \\frac{h}{\\tan 30^\\circ} = h\\sqrt{3}$\n- $x_2 = \\frac{h}{\\tan 60^\\circ} = \\frac{h}{\\sqrt{3}}$\nSubstitusikan ke $x_1 + x_2 = 240$:\n$$h\\sqrt{3} + \\frac{h}{\\sqrt{3}} = 240 \\implies h\\left(\\frac{3 + 1}{\\sqrt{3}}\\right) = 240 \\implies \\frac{4h}{\\sqrt{3}} = 240$$\n$$h = 60\\sqrt{3}\\text{ m}$$\nJadi, ketinggian terbang drone adalah $60\\sqrt{3}\\text{ m}$ (E).",
    "hasDiagram": false
  },
  {
    "id": 118,
    "code": "TRG-118",
    "level": "L3",
    "cognitiveTag": "C4 - Menganalisis",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Kecepatan Relatif Dua Kapal dari Pengamatan Sudut Depresi",
    "grade": "Kelas 10",
    "indicator": "Mengintegrasikan perhitungan jarak dua kapal dari sudut depresi dengan konsep kecepatan relatif gerak lurus beraturan.",
    "question": "Perhatikan gambar pengamatan dua kapal $K_1$ dan $K_2$ dari puncak mercusuar setinggi $90\\text{ m}$ di atas permukaan laut berikut. Pada suatu saat, kedua kapal berada segaris pada sisi yang sama dengan kaki mercusuar; sudut depresi ke kapal $K_1$ adalah $60^\\circ$ dan sudut depresi ke kapal $K_2$ adalah $30^\\circ$. Jika kapal $K_1$ berlayar lurus menuju mercusuar dengan kecepatan $3\\text{ m/s}$ dan kapal $K_2$ mengejar di belakangnya pada lintasan yang sama dengan kecepatan $15\\text{ m/s}$, waktu yang dibutuhkan kapal $K_2$ untuk menyusul kapal $K_1$ adalah ....",
    "options": {
      "A": "$3\\sqrt{3}\\text{ detik}$",
      "B": "$4\\sqrt{3}\\text{ detik}$",
      "C": "$5\\sqrt{3}\\text{ detik}$",
      "D": "$\\frac{10\\sqrt{3}}{3}\\text{ detik}$",
      "E": "$10\\sqrt{3}\\text{ detik}$"
    },
    "answer": "C",
    "explanation": "Hitung jarak awal kedua kapal dari kaki mercusuar:\n- Jarak $K_1$: $d_1 = \\frac{90}{\\tan 60^\\circ} = \\frac{90}{\\sqrt{3}} = 30\\sqrt{3}\\text{ m}$.\n- Jarak $K_2$: $d_2 = \\frac{90}{\\tan 30^\\circ} = 90\\sqrt{3}\\text{ m}$.\nJarak pisah awal antara $K_2$ dan $K_1$:\n$$\\Delta d = d_2 - d_1 = 90\\sqrt{3} - 30\\sqrt{3} = 60\\sqrt{3}\\text{ m}$$\nKarena keduanya bergerak searah menuju mercusuar, kecepatan relatif $K_2$ mengejar $K_1$ adalah:\n$$v_{\\text{rel}} = 15 - 3 = 12\\text{ m/s}$$\nWaktu yang dibutuhkan $K_2$ untuk menyusul $K_1$:\n$$t = \\frac{\\Delta d}{v_{\\text{rel}}} = \\frac{60\\sqrt{3}}{12} = 5\\sqrt{3}\\text{ detik}$$\n(Dalam waktu $5\\sqrt{3}\\text{ detik}$, $K_1$ baru menempuh $15\\sqrt{3}\\text{ m} < 30\\sqrt{3}\\text{ m}$, sehingga penyusulan terjadi sebelum mencapai mercusuar).\nJadi, jawabannya adalah $5\\sqrt{3}\\text{ detik}$ (C).",
    "hasDiagram": true,
    "diagram": {
      "type": "elevation",
      "caption": "Pengamatan kapal K₁ (depresi 60°) dan kapal K₂ (depresi 30°) dari puncak mercusuar 90 m",
      "scene": "cliff-two-ships",
      "heightLabel": "90 m",
      "angle1": "30°",
      "angle2": "60°",
      "angle1Deg": 30,
      "angle2Deg": 60,
      "observerLabel": "K₂",
      "observer2Label": "K₁",
      "subjectLabel": "Mercusuar"
    }
  },
  {
    "id": 119,
    "code": "TRG-119",
    "level": "L3",
    "cognitiveTag": "C4 - Menganalisis",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Analisis Perubahan Panjang Bayangan Terhadap Sudut Elevasi Matahari",
    "grade": "Kelas 10",
    "indicator": "Menganalisis selisih panjang bayangan benda pada dua sudut elevasi matahari untuk memprediksi panjang bayangan benda lain.",
    "question": "Panjang bayangan sebuah tugu di atas tanah datar saat sudut elevasi sinar matahari $30^\\circ$ adalah $12\\text{ m}$ lebih panjang daripada saat sudut elevasi sinar matahari $45^\\circ$. Jika di dekat tugu berdiri sebuah pohon yang tingginya tepat setengah dari tinggi tugu tersebut, maka panjang bayangan pohon pada saat sudut elevasi sinar matahari $60^\\circ$ adalah ....",
    "options": {
      "A": "$(3 - \\sqrt{3})\\text{ m}$",
      "B": "$3(\\sqrt{3} + 1)\\text{ m}$",
      "C": "$2(3 + \\sqrt{3})\\text{ m}$",
      "D": "$(3 + \\sqrt{3})\\text{ m}$",
      "E": "$3(3 + \\sqrt{3})\\text{ m}$"
    },
    "answer": "D",
    "explanation": "Misalkan tinggi tugu adalah $T$.\n- Panjang bayangan tugu saat elevasi $30^\\circ$: $s_1 = \\frac{T}{\\tan 30^\\circ} = T\\sqrt{3}$.\n- Panjang bayangan tugu saat elevasi $45^\\circ$: $s_2 = \\frac{T}{\\tan 45^\\circ} = T$.\nDari selisih panjang bayangan $s_1 - s_2 = 12$:\n$$T(\\sqrt{3} - 1) = 12 \\implies T = \\frac{12}{\\sqrt{3} - 1} \\cdot \\frac{\\sqrt{3} + 1}{\\sqrt{3} + 1} = \\frac{12(\\sqrt{3} + 1)}{2} = 6(\\sqrt{3} + 1)\\text{ m}$$\nTinggi pohon adalah setengah tinggi tugu:\n$$P = \\frac{1}{2}T = 3(\\sqrt{3} + 1)\\text{ m}$$\nPanjang bayangan pohon saat sudut elevasi matahari $60^\\circ$:\n$$s_P = \\frac{P}{\\tan 60^\\circ} = \\frac{3(\\sqrt{3} + 1)}{\\sqrt{3}} = \\sqrt{3}(\\sqrt{3} + 1) = (3 + \\sqrt{3})\\text{ m}$$\nJadi, panjang bayangan pohon tersebut adalah $(3 + \\sqrt{3})\\text{ m}$ (D).",
    "hasDiagram": false
  },
  {
    "id": 120,
    "code": "TRG-120",
    "level": "L3",
    "cognitiveTag": "C5 - Mengevaluasi",
    "topicId": 4,
    "topic": "Aplikasi Kontekstual: Elevasi, Depresi, & Navigasi (Bearing)",
    "subtopic": "Optimasi Jarak Terdekat Dua Kapal Bergerak (Bearing & Aturan Kosinus)",
    "grade": "Kelas 10",
    "indicator": "Mengoptimalkan fungsi jarak antara dua kapal yang bergerak serempak pada jurusan tiga angka berbeda menggunakan aturan kosinus dan fungsi kuadrat.",
    "question": "Dua kapal patroli $P$ dan $Q$ mula-mula berada pada jarak $30\\text{ km}$ satu sama lain, dengan posisi $Q$ tepat di sebelah Timur $P$ (jurusan $090^\\circ$). Secara bersamaan, kapal $P$ berlayar ke arah Timur ($090^\\circ$) dengan kecepatan $20\\text{ km/jam}$ dan kapal $Q$ berlayar pada jurusan tiga angka $030^\\circ$ dengan kecepatan $20\\text{ km/jam}$. Jarak terdekat yang pernah dicapai antara kedua kapal selama pelayaran tersebut adalah ....",
    "options": {
      "A": "$15\\text{ km}$",
      "B": "$15\\sqrt{3}\\text{ km}$",
      "C": "$15\\sqrt{2}\\text{ km}$",
      "D": "$20\\sqrt{3}\\text{ km}$",
      "E": "$30\\text{ km}$"
    },
    "answer": "B",
    "explanation": "Misalkan setelah waktu $t\\text{ jam}$, masing-masing kapal telah menempuh jarak $u = 20t\\text{ km}$.\n- Posisi $P$ terhadap titik awal $Q_0$ berjarak $30 - u$ di sebelah barat $Q_0$ (selama $u < 30$).\n- Posisi $Q$ berjarak $u$ dari $Q_0$ pada arah jurusan $030^\\circ$ ($60^\\circ$ ke utara dari arah Timur).\nSudut apit antara arah barat ($270^\\circ$) dan arah $030^\\circ$ di titik $Q_0$ adalah $\\angle P Q_0 Q = 180^\\circ - 60^\\circ = 120^\\circ$.\nDengan aturan kosinus, kuadrat jarak $D$ kedua kapal adalah:\n$$D^2 = (30 - u)^2 + u^2 - 2(30 - u)(u)\\cos 120^\\circ$$\n$$D^2 = (900 - 60u + u^2) + u^2 + u(30 - u) = u^2 - 30u + 900$$\nLengkapi kuadrat sempurna:\n$$D^2 = (u - 15)^2 + 675$$\nNilai minimum $D^2$ adalah $675$ (tercapai saat $u = 15\\text{ km}$ atau $t = 45\\text{ menit}$), sehingga:\n$$D_{\\min} = \\sqrt{675} = \\sqrt{225 \\cdot 3} = 15\\sqrt{3}\\text{ km}$$\nJadi, jarak terdekat antara kedua kapal adalah $15\\sqrt{3}\\text{ km}$ (B).",
    "hasDiagram": false
  }
];
