window.TRIG_BANK_BATCHES = window.TRIG_BANK_BATCHES || {};
window.TRIG_BANK_BATCHES.batch3 = [
  {
    "id": 121,
    "code": "TRG-121",
    "level": "L1",
    "cognitiveTag": "C2 — Memahami",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Amplitudo dan Nilai Minimum dari Grafik",
    "grade": "Kelas 10",
    "indicator": "Menentukan amplitudo dan nilai minimum fungsi trigonometri berdasarkan grafik yang diberikan.",
    "question": "Perhatikan grafik fungsi trigonometri $y = f(x)$ pada interval $0^\\circ \\le x \\le 360^\\circ$ berikut ini. Berdasarkan grafik tersebut, nilai amplitudo dan nilai minimum fungsi berturut-turut adalah ...",
    "options": {
      "A": "$3$ dan $-3$",
      "B": "$4$ dan $-2$",
      "C": "$3$ dan $-2$",
      "D": "$6$ dan $-2$",
      "E": "$2$ dan $-1$"
    },
    "answer": "C",
    "explanation": "1. Dari grafik terlihat nilai maksimum fungsi adalah $y_{\\text{maks}} = 4$ (tercapai di $x = 90^\\circ$) dan nilai minimum fungsi adalah $y_{\\text{min}} = -2$ (tercapai di $x = 270^\\circ$).\n2. Amplitudo fungsi dihitung dengan rumus $A = \\frac{y_{\\text{maks}} - y_{\\text{min}}}{2} = \\frac{4 - (-2)}{2} = \\frac{6}{2} = 3$.\n3. Jadi, nilai amplitudo adalah $3$ dan nilai minimum adalah $-2$.\nJawaban: C",
    "hasDiagram": true,
    "diagram": {
      "type": "trig-graph",
      "caption": "Grafik fungsi trigonometri y = f(x) pada 0° ≤ x ≤ 360°",
      "xMin": 0,
      "xMax": 360,
      "xStep": 90,
      "xUnit": "deg",
      "yMin": -3,
      "yMax": 5,
      "yStep": 1,
      "xAxisLabel": "x",
      "yAxisLabel": "y",
      "curves": [
        {
          "fn": "sin",
          "a": 3,
          "b": 1,
          "c": 0,
          "d": 1,
          "label": "y = f(x)",
          "color": "indigo"
        }
      ],
      "highlights": [
        { "xDeg": 0, "y": 1, "label": "(0°, 1)", "labelPos": "right" },
        { "xDeg": 90, "y": 4, "label": "(90°, 4)", "labelPos": "top" },
        { "xDeg": 270, "y": -2, "label": "(270°, −2)", "labelPos": "bottom" }
      ],
      "midline": 1
    }
  },
  {
    "id": 122,
    "code": "TRG-122",
    "level": "L1",
    "cognitiveTag": "C2 — Memahami",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Nilai Maksimum dan Minimum Fungsi Sinus",
    "grade": "Kelas 10",
    "indicator": "Menentukan nilai maksimum dan nilai minimum fungsi berbentuk f(x) = a sin(bx) + d.",
    "question": "Nilai maksimum dan nilai minimum dari fungsi $f(x) = -4\\sin(2x) + 5$ untuk $x \\in \\mathbb{R}$ berturut-turut adalah ...",
    "options": {
      "A": "$9$ dan $1$",
      "B": "$5$ dan $-4$",
      "C": "$9$ dan $-1$",
      "D": "$4$ dan $-4$",
      "E": "$1$ dan $-9$"
    },
    "answer": "A",
    "explanation": "1. Untuk setiap $x \\in \\mathbb{R}$, berlaku $-1 \\le \\sin(2x) \\le 1$.\n2. Kalikan ketiga ruas dengan $-4$ (tanda pertidaksamaan berbalik): $-4 \\le -4\\sin(2x) \\le 4$.\n3. Tambahkan $5$ pada ketiga ruas: $1 \\le -4\\sin(2x) + 5 \\le 9$.\n4. Dengan demikian, nilai maksimumnya adalah $|-4| + 5 = 9$ dan nilai minimumnya adalah $-|-4| + 5 = 1$.\nJawaban: A",
    "hasDiagram": false
  },
  {
    "id": 123,
    "code": "TRG-123",
    "level": "L1",
    "cognitiveTag": "C1 — Mengingat",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Periode Fungsi Kosinus",
    "grade": "Kelas 10",
    "indicator": "Menentukan periode fungsi kosinus dalam satuan derajat.",
    "question": "Periode dari fungsi trigonometri $g(x) = 5\\cos\\left(3x - 60^\\circ\\right) - 2$ adalah ...",
    "options": {
      "A": "$60^\\circ$",
      "B": "$90^\\circ$",
      "C": "$108^\\circ$",
      "D": "$120^\\circ$",
      "E": "$180^\\circ$"
    },
    "answer": "D",
    "explanation": "1. Untuk fungsi kosinus berbentuk $g(x) = a\\cos(bx + c) + d$, periodenya ditentukan oleh koefisien $b$ melalui rumus $T = \\frac{360^\\circ}{|b|}$.\n2. Pada fungsi $g(x) = 5\\cos(3x - 60^\\circ) - 2$, diperoleh $b = 3$.\n3. Maka periodenya adalah $T = \\frac{360^\\circ}{3} = 120^\\circ$.\nJawaban: D",
    "hasDiagram": false
  },
  {
    "id": 124,
    "code": "TRG-124",
    "level": "L1",
    "cognitiveTag": "C2 — Memahami",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Periode dari Grafik Fungsi Kosinus",
    "grade": "Kelas 10",
    "indicator": "Menentukan periode fungsi trigonometri secara langsung dari grafik gelombang kosinus.",
    "question": "Perhatikan grafik fungsi $y = a\\cos(bx)$ pada interval $0^\\circ \\le x \\le 360^\\circ$ berikut ini. Periode fungsi yang ditunjukkan oleh grafik tersebut adalah ...",
    "options": {
      "A": "$90^\\circ$",
      "B": "$180^\\circ$",
      "C": "$240^\\circ$",
      "D": "$270^\\circ$",
      "E": "$360^\\circ$"
    },
    "answer": "B",
    "explanation": "1. Periode adalah panjang interval mendatar yang dibutuhkan grafik untuk menyelesaikan tepat satu gelombang penuh (misalnya jarak antara dua puncak berurutan).\n2. Dari grafik terlihat puncak pertama berada di $x = 0^\\circ$ dan puncak berikutnya berada di $x = 180^\\circ$ (terdapat $2$ gelombang penuh pada interval $0^\\circ \\le x \\le 360^\\circ$).\n3. Jadi, periode fungsi tersebut adalah $T = 180^\\circ - 0^\\circ = 180^\\circ$.\nJawaban: B",
    "hasDiagram": true,
    "diagram": {
      "type": "trig-graph",
      "caption": "Grafik fungsi y = a cos(bx) pada 0° ≤ x ≤ 360°",
      "xMin": 0,
      "xMax": 360,
      "xStep": 90,
      "xUnit": "deg",
      "yMin": -3,
      "yMax": 3,
      "yStep": 1,
      "xAxisLabel": "x",
      "yAxisLabel": "y",
      "curves": [
        {
          "fn": "cos",
          "a": 2,
          "b": 2,
          "c": 0,
          "d": 0,
          "label": "y = a cos(bx)",
          "color": "teal"
        }
      ],
      "highlights": [
        { "xDeg": 0, "y": 2, "label": "(0°, 2)", "labelPos": "top-right" },
        { "xDeg": 90, "y": -2, "label": "(90°, −2)", "labelPos": "bottom" },
        { "xDeg": 180, "y": 2, "label": "(180°, 2)", "labelPos": "top" },
        { "xDeg": 360, "y": 2, "label": "(360°, 2)", "labelPos": "top-left" }
      ]
    }
  },
  {
    "id": 125,
    "code": "TRG-125",
    "level": "L1",
    "cognitiveTag": "C2 — Memahami",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Periode Fungsi Tangen",
    "grade": "Kelas 10",
    "indicator": "Menentukan periode fungsi tangen dalam satuan radian.",
    "question": "Periode dari fungsi $h(x) = 3\\tan(2x)$ dalam satuan radian adalah ...",
    "options": {
      "A": "$2\\pi$",
      "B": "$\\pi$",
      "C": "$\\frac{2\\pi}{3}$",
      "D": "$\\frac{\\pi}{3}$",
      "E": "$\\frac{\\pi}{2}$"
    },
    "answer": "E",
    "explanation": "1. Fungsi dasar $y = \\tan x$ memiliki periode dasar $\\pi$ radian (bukan $2\\pi$).\n2. Untuk fungsi $h(x) = a\\tan(bx)$, periodenya adalah $T = \\frac{\\pi}{|b|}$.\n3. Dengan $b = 2$, diperoleh $T = \\frac{\\pi}{2}$.\nJawaban: E",
    "hasDiagram": false
  },
  {
    "id": 126,
    "code": "TRG-126",
    "level": "L1",
    "cognitiveTag": "C2 — Memahami",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Daerah Hasil (Range) Fungsi Trigonometri",
    "grade": "Kelas 10",
    "indicator": "Menentukan daerah hasil (range) suatu fungsi kosinus dengan pergeseran vertikal.",
    "question": "Daerah hasil (range) dari fungsi $f(x) = 2\\cos\\left(x + \\frac{\\pi}{4}\\right) - 3$ untuk semua $x \\in \\mathbb{R}$ adalah ...",
    "options": {
      "A": "$\\{y \\mid -5 \\le y \\le -1,\\; y \\in \\mathbb{R}\\}$",
      "B": "$\\{y \\mid -3 \\le y \\le 2,\\; y \\in \\mathbb{R}\\}$",
      "C": "$\\{y \\mid -2 \\le y \\le 2,\\; y \\in \\mathbb{R}\\}$",
      "D": "$\\{y \\mid -5 \\le y \\le 1,\\; y \\in \\mathbb{R}\\}$",
      "E": "$\\{y \\mid -1 \\le y \\le 5,\\; y \\in \\mathbb{R}\\}$"
    },
    "answer": "A",
    "explanation": "1. Nilai kosinus selalu memenuhi $-1 \\le \\cos\\left(x + \\frac{\\pi}{4}\\right) \\le 1$.\n2. Kalikan semua ruas dengan $2$: $-2 \\le 2\\cos\\left(x + \\frac{\\pi}{4}\\right) \\le 2$.\n3. Kurangkan $3$ pada semua ruas: $-5 \\le 2\\cos\\left(x + \\frac{\\pi}{4}\\right) - 3 \\le -1$.\n4. Jadi, daerah hasilnya adalah $\\{y \\mid -5 \\le y \\le -1,\\; y \\in \\mathbb{R}\\}$.\nJawaban: A",
    "hasDiagram": false
  },
  {
    "id": 127,
    "code": "TRG-127",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Menentukan Persamaan Grafik Sinus dengan Pergeseran Fase",
    "grade": "Kelas 10",
    "indicator": "Menentukan rumus fungsi sinus yang mengalami pergeseran horizontal berdasarkan grafik.",
    "question": "Perhatikan grafik fungsi trigonometri pada interval $0^\\circ \\le x \\le 360^\\circ$ berikut ini. Persamaan fungsi yang sesuai dengan grafik tersebut adalah ...",
    "options": {
      "A": "$y = 2\\sin\\left(x + 30^\\circ\\right)$",
      "B": "$y = 2\\cos\\left(x - 30^\\circ\\right)$",
      "C": "$y = -2\\sin\\left(x - 30^\\circ\\right)$",
      "D": "$y = 2\\sin\\left(x - 30^\\circ\\right)$",
      "E": "$y = 2\\cos\\left(x + 30^\\circ\\right)$"
    },
    "answer": "D",
    "explanation": "1. Dari grafik terlihat nilai maksimum $y_{\\text{maks}} = 2$ dan minimum $y_{\\text{min}} = -2$, sehingga amplitudo $a = 2$ dan garis tengah $d = 0$.\n2. Jarak mendatar dari puncak $(120^\\circ, 2)$ ke lembah $(300^\\circ, -2)$ adalah setengah periode: $\\frac{T}{2} = 300^\\circ - 120^\\circ = 180^\\circ \\implies T = 360^\\circ$, sehingga $b = 1$.\n3. Kurva memotong sumbu-$X$ sambil bergerak naik di titik $(30^\\circ, 0)$, yang berarti grafik $y = 2\\sin x$ digeser $30^\\circ$ ke kanan.\n4. Persamaannya adalah $y = 2\\sin(x - 30^\\circ)$. Uji titik $(120^\\circ, 2)$: $2\\sin(120^\\circ - 30^\\circ) = 2\\sin 90^\\circ = 2$ (cocok).\nJawaban: D",
    "hasDiagram": true,
    "diagram": {
      "type": "trig-graph",
      "caption": "Grafik fungsi sinus dengan pergeseran fase pada 0° ≤ x ≤ 360°",
      "xMin": 0,
      "xMax": 360,
      "xStep": 60,
      "xUnit": "deg",
      "yMin": -3,
      "yMax": 3,
      "yStep": 1,
      "xAxisLabel": "x",
      "yAxisLabel": "y",
      "curves": [
        {
          "fn": "sin",
          "a": 2,
          "b": 1,
          "c": 30,
          "d": 0,
          "label": "y = f(x)",
          "color": "indigo"
        }
      ],
      "highlights": [
        { "xDeg": 30, "y": 0, "label": "(30°, 0)", "labelPos": "bottom-right" },
        { "xDeg": 120, "y": 2, "label": "(120°, 2)", "labelPos": "top" },
        { "xDeg": 300, "y": -2, "label": "(300°, −2)", "labelPos": "bottom" }
      ]
    }
  },
  {
    "id": 128,
    "code": "TRG-128",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Pergeseran Fase dan Translasi Vertikal",
    "grade": "Kelas 11",
    "indicator": "Menentukan besar dan arah pergeseran fase horizontal serta translasi vertikal suatu fungsi kosinus.",
    "question": "Grafik fungsi $f(x) = 3\\cos\\left(2x - \\frac{\\pi}{3}\\right) + 4$ diperoleh dari grafik $y = 3\\cos(2x)$ melalui transformasi ...",
    "options": {
      "A": "digeser $\\frac{\\pi}{3}$ satuan ke kanan dan $4$ satuan ke atas",
      "B": "digeser $\\frac{\\pi}{6}$ satuan ke kanan dan $4$ satuan ke atas",
      "C": "digeser $\\frac{\\pi}{6}$ satuan ke kiri dan $4$ satuan ke atas",
      "D": "digeser $\\frac{\\pi}{3}$ satuan ke kiri dan $4$ satuan ke atas",
      "E": "digeser $\\frac{\\pi}{6}$ satuan ke kanan dan $4$ satuan ke bawah"
    },
    "answer": "B",
    "explanation": "1. Faktorkan koefisien $x$ di dalam argumen kosinus agar berbentuk $y = a\\cos(b(x - c)) + d$:\n$$f(x) = 3\\cos\\left(2\\left(x - \\frac{\\pi}{6}\\right)\\right) + 4$$\n2. Bentuk $\\left(x - \\frac{\\pi}{6}\\right)$ menunjukkan pergeseran horizontal (fase) sebesar $\\frac{\\pi}{6}$ satuan ke kanan.\n3. Penambahan konstanta $+4$ menunjukkan pergeseran vertikal sebesar $4$ satuan ke atas.\nJawaban: B",
    "hasDiagram": false
  },
  {
    "id": 129,
    "code": "TRG-129",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Menentukan Persamaan Grafik Kosinus dalam Radian",
    "grade": "Kelas 11",
    "indicator": "Menentukan persamaan fungsi kosinus yang mengalami refleksi, perubahan periode, dan translasi vertikal dari grafik dalam radian.",
    "question": "Perhatikan grafik fungsi kosinus pada interval $0 \\le x \\le 2\\pi$ berikut ini. Persamaan fungsi yang merepresentasikan grafik tersebut adalah ...",
    "options": {
      "A": "$y = 2\\cos(2x) + 1$",
      "B": "$y = -2\\cos(x) + 1$",
      "C": "$y = -2\\sin(2x) + 1$",
      "D": "$y = 2\\cos(2x) - 1$",
      "E": "$y = -2\\cos(2x) + 1$"
    },
    "answer": "E",
    "explanation": "1. Dari grafik diperoleh $y_{\\text{maks}} = 3$ dan $y_{\\text{min}} = -1$, sehingga amplitudo $|a| = \\frac{3 - (-1)}{2} = 2$ dan garis tengah $d = \\frac{3 + (-1)}{2} = 1$.\n2. Jarak antara dua titik minimum berurutan $(0, -1)$ dan $(\\pi, -1)$ adalah periode $T = \\pi$, sehingga $b = \\frac{2\\pi}{T} = \\frac{2\\pi}{\\pi} = 2$.\n3. Pada $x = 0$, grafik mulai dari titik minimum $(-1)$, bukan maksimum, sehingga tanda koefisien kosinus adalah negatif ($a = -2$).\n4. Jadi, persamaannya adalah $y = -2\\cos(2x) + 1$. Uji di $x = \\frac{\\pi}{2}$: $-2\\cos(\\pi) + 1 = 2 + 1 = 3$ (sesuai).\nJawaban: E",
    "hasDiagram": true,
    "diagram": {
      "type": "trig-graph",
      "caption": "Grafik fungsi kosinus pada interval 0 ≤ x ≤ 2π",
      "xMin": 0,
      "xMax": 360,
      "xStep": 90,
      "xUnit": "rad",
      "yMin": -2,
      "yMax": 4,
      "yStep": 1,
      "xAxisLabel": "x",
      "yAxisLabel": "y",
      "curves": [
        {
          "fn": "cos",
          "a": -2,
          "b": 2,
          "c": 0,
          "d": 1,
          "label": "y = f(x)",
          "color": "rose"
        }
      ],
      "highlights": [
        { "xDeg": 0, "y": -1, "label": "(0, −1)", "labelPos": "bottom-right" },
        { "xDeg": 90, "y": 3, "label": "(π/2, 3)", "labelPos": "top" },
        { "xDeg": 180, "y": -1, "label": "(π, −1)", "labelPos": "bottom" },
        { "xDeg": 270, "y": 3, "label": "(3π/2, 3)", "labelPos": "top" }
      ],
      "midline": 1
    }
  },
  {
    "id": 130,
    "code": "TRG-130",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Asimtot Vertikal Fungsi Tangen",
    "grade": "Kelas 11",
    "indicator": "Menentukan persamaan asimtot vertikal fungsi tangen pada interval tertentu.",
    "question": "Persamaan asimtot vertikal dari fungsi $f(x) = 4\\tan\\left(2x - 30^\\circ\\right)$ yang terletak pada interval $0^\\circ < x < 180^\\circ$ adalah ...",
    "options": {
      "A": "$x = 30^\\circ$ dan $x = 120^\\circ$",
      "B": "$x = 45^\\circ$ dan $x = 135^\\circ$",
      "C": "$x = 60^\\circ$ dan $x = 150^\\circ$",
      "D": "$x = 60^\\circ$ dan $x = 120^\\circ$",
      "E": "$x = 75^\\circ$ dan $x = 165^\\circ$"
    },
    "answer": "C",
    "explanation": "1. Fungsi $\\tan(\\theta)$ memiliki asimtot vertikal ketika $\\theta = 90^\\circ + k \\cdot 180^\\circ$ untuk $k \\in \\mathbb{Z}$.\n2. Substitusikan $\\theta = 2x - 30^\\circ$: $2x - 30^\\circ = 90^\\circ + k \\cdot 180^\\circ \\implies 2x = 120^\\circ + k \\cdot 180^\\circ \\implies x = 60^\\circ + k \\cdot 90^\\circ$.\n3. Untuk $k = 0$ diperoleh $x = 60^\\circ$, dan untuk $k = 1$ diperoleh $x = 150^\\circ$.\n4. Nilai $k$ lainnya menghasilkan $x$ di luar interval $0^\\circ < x < 180^\\circ$. Jadi, asimtot vertikalnya adalah $x = 60^\\circ$ dan $x = 150^\\circ$.\nJawaban: C",
    "hasDiagram": false
  },
  {
    "id": 131,
    "code": "TRG-131",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Titik Balik Maksimum Pertama",
    "grade": "Kelas 11",
    "indicator": "Menentukan koordinat titik balik maksimum pertama suatu fungsi sinus pada x ≥ 0.",
    "question": "Koordinat titik balik maksimum pertama untuk $x \\ge 0^\\circ$ dari grafik fungsi $y = 5\\sin\\left(3x + 45^\\circ\\right) - 2$ adalah ...",
    "options": {
      "A": "$(15^\\circ, 5)$",
      "B": "$(15^\\circ, 3)$",
      "C": "$(45^\\circ, 3)$",
      "D": "$(30^\\circ, 3)$",
      "E": "$(75^\\circ, -7)$"
    },
    "answer": "B",
    "explanation": "1. Nilai maksimum fungsi tercapai saat $\\sin(3x + 45^\\circ) = 1$, yaitu $y_{\\text{maks}} = 5(1) - 2 = 3$.\n2. Syarat sudut untuk sinus bernilai $1$: $3x + 45^\\circ = 90^\\circ + k \\cdot 360^\\circ \\implies 3x = 45^\\circ + k \\cdot 360^\\circ \\implies x = 15^\\circ + k \\cdot 120^\\circ$.\n3. Nilai $x \\ge 0^\\circ$ yang paling kecil diperoleh saat $k = 0$, yaitu $x = 15^\\circ$.\n4. Jadi, koordinat titik balik maksimum pertamanya adalah $(15^\\circ, 3)$.\nJawaban: B",
    "hasDiagram": false
  },
  {
    "id": 132,
    "code": "TRG-132",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Menentukan Nilai Fungsi dari Grafik",
    "grade": "Kelas 11",
    "indicator": "Menentukan persamaan fungsi dari grafik lalu menghitung nilai fungsi pada sudut tertentu.",
    "question": "Perhatikan grafik fungsi $f(x) = a\\sin(bx) + d$ pada interval $0^\\circ \\le x \\le 240^\\circ$ berikut ini. Nilai dari $f(80^\\circ)$ adalah ...",
    "options": {
      "A": "$-2\\sqrt{3} - 1$",
      "B": "$2\\sqrt{3} - 1$",
      "C": "$-2\\sqrt{3} + 1$",
      "D": "$-3$",
      "E": "$1$"
    },
    "answer": "A",
    "explanation": "1. Dari grafik diketahui $y_{\\text{maks}} = 3$ dan $y_{\\text{min}} = -5$, sehingga amplitudo $a = \\frac{3 - (-5)}{2} = 4$ (positif karena grafik naik dari $(0^\\circ, -1)$) dan garis tengah $d = \\frac{3 + (-5)}{2} = -1$.\n2. Satu gelombang penuh diselesaikan dari $x = 0^\\circ$ hingga $x = 120^\\circ$, sehingga periode $T = 120^\\circ$ dan $b = \\frac{360^\\circ}{120^\\circ} = 3$.\n3. Persamaan fungsinya adalah $f(x) = 4\\sin(3x) - 1$.\n4. Untuk $x = 80^\\circ$: $f(80^\\circ) = 4\\sin(240^\\circ) - 1 = 4\\left(-\\frac{1}{2}\\sqrt{3}\\right) - 1 = -2\\sqrt{3} - 1$.\nJawaban: A",
    "hasDiagram": true,
    "diagram": {
      "type": "trig-graph",
      "caption": "Grafik fungsi f(x) = a sin(bx) + d pada 0° ≤ x ≤ 240°",
      "xMin": 0,
      "xMax": 240,
      "xStep": 30,
      "xUnit": "deg",
      "yMin": -6,
      "yMax": 4,
      "yStep": 1,
      "xAxisLabel": "x",
      "yAxisLabel": "y",
      "curves": [
        {
          "fn": "sin",
          "a": 4,
          "b": 3,
          "c": 0,
          "d": -1,
          "label": "y = f(x)",
          "color": "indigo"
        }
      ],
      "highlights": [
        { "xDeg": 0, "y": -1, "label": "(0°, −1)", "labelPos": "right" },
        { "xDeg": 30, "y": 3, "label": "(30°, 3)", "labelPos": "top" },
        { "xDeg": 90, "y": -5, "label": "(90°, −5)", "labelPos": "bottom" },
        { "xDeg": 120, "y": -1, "label": "(120°, −1)", "labelPos": "bottom-right" }
      ],
      "midline": -1
    }
  },
  {
    "id": 133,
    "code": "TRG-133",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Pemodelan Pasang Surut Air Laut",
    "grade": "Kelas 11",
    "indicator": "Menentukan selisih pasang-surut dan waktu surut terendah pertama dari model fungsi kosinus.",
    "question": "Ketinggian permukaan air laut (dalam meter) di sebuah pelabuhan pada waktu $t$ jam setelah tengah malam dimodelkan oleh fungsi $h(t) = 1{,}8\\cos\\left(\\frac{\\pi}{6}t\\right) + 3{,}2$. Selisih ketinggian antara air pasang tertinggi dan air surut terendah serta waktu pertama kali air mencapai surut terendah berturut-turut adalah ...",
    "options": {
      "A": "$1{,}8\\text{ m}$ dan pukul $06.00$",
      "B": "$3{,}6\\text{ m}$ dan pukul $12.00$",
      "C": "$5{,}0\\text{ m}$ dan pukul $06.00$",
      "D": "$1{,}8\\text{ m}$ dan pukul $03.00$",
      "E": "$3{,}6\\text{ m}$ dan pukul $06.00$"
    },
    "answer": "E",
    "explanation": "1. Pasang tertinggi terjadi saat $\\cos\\left(\\frac{\\pi}{6}t\\right) = 1$: $h_{\\text{maks}} = 3{,}2 + 1{,}8 = 5{,}0\\text{ m}$.\n2. Surut terendah terjadi saat $\\cos\\left(\\frac{\\pi}{6}t\\right) = -1$: $h_{\\text{min}} = 3{,}2 - 1{,}8 = 1{,}4\\text{ m}$.\n3. Selisih pasang tertinggi dan surut terendah adalah $5{,}0 - 1{,}4 = 3{,}6\\text{ m}$ (atau $2A = 2 \\times 1{,}8 = 3{,}6\\text{ m}$).\n4. Waktu pertama kali surut terendah ($t \\ge 0$): $\\frac{\\pi}{6}t = \\pi \\implies t = 6\\text{ jam}$, yaitu pukul $06.00$.\nJawaban: E",
    "hasDiagram": false
  },
  {
    "id": 134,
    "code": "TRG-134",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Titik Potong Grafik dengan Sumbu X",
    "grade": "Kelas 11",
    "indicator": "Menentukan banyaknya titik potong grafik fungsi sinus dengan sumbu X pada interval [0°, 360°].",
    "question": "Banyaknya titik potong grafik fungsi $y = 2\\sin(3x) - \\sqrt{3}$ dengan sumbu-$X$ pada interval $0^\\circ \\le x \\le 360^\\circ$ adalah ...",
    "options": {
      "A": "$3$",
      "B": "$4$",
      "C": "$6$",
      "D": "$8$",
      "E": "$9$"
    },
    "answer": "C",
    "explanation": "1. Titik potong dengan sumbu-$X$ terjadi ketika $y = 0 \\implies 2\\sin(3x) - \\sqrt{3} = 0 \\implies \\sin(3x) = \\frac{\\sqrt{3}}{2}$.\n2. Misalkan $u = 3x$. Karena $0^\\circ \\le x \\le 360^\\circ$, maka $0^\\circ \\le u \\le 1080^\\circ$ (mencakup tepat $3$ periode penuh sebesar $360^\\circ$).\n3. Dalam setiap satu periode $[0^\\circ, 360^\\circ)$, persamaan $\\sin u = \\frac{\\sqrt{3}}{2}$ memiliki tepat $2$ penyelesaian (yaitu di kuadran I dan II).\n4. Secara eksplisit, $u \\in \\{60^\\circ, 120^\\circ, 420^\\circ, 480^\\circ, 780^\\circ, 840^\\circ\\}$ sehingga $x \\in \\{20^\\circ, 40^\\circ, 140^\\circ, 160^\\circ, 260^\\circ, 280^\\circ\\}$. Jadi terdapat $6$ titik potong.\nJawaban: C",
    "hasDiagram": false
  },
  {
    "id": 135,
    "code": "TRG-135",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Titik Potong Grafik Sinus dan Garis Horizontal",
    "grade": "Kelas 11",
    "indicator": "Menentukan jumlah absis semua titik potong antara grafik fungsi sinus dan garis mendatar pada interval tertentu.",
    "question": "Perhatikan grafik fungsi $f(x) = 2\\sin(2x)$ dan garis $y = 1$ pada interval $0^\\circ \\le x \\le 360^\\circ$ berikut ini. Jumlah semua nilai $x$ yang merupakan absis titik potong $P_1, P_2, P_3,$ dan $P_4$ adalah ...",
    "options": {
      "A": "$270^\\circ$",
      "B": "$360^\\circ$",
      "C": "$450^\\circ$",
      "D": "$540^\\circ$",
      "E": "$630^\\circ$"
    },
    "answer": "D",
    "explanation": "1. Titik potong kedua grafik memenuhi $2\\sin(2x) = 1 \\implies \\sin(2x) = \\frac{1}{2}$ untuk $0^\\circ \\le 2x \\le 720^\\circ$.\n2. Nilai $2x$ yang memenuhi adalah $30^\\circ, 150^\\circ, 390^\\circ,$ dan $510^\\circ$.\n3. Dengan membagi dua, diperoleh absis keempat titik potong: $x_1 = 15^\\circ$, $x_2 = 75^\\circ$, $x_3 = 195^\\circ$, dan $x_4 = 255^\\circ$.\n4. Jumlah seluruh absis tersebut adalah $15^\\circ + 75^\\circ + 195^\\circ + 255^\\circ = 90^\\circ + 450^\\circ = 540^\\circ$.\nJawaban: D",
    "hasDiagram": true,
    "diagram": {
      "type": "trig-graph",
      "caption": "Perpotongan grafik y = 2 sin(2x) dan garis y = 1 pada 0° ≤ x ≤ 360°",
      "xMin": 0,
      "xMax": 360,
      "xStep": 90,
      "xUnit": "deg",
      "yMin": -3,
      "yMax": 3,
      "yStep": 1,
      "xAxisLabel": "x",
      "yAxisLabel": "y",
      "curves": [
        {
          "fn": "sin",
          "a": 2,
          "b": 2,
          "c": 0,
          "d": 0,
          "label": "y = 2 sin(2x)",
          "color": "indigo"
        },
        {
          "fn": "line",
          "a": 0,
          "b": 1,
          "c": 0,
          "d": 1,
          "label": "y = 1",
          "color": "rose",
          "dashed": true
        }
      ],
      "highlights": [
        { "xDeg": 15, "y": 1, "label": "P₁", "labelPos": "top-left" },
        { "xDeg": 75, "y": 1, "label": "P₂", "labelPos": "top-right" },
        { "xDeg": 195, "y": 1, "label": "P₃", "labelPos": "top-left" },
        { "xDeg": 255, "y": 1, "label": "P₄", "labelPos": "top-right" }
      ]
    }
  },
  {
    "id": 136,
    "code": "TRG-136",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Pemodelan Tegangan Listrik AC",
    "grade": "Kelas 11",
    "indicator": "Menentukan frekuensi dan tegangan puncak-ke-puncak dari model gelombang tegangan listrik bolak-balik.",
    "question": "Tegangan listrik bolak-balik (AC) pada suatu rangkaian dinyatakan oleh $V(t) = 220\\sqrt{2}\\sin(100\\pi t)$ volt, dengan $t$ dalam detik. Frekuensi (banyaknya gelombang per detik) dan tegangan puncak-ke-puncak ($V_{\\text{maks}} - V_{\\text{min}}$) dari arus tersebut berturut-turut adalah ...",
    "options": {
      "A": "$50\\text{ Hz}$ dan $440\\sqrt{2}\\text{ volt}$",
      "B": "$100\\text{ Hz}$ dan $440\\sqrt{2}\\text{ volt}$",
      "C": "$50\\text{ Hz}$ dan $220\\sqrt{2}\\text{ volt}$",
      "D": "$100\\text{ Hz}$ dan $220\\sqrt{2}\\text{ volt}$",
      "E": "$25\\text{ Hz}$ dan $440\\sqrt{2}\\text{ volt}$"
    },
    "answer": "A",
    "explanation": "1. Dari persamaan $V(t) = 220\\sqrt{2}\\sin(100\\pi t)$ diperoleh koefisien $b = 100\\pi$ dan amplitudo $A = 220\\sqrt{2}\\text{ volt}$.\n2. Periode gelombang adalah $T = \\frac{2\\pi}{b} = \\frac{2\\pi}{100\\pi} = \\frac{1}{50}\\text{ detik}$, sehingga frekuensinya adalah $f = \\frac{1}{T} = 50\\text{ Hz}$.\n3. Nilai maksimum $V_{\\text{maks}} = 220\\sqrt{2}\\text{ volt}$ dan nilai minimum $V_{\\text{min}} = -220\\sqrt{2}\\text{ volt}$.\n4. Tegangan puncak-ke-puncak adalah $V_{\\text{maks}} - V_{\\text{min}} = 220\\sqrt{2} - (-220\\sqrt{2}) = 440\\sqrt{2}\\text{ volt}$.\nJawaban: A",
    "hasDiagram": false
  },
  {
    "id": 137,
    "code": "TRG-137",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Menentukan Parameter Fungsi Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Menentukan parameter a, b, dan c dari fungsi kosinus berdasarkan nilai maksimum, minimum, dan periodenya.",
    "question": "Suatu fungsi trigonometri berbentuk $f(x) = a\\cos(bx) + c$ dengan $a > 0$ dan $b > 0$ memiliki nilai maksimum $7$, nilai minimum $-3$, dan periode $\\frac{2\\pi}{3}$. Nilai dari $a + b + c$ adalah ...",
    "options": {
      "A": "$8$",
      "B": "$9$",
      "C": "$10$",
      "D": "$11$",
      "E": "$12$"
    },
    "answer": "C",
    "explanation": "1. Karena $a > 0$, nilai maksimum adalah $a + c = 7$ dan nilai minimum adalah $-a + c = -3$.\n2. Jumlahkan kedua persamaan: $2c = 4 \\implies c = 2$, lalu substitusikan sehingga $a = 7 - 2 = 5$.\n3. Periode fungsi kosinus adalah $T = \\frac{2\\pi}{b} = \\frac{2\\pi}{3} \\implies b = 3$.\n4. Jadi, nilai $a + b + c = 5 + 3 + 2 = 10$.\nJawaban: C",
    "hasDiagram": false
  },
  {
    "id": 138,
    "code": "TRG-138",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Menentukan Persamaan Grafik dengan Pergeseran Horizontal dan Vertikal",
    "grade": "Kelas 11",
    "indicator": "Menentukan persamaan fungsi sinus yang memiliki perubahan periode, pergeseran fase, dan translasi vertikal dari grafik.",
    "question": "Grafik fungsi trigonometri $y = f(x)$ pada interval $0^\\circ \\le x \\le 360^\\circ$ berikut melalui titik $(0^\\circ, 0)$, memiliki puncak di $(60^\\circ, 3)$ dan $(240^\\circ, 3)$, serta lembah di $(150^\\circ, -1)$. Persamaan fungsi yang sesuai dengan grafik tersebut adalah ...",
    "options": {
      "A": "$y = 2\\sin\\left(2x + 30^\\circ\\right) + 1$",
      "B": "$y = 2\\sin\\left(2x - 15^\\circ\\right) + 1$",
      "C": "$y = 2\\cos\\left(2x - 60^\\circ\\right) + 1$",
      "D": "$y = 2\\sin\\left(x - 30^\\circ\\right) + 1$",
      "E": "$y = 2\\sin\\left(2x - 30^\\circ\\right) + 1$"
    },
    "answer": "E",
    "explanation": "1. Dari grafik diperoleh $y_{\\text{maks}} = 3$ dan $y_{\\text{min}} = -1$, sehingga amplitudo $a = \\frac{3 - (-1)}{2} = 2$ dan garis tengah $d = \\frac{3 + (-1)}{2} = 1$.\n2. Jarak antara dua puncak berurutan $(60^\\circ, 3)$ dan $(240^\\circ, 3)$ adalah periode $T = 240^\\circ - 60^\\circ = 180^\\circ$, sehingga $b = \\frac{360^\\circ}{180^\\circ} = 2$.\n3. Puncak pertama pada $y = 2\\sin(2(x - c)) + 1$ terjadi saat $2(x - c) = 90^\\circ$. Untuk $x = 60^\\circ$: $2(60^\\circ - c) = 90^\\circ \\implies 60^\\circ - c = 45^\\circ \\implies c = 15^\\circ$.\n4. Maka $y = 2\\sin(2(x - 15^\\circ)) + 1 = 2\\sin(2x - 30^\\circ) + 1$. Uji di $(0^\\circ, 0)$: $2\\sin(-30^\\circ) + 1 = -1 + 1 = 0$ (cocok).\nJawaban: E",
    "hasDiagram": true,
    "diagram": {
      "type": "trig-graph",
      "caption": "Grafik fungsi trigonometri y = f(x) pada 0° ≤ x ≤ 360°",
      "xMin": 0,
      "xMax": 360,
      "xStep": 60,
      "xUnit": "deg",
      "yMin": -2,
      "yMax": 4,
      "yStep": 1,
      "xAxisLabel": "x",
      "yAxisLabel": "y",
      "curves": [
        {
          "fn": "sin",
          "a": 2,
          "b": 2,
          "c": 15,
          "d": 1,
          "label": "y = f(x)",
          "color": "teal"
        }
      ],
      "highlights": [
        { "xDeg": 0, "y": 0, "label": "(0°, 0)", "labelPos": "bottom-right" },
        { "xDeg": 60, "y": 3, "label": "(60°, 3)", "labelPos": "top" },
        { "xDeg": 150, "y": -1, "label": "(150°, −1)", "labelPos": "bottom" },
        { "xDeg": 240, "y": 3, "label": "(240°, 3)", "labelPos": "top" }
      ],
      "midline": 1
    }
  },
  {
    "id": 139,
    "code": "TRG-139",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Pemodelan Suhu Harian Sinusoidal",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai suhu udara pada waktu tertentu menggunakan model fungsi kosinus periodik.",
    "question": "Suhu udara di suatu kota pegunungan dalam satu hari ($24$ jam) dimodelkan oleh fungsi $S(t) = 20 - 6\\cos\\left(\\frac{\\pi}{12}t\\right)$ dalam derajat Celsius, dengan $t = 0$ menyatakan pukul $00.00$. Suhu udara tepat pada pukul $08.00$ adalah ...",
    "options": {
      "A": "$17^\\circ\\text{C}$",
      "B": "$23^\\circ\\text{C}$",
      "C": "$20^\\circ\\text{C}$",
      "D": "$26^\\circ\\text{C}$",
      "E": "$(20 + 3\\sqrt{3})^\\circ\\text{C}$"
    },
    "answer": "B",
    "explanation": "1. Pukul $08.00$ bersesuaian dengan nilai $t = 8$.\n2. Substitusikan $t = 8$ ke dalam rumus fungsi:\n$$S(8) = 20 - 6\\cos\\left(\\frac{8\\pi}{12}\\right) = 20 - 6\\cos\\left(\\frac{2\\pi}{3}\\right)$$\n3. Karena $\\frac{2\\pi}{3} = 120^\\circ$ berada di kuadran II, maka $\\cos\\left(\\frac{2\\pi}{3}\\right) = -\\frac{1}{2}$.\n4. Diperoleh $S(8) = 20 - 6\\left(-\\frac{1}{2}\\right) = 20 + 3 = 23^\\circ\\text{C}$.\nJawaban: B",
    "hasDiagram": false
  },
  {
    "id": 140,
    "code": "TRG-140",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Daerah Asal (Domain) Fungsi Rasional Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Menentukan pembuat nol penyebut yang bukan merupakan daerah asal fungsi pecahan trigonometri pada interval tertentu.",
    "question": "Jika fungsi $f(x) = \\frac{1}{2\\cos(3x) - 1}$ didefinisikan pada interval $0^\\circ \\le x \\le 120^\\circ$, maka nilai $x$ yang tidak termasuk dalam daerah asal (domain) fungsi $f$ adalah ...",
    "options": {
      "A": "$x = 10^\\circ$ dan $x = 110^\\circ$",
      "B": "$x = 20^\\circ$ dan $x = 60^\\circ$",
      "C": "$x = 30^\\circ$ dan $x = 90^\\circ$",
      "D": "$x = 20^\\circ$ dan $x = 100^\\circ$",
      "E": "$x = 40^\\circ$ dan $x = 80^\\circ$"
    },
    "answer": "D",
    "explanation": "1. Fungsi $f(x)$ tidak terdefinisi ketika penyebut bernilai nol: $2\\cos(3x) - 1 = 0 \\implies \\cos(3x) = \\frac{1}{2}$.\n2. Untuk $0^\\circ \\le x \\le 120^\\circ$, berlaku $0^\\circ \\le 3x \\le 360^\\circ$.\n3. Nilai $3x$ pada $[0^\\circ, 360^\\circ]$ yang memenuhi $\\cos(3x) = \\frac{1}{2}$ adalah $3x = 60^\\circ$ dan $3x = 300^\\circ$.\n4. Diperoleh $x = 20^\\circ$ dan $x = 100^\\circ$ sebagai nilai yang tidak termasuk domain fungsi $f$.\nJawaban: D",
    "hasDiagram": false
  },
  {
    "id": 141,
    "code": "TRG-141",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Pemodelan Bianglala (Ferris Wheel)",
    "grade": "Kelas 11",
    "indicator": "Menyusun fungsi trigonometri yang memodelkan ketinggian penumpang bianglala terhadap waktu.",
    "question": "Perhatikan ilustrasi wahana bianglala berikut ini. Bianglala berjari-jari $15\\text{ m}$ dengan pusat poros $O$ berada pada ketinggian $17\\text{ m}$ di atas permukaan tanah. Bianglala berputar berlawanan arah jarum jam dengan kecepatan konstan dan menyelesaikan $1$ putaran penuh setiap $12\\text{ menit}$. Jika seorang penumpang mulai naik dari titik terendah $A$ pada saat $t = 0$, maka ketinggian penumpang $h(t)$ (dalam meter) di atas tanah setelah $t$ menit adalah ...",
    "options": {
      "A": "$h(t) = 15 - 17\\cos\\left(\\frac{\\pi}{6}t\\right)$",
      "B": "$h(t) = 17 + 15\\cos\\left(\\frac{\\pi}{6}t\\right)$",
      "C": "$h(t) = 17 - 15\\cos\\left(\\frac{\\pi}{6}t\\right)$",
      "D": "$h(t) = 17 - 15\\sin\\left(\\frac{\\pi}{6}t\\right)$",
      "E": "$h(t) = 17 - 15\\cos\\left(\\frac{\\pi}{12}t\\right)$"
    },
    "answer": "C",
    "explanation": "1. Jari-jari bianglala merupakan amplitudo gerakan vertikal, yaitu $A = 15\\text{ m}$, sedangkan tinggi poros $O$ merupakan garis tengah (midline), yaitu $d = 17\\text{ m}$.\n2. Periode putaran $T = 12\\text{ menit}$, sehingga frekuensi sudut $b = \\frac{2\\pi}{T} = \\frac{2\\pi}{12} = \\frac{\\pi}{6}\\text{ rad/menit}$.\n3. Pada saat $t = 0$, penumpang berada di titik terendah $A$ dengan ketinggian $17 - 15 = 2\\text{ m}$ (nilai minimum), sehingga fungsi kosinus bertanda negatif: $h(t) = 17 - 15\\cos\\left(\\frac{\\pi}{6}t\\right)$.\n4. Uji saat $t = 0$: $h(0) = 17 - 15(1) = 2\\text{ m}$; dan saat $t = 6$ (setengah putaran): $h(6) = 17 - 15(-1) = 32\\text{ m}$ (titik tertinggi $C$).\nJawaban: C",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Sketsa bianglala berjari-jari 15 m dengan pusat O setinggi 17 m di atas tanah",
      "points": [
        { "id": "O", "x": 0, "y": 3.4, "label": "O", "labelOffset": [-0.4, 0.25], "dot": true },
        { "id": "A", "x": 0, "y": 0.4, "label": "A (t = 0)", "labelOffset": [0.95, -0.1], "dot": true },
        { "id": "C", "x": 0, "y": 6.4, "label": "C (Puncak)", "labelOffset": [0, 0.45], "dot": true },
        { "id": "B", "x": 3.0, "y": 3.4, "label": "B", "labelOffset": [0.35, 0], "dot": true },
        { "id": "G1", "x": -2.1, "y": 0, "dot": false },
        { "id": "G2", "x": 2.1, "y": 0, "dot": false },
        { "id": "L", "x": -4.4, "y": 0, "dot": false },
        { "id": "R", "x": 4.8, "y": 0, "dot": false },
        { "id": "H0", "x": 4.2, "y": 0, "dot": false },
        { "id": "H1", "x": 4.2, "y": 3.4, "dot": false }
      ],
      "circles": [
        { "center": "O", "radius": 3.0, "stroke": "#4f46e5" }
      ],
      "segments": [
        { "from": "L", "to": "R", "color": "slate" },
        { "from": "O", "to": "G1", "color": "slate" },
        { "from": "O", "to": "G2", "color": "slate" },
        { "from": "O", "to": "B", "label": "r = 15 m", "labelOffset": [0, 0.35], "color": "indigo" },
        { "from": "B", "to": "H1", "dashed": true, "color": "slate" },
        { "from": "H0", "to": "H1", "label": "17 m", "labelOffset": [0.65, 0], "dashed": true, "color": "teal" }
      ],
      "texts": [
        { "x": -3.2, "y": -0.45, "text": "Permukaan Tanah", "color": "slate", "size": 11 }
      ]
    }
  },
  {
    "id": 142,
    "code": "TRG-142",
    "level": "L3",
    "cognitiveTag": "C4 — Menganalisis",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Analisis Grafik dan Interval di Atas Ambang Batas",
    "grade": "Kelas 11",
    "indicator": "Menurunkan persamaan fungsi kosinus dari grafik lalu menentukan panjang interval x saat f(x) ≥ k.",
    "question": "Perhatikan grafik fungsi $f(x) = a\\cos(b(x - c)) + d$ dan garis mendatar $y = 3$ pada interval $0^\\circ \\le x \\le 180^\\circ$ berikut ini. Diketahui $(60^\\circ, 5)$ adalah titik puncak dan $(150^\\circ, -3)$ adalah titik lembah yang berdekatan. Panjang interval nilai $x$ pada $[0^\\circ, 180^\\circ]$ yang memenuhi $f(x) \\ge 3$ adalah ...",
    "options": {
      "A": "$30^\\circ$",
      "B": "$40^\\circ$",
      "C": "$45^\\circ$",
      "D": "$50^\\circ$",
      "E": "$60^\\circ$"
    },
    "answer": "E",
    "explanation": "1. Dari puncak $(60^\\circ, 5)$ dan lembah berdekatan $(150^\\circ, -3)$ diperoleh:\n   - Amplitudo $a = \\frac{5 - (-3)}{2} = 4$ dan garis tengah $d = \\frac{5 + (-3)}{2} = 1$.\n   - Setengah periode $\\frac{T}{2} = 150^\\circ - 60^\\circ = 90^\\circ \\implies T = 180^\\circ$, sehingga $b = \\frac{360^\\circ}{180^\\circ} = 2$.\n   - Puncak terjadi di $x = 60^\\circ$, sehingga $c = 60^\\circ$ dan $f(x) = 4\\cos(2(x - 60^\\circ)) + 1$.\n2. Syarat $f(x) \\ge 3$: $4\\cos(2(x - 60^\\circ)) + 1 \\ge 3 \\iff \\cos(2(x - 60^\\circ)) \\ge \\frac{1}{2}$.\n3. Pada $0^\\circ \\le x \\le 180^\\circ$, sudut $u = 2(x - 60^\\circ)$ berada pada $[-120^\\circ, 240^\\circ]$. Nilai $u$ yang memenuhi $\\cos u \\ge \\frac{1}{2}$ hanyalah $-60^\\circ \\le u \\le 60^\\circ$.\n4. Maka $-60^\\circ \\le 2(x - 60^\\circ) \\le 60^\\circ \\iff -30^\\circ \\le x - 60^\\circ \\le 30^\\circ \\iff 30^\\circ \\le x \\le 90^\\circ$.\n5. Panjang intervalnya adalah $90^\\circ - 30^\\circ = 60^\\circ$.\nJawaban: E",
    "hasDiagram": true,
    "diagram": {
      "type": "trig-graph",
      "caption": "Grafik f(x) = a cos(b(x − c)) + d dan garis batas y = 3 pada 0° ≤ x ≤ 180°",
      "xMin": 0,
      "xMax": 180,
      "xStep": 30,
      "xUnit": "deg",
      "yMin": -4,
      "yMax": 6,
      "yStep": 1,
      "xAxisLabel": "x",
      "yAxisLabel": "y",
      "curves": [
        {
          "fn": "cos",
          "a": 4,
          "b": 2,
          "c": 60,
          "d": 1,
          "label": "y = f(x)",
          "color": "indigo"
        },
        {
          "fn": "line",
          "a": 0,
          "b": 1,
          "c": 0,
          "d": 3,
          "label": "y = 3",
          "color": "rose",
          "dashed": true
        }
      ],
      "highlights": [
        { "xDeg": 60, "y": 5, "label": "(60°, 5)", "labelPos": "top" },
        { "xDeg": 150, "y": -3, "label": "(150°, −3)", "labelPos": "bottom" }
      ],
      "midline": 1
    }
  },
  {
    "id": 143,
    "code": "TRG-143",
    "level": "L3",
    "cognitiveTag": "C4 — Menganalisis",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Pemodelan Bianglala — Durasi Ketinggian di Atas Ambang Batas",
    "grade": "Kelas 11",
    "indicator": "Menganalisis model periodik bianglala untuk menghitung durasi kabin berada di atas ketinggian tertentu dalam satu putaran.",
    "question": "Sebuah bianglala berdiameter $24\\text{ m}$ berputar secara konstan dengan periode $16\\text{ menit}$. Titik terendah kabin berada $2\\text{ m}$ di atas permukaan tanah. Dalam satu kali putaran penuh, lama waktu sebuah kabin berada pada ketinggian minimal $20\\text{ m}$ di atas tanah adalah ...",
    "options": {
      "A": "$5\\text{ menit } 20\\text{ detik}$",
      "B": "$4\\text{ menit } 00\\text{ detik}$",
      "C": "$5\\text{ menit } 40\\text{ detik}$",
      "D": "$6\\text{ menit } 00\\text{ detik}$",
      "E": "$8\\text{ menit } 00\\text{ detik}$"
    },
    "answer": "A",
    "explanation": "1. Jari-jari bianglala $R = \\frac{24}{2} = 12\\text{ m}$, sehingga pusat bianglala berada pada ketinggian $d = 2 + 12 = 14\\text{ m}$.\n2. Dengan $t = 0$ saat kabin di titik terendah, model ketinggiannya adalah $h(t) = 14 - 12\\cos\\left(\\frac{2\\pi}{16}t\\right) = 14 - 12\\cos\\left(\\frac{\\pi}{8}t\\right)$.\n3. Syarat ketinggian minimal $20\\text{ m}$: $14 - 12\\cos\\left(\\frac{\\pi}{8}t\\right) \\ge 20 \\iff -12\\cos\\left(\\frac{\\pi}{8}t\\right) \\ge 6 \\iff \\cos\\left(\\frac{\\pi}{8}t\\right) \\le -\\frac{1}{2}$.\n4. Dalam satu putaran ($0 \\le \\frac{\\pi}{8}t \\le 2\\pi$), berlaku $\\frac{2\\pi}{3} \\le \\frac{\\pi}{8}t \\le \\frac{4\\pi}{3} \\iff \\frac{16}{3} \\le t \\le \\frac{32}{3}$.\n5. Lama waktunya adalah $\\Delta t = \\frac{32}{3} - \\frac{16}{3} = \\frac{16}{3}\\text{ menit} = 5\\frac{1}{3}\\text{ menit} = 5\\text{ menit } 20\\text{ detik}$.\nJawaban: A",
    "hasDiagram": false
  },
  {
    "id": 144,
    "code": "TRG-144",
    "level": "L3",
    "cognitiveTag": "C4 — Menganalisis",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Optimasi Fungsi Rasional Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Menentukan selisih nilai maksimum dan minimum dari fungsi pecahan yang memuat sinus pada penyebutnya.",
    "question": "Diketahui fungsi $f(x) = \\frac{12}{5 - 3\\sin\\left(2x + \\frac{\\pi}{6}\\right)}$ untuk semua $x \\in \\mathbb{R}$. Selisih antara nilai maksimum dan nilai minimum fungsi $f(x)$ adalah ...",
    "options": {
      "A": "$2{,}5$",
      "B": "$3{,}0$",
      "C": "$4{,}0$",
      "D": "$4{,}5$",
      "E": "$6{,}0$"
    },
    "answer": "D",
    "explanation": "1. Misalkan $u = \\sin\\left(2x + \\frac{\\pi}{6}\\right)$, maka $-1 \\le u \\le 1$.\n2. Nilai penyebut $D = 5 - 3u$ berada dalam selang $[5 - 3(1),\\; 5 - 3(-1)] = [2, 8]$, yang selalu bernilai positif.\n3. Karena pembilang $12 > 0$, nilai $f(x)$ maksimum saat penyebut minimum ($D = 2$): $f_{\\text{maks}} = \\frac{12}{2} = 6$.\n4. Nilai $f(x)$ minimum saat penyebut maksimum ($D = 8$): $f_{\\text{min}} = \\frac{12}{8} = 1{,}5$.\n5. Selisihnya adalah $f_{\\text{maks}} - f_{\\text{min}} = 6 - 1{,}5 = 4{,}5$.\nJawaban: D",
    "hasDiagram": false
  },
  {
    "id": 145,
    "code": "TRG-145",
    "level": "L3",
    "cognitiveTag": "C5 — Mengevaluasi",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Evaluasi Pernyataan Karakteristik Grafik Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Mengevaluasi kebenaran beberapa pernyataan mengenai periode, daerah hasil, persamaan ekuivalen, dan nilai fungsi dari grafik.",
    "question": "Perhatikan grafik fungsi trigonometri $y = f(x)$ pada interval $0^\\circ \\le x \\le 360^\\circ$ berikut ini. Diketahui titik-titik ekstremnya adalah $(60^\\circ, -2)$, $(150^\\circ, 4)$, $(240^\\circ, -2)$, dan $(330^\\circ, 4)$. Perhatikan empat pernyataan berikut:\n(1) Periode fungsi tersebut adalah $180^\\circ$.\n(2) Daerah hasil fungsi tersebut adalah $[-2, 4]$.\n(3) Persamaan grafik dapat ditulis sebagai $f(x) = 3\\cos\\left(2x + 60^\\circ\\right) + 1$.\n(4) Nilai $f(90^\\circ) = 0{,}5$.\nPernyataan yang benar adalah ...",
    "options": {
      "A": "(1) dan (2) saja",
      "B": "(1), (2), dan (3) saja",
      "C": "(1), (3), dan (4) saja",
      "D": "(2), (3), dan (4) saja",
      "E": "(1), (2), (3), dan (4)"
    },
    "answer": "B",
    "explanation": "1. Jarak antara dua titik minimum berurutan $(60^\\circ, -2)$ dan $(240^\\circ, -2)$ adalah $T = 240^\\circ - 60^\\circ = 180^\\circ$, sehingga $b = \\frac{360^\\circ}{180^\\circ} = 2$. Pernyataan (1) BENAR.\n2. Nilai minimum $-2$ dan maksimum $4$ memberikan daerah hasil $[-2, 4]$, amplitudo $a = \\frac{4 - (-2)}{2} = 3$, dan garis tengah $d = \\frac{4 + (-2)}{2} = 1$. Pernyataan (2) BENAR.\n3. Uji $f(x) = 3\\cos(2x + 60^\\circ) + 1$: di $x = 60^\\circ \\implies 3\\cos 180^\\circ + 1 = -2$; di $x = 150^\\circ \\implies 3\\cos 360^\\circ + 1 = 4$; dan periodenya $180^\\circ$. Cocok dengan seluruh grafik, maka pernyataan (3) BENAR.\n4. Hitung $f(90^\\circ) = 3\\cos(180^\\circ + 60^\\circ) + 1 = 3\\cos(240^\\circ) + 1 = 3\\left(-\\frac{1}{2}\\right) + 1 = -0{,}5 \\neq 0{,}5$. Pernyataan (4) SALAH.\n5. Jadi, pernyataan yang benar adalah (1), (2), dan (3) saja.\nJawaban: B",
    "hasDiagram": true,
    "diagram": {
      "type": "trig-graph",
      "caption": "Grafik fungsi trigonometri y = f(x) pada 0° ≤ x ≤ 360°",
      "xMin": 0,
      "xMax": 360,
      "xStep": 60,
      "xUnit": "deg",
      "yMin": -3,
      "yMax": 5,
      "yStep": 1,
      "xAxisLabel": "x",
      "yAxisLabel": "y",
      "curves": [
        {
          "fn": "cos",
          "a": 3,
          "b": 2,
          "c": -30,
          "d": 1,
          "label": "y = f(x)",
          "color": "indigo"
        }
      ],
      "highlights": [
        { "xDeg": 60, "y": -2, "label": "(60°, −2)", "labelPos": "bottom" },
        { "xDeg": 150, "y": 4, "label": "(150°, 4)", "labelPos": "top" },
        { "xDeg": 240, "y": -2, "label": "(240°, −2)", "labelPos": "bottom" },
        { "xDeg": 330, "y": 4, "label": "(330°, 4)", "labelPos": "top" }
      ],
      "midline": 1
    }
  },
  {
    "id": 146,
    "code": "TRG-146",
    "level": "L3",
    "cognitiveTag": "C4 — Menganalisis",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Optimasi Fungsi Kuadrat Trigonometri pada Domain Terbatas",
    "grade": "Kelas 11",
    "indicator": "Menganalisis nilai maksimum dan minimum fungsi kuadrat dalam kosinus dengan memperhatikan batasan −1 ≤ cos x ≤ 1.",
    "question": "Nilai maksimum dan nilai minimum dari fungsi $f(x) = 2\\cos^2 x - 6\\cos x + 5$ untuk semua $x \\in \\mathbb{R}$ berturut-turut adalah ...",
    "options": {
      "A": "$13$ dan $\\frac{1}{2}$",
      "B": "$5$ dan $1$",
      "C": "$13$ dan $1$",
      "D": "$9$ dan $\\frac{1}{2}$",
      "E": "$9$ dan $1$"
    },
    "answer": "C",
    "explanation": "1. Misalkan $u = \\cos x$, sehingga daerah asal $u$ terbatas pada interval $[-1, 1]$.\n2. Fungsi menjadi bentuk kuadrat $g(u) = 2u^2 - 6u + 5 = 2\\left(u - \\frac{3}{2}\\right)^2 + \\frac{1}{2}$.\n3. Sumbu simetri parabola terletak di $u = \\frac{3}{2} = 1{,}5$, yang berada di luar interval $[-1, 1]$ (sehingga nilai minimum tidak tercapai di puncak parabola).\n4. Karena koefisien $u^2$ positif dan $g(u)$ turun monoton pada $[-1, 1]$:\n   - Nilai maksimum tercapai di $u = -1$: $g(-1) = 2(-1)^2 - 6(-1) + 5 = 2 + 6 + 5 = 13$.\n   - Nilai minimum tercapai di $u = 1$: $g(1) = 2(1)^2 - 6(1) + 5 = 1$.\n5. Jadi, nilai maksimum dan minimumnya berturut-turut adalah $13$ dan $1$.\nJawaban: C",
    "hasDiagram": false
  },
  {
    "id": 147,
    "code": "TRG-147",
    "level": "L3",
    "cognitiveTag": "C4 — Menganalisis",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Pemodelan Gerak Harmonik Sederhana (Pegas)",
    "grade": "Kelas 11",
    "indicator": "Menganalisis arah gerak dan waktu pertama kali beban pegas mencapai simpangan tertentu.",
    "question": "Sebuah beban yang digantung pada pegas bergetar naik-turun mengikuti persamaan simpangan $y(t) = 10\\sin\\left(\\frac{\\pi}{2}t + \\frac{\\pi}{6}\\right)$ (dalam $\\text{cm}$, dengan $t$ dalam detik). Waktu pertama kali setelah $t = 0$ saat beban berada pada simpangan $y = 5\\sqrt{3}\\text{ cm}$ dan sedang bergerak ke bawah (nilai $y$ mengecil) adalah ...",
    "options": {
      "A": "$1\\text{ detik}$",
      "B": "$\\frac{1}{3}\\text{ detik}$",
      "C": "$\\frac{2}{3}\\text{ detik}$",
      "D": "$\\frac{4}{3}\\text{ detik}$",
      "E": "$2\\text{ detik}$"
    },
    "answer": "A",
    "explanation": "1. Substitusikan $y = 5\\sqrt{3}$: $10\\sin\\left(\\frac{\\pi}{2}t + \\frac{\\pi}{6}\\right) = 5\\sqrt{3} \\implies \\sin\\left(\\frac{\\pi}{2}t + \\frac{\\pi}{6}\\right) = \\frac{\\sqrt{3}}{2}$.\n2. Misalkan $\\theta = \\frac{\\pi}{2}t + \\frac{\\pi}{6}$. Untuk $t > 0$, berlaku $\\theta > \\frac{\\pi}{6}$.\n3. Dua sudut pertama setelah $\\frac{\\pi}{6}$ dengan nilai sinus $\\frac{\\sqrt{3}}{2}$ adalah:\n   - $\\theta = \\frac{\\pi}{3}$ (kuadran I): di sekitar sudut ini $\\sin\\theta$ sedang naik (beban bergerak ke atas).\n   - $\\theta = \\frac{2\\pi}{3}$ (kuadran II): di sekitar sudut ini $\\sin\\theta$ sedang turun (beban bergerak ke bawah).\n4. Maka kondisi yang diminta terjadi saat $\\frac{\\pi}{2}t + \\frac{\\pi}{6} = \\frac{2\\pi}{3} \\implies \\frac{\\pi}{2}t = \\frac{4\\pi - \\pi}{6} = \\frac{\\pi}{2} \\implies t = 1\\text{ detik}$.\nJawaban: A",
    "hasDiagram": false
  },
  {
    "id": 148,
    "code": "TRG-148",
    "level": "L3",
    "cognitiveTag": "C4 — Menganalisis",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Geometri Titik Ekstrem Grafik Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Menentukan luas segitiga yang dibentuk oleh dua titik puncak berurutan dan satu titik lembah di antara keduanya dari grafik fungsi sinus.",
    "question": "Perhatikan grafik fungsi $f(x) = a\\sin(bx) + d$ pada interval $0 \\le x \\le 2\\pi$ berikut ini. Garis putus-putus $y = 2$ adalah garis tengah (midline) grafik, titik $P\\left(\\frac{\\pi}{4}, 5\\right)$ adalah puncak pertama, $Q$ adalah lembah pertama, dan $R$ adalah puncak kedua. Luas segitiga $PQR$ dalam satuan luas adalah ...",
    "options": {
      "A": "$\\frac{3\\pi}{2}$",
      "B": "$2\\pi$",
      "C": "$\\frac{5\\pi}{2}$",
      "D": "$3\\pi$",
      "E": "$6\\pi$"
    },
    "answer": "D",
    "explanation": "1. Karena grafik melewati $(0, 2)$ pada garis tengah $y = 2$ dan mencapai puncak pertama di $P\\left(\\frac{\\pi}{4}, 5\\right)$, maka:\n   - Amplitudo $a = 5 - 2 = 3$, sehingga ordinat lembah $Q$ adalah $y_Q = 2 - 3 = -1$.\n   - Seperempat periode adalah $\\frac{T}{4} = \\frac{\\pi}{4} - 0 = \\frac{\\pi}{4}$, sehingga periode $T = \\pi$.\n2. Puncak kedua $R$ berjarak satu periode di kanan $P$, yaitu $R\\left(\\frac{\\pi}{4} + \\pi,\\; 5\\right) = R\\left(\\frac{5\\pi}{4}, 5\\right)$.\n3. Sisi $PR$ sejajar sumbu-$X$ sehingga dapat dijadikan alas segitiga dengan panjang $PR = \\frac{5\\pi}{4} - \\frac{\\pi}{4} = \\pi$.\n4. Tinggi segitiga dari $Q$ ke garis $PR$ ($y = 5$) adalah $t = 5 - (-1) = 6$.\n5. Luas $\\triangle PQR = \\frac{1}{2} \\times \\text{alas} \\times \\text{tinggi} = \\frac{1}{2} \\times \\pi \\times 6 = 3\\pi$ satuan luas.\nJawaban: D",
    "hasDiagram": true,
    "diagram": {
      "type": "trig-graph",
      "caption": "Grafik f(x) = a sin(bx) + d dengan titik puncak P, R dan titik lembah Q",
      "xMin": 0,
      "xMax": 360,
      "xStep": 90,
      "xUnit": "rad",
      "yMin": -2,
      "yMax": 6,
      "yStep": 1,
      "xAxisLabel": "x",
      "yAxisLabel": "y",
      "curves": [
        {
          "fn": "sin",
          "a": 3,
          "b": 2,
          "c": 0,
          "d": 2,
          "label": "y = f(x)",
          "color": "teal"
        }
      ],
      "highlights": [
        { "xDeg": 0, "y": 2, "label": "(0, 2)", "labelPos": "right" },
        { "xDeg": 45, "y": 5, "label": "P(π/4, 5)", "labelPos": "top" },
        { "xDeg": 135, "y": -1, "label": "Q", "labelPos": "bottom" },
        { "xDeg": 225, "y": 5, "label": "R", "labelPos": "top" }
      ],
      "midline": 2
    }
  },
  {
    "id": 149,
    "code": "TRG-149",
    "level": "L3",
    "cognitiveTag": "C5 — Mengevaluasi",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Analisis Jumlah Titik Potong Fungsi Nilai Mutlak Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Menentukan himpunan nilai parameter k agar garis y = k memotong grafik fungsi nilai mutlak sinus tepat di sejumlah titik tertentu.",
    "question": "Diketahui fungsi $f(x) = |3\\sin(2x) - 1|$ pada interval $0^\\circ \\le x < 180^\\circ$. Jika garis $y = k$ memotong grafik $y = f(x)$ tepat di $4$ titik yang berbeda pada interval tersebut, maka himpunan semua nilai $k$ yang memenuhi adalah ...",
    "options": {
      "A": "$0 \\le k \\le 2$",
      "B": "$0 < k < 4$",
      "C": "$1 < k < 4$",
      "D": "$2 < k < 4$",
      "E": "$0 < k < 2$"
    },
    "answer": "E",
    "explanation": "1. Misalkan $u = 2x$. Karena $0^\\circ \\le x < 180^\\circ$, maka $0^\\circ \\le u < 360^\\circ$ (tepat satu periode penuh).\n2. Untuk $k < 0$ tidak ada penyelesaian, dan untuk $k = 0$ diperoleh $\\sin u = \\frac{1}{3}$ yang hanya memiliki $2$ penyelesaian.\n3. Untuk $k > 0$, persamaan $|3\\sin u - 1| = k$ ekuivalen dengan dua persamaan berbeda: $\\sin u = \\frac{1 + k}{3}$ atau $\\sin u = \\frac{1 - k}{3}$.\n4. Pada $[0^\\circ, 360^\\circ)$, persamaan $\\sin u = c$ memiliki $2$ penyelesaian jika $-1 < c < 1$, $1$ penyelesaian jika $c = \\pm 1$, dan $0$ penyelesaian jika $|c| > 1$.\n5. Agar total penyelesaian tepat $4$, kedua nilai harus memenuhi $-1 < \\frac{1 + k}{3} < 1$ dan $-1 < \\frac{1 - k}{3} < 1$, yaitu $-4 < k < 2$ dan $-2 < k < 4$. Digabungkan dengan $k > 0$, diperoleh $0 < k < 2$.\nJawaban: E",
    "hasDiagram": false
  },
  {
    "id": 150,
    "code": "TRG-150",
    "level": "L3",
    "cognitiveTag": "C6 — Mencipta",
    "topicId": 5,
    "topic": "Fungsi & Grafik Trigonometri serta Pemodelan Periodik",
    "subtopic": "Pemodelan Bianglala — Selisih Ketinggian Dua Kabin",
    "grade": "Kelas 11",
    "indicator": "Memodelkan posisi dua kabin bianglala yang memiliki beda fase dan menentukan selisih ketinggiannya pada waktu tertentu.",
    "question": "Perhatikan ilustrasi bianglala pada saat awal ($t = 0$) berikut ini. Bianglala berjari-jari $20\\text{ m}$ dengan pusat $O$ berada $22\\text{ m}$ di atas permukaan tanah dan berputar berlawanan arah jarum jam dengan periode $12\\text{ menit}$. Kabin $A$ dan kabin $B$ dipasang saling tegak lurus ($\\angle AOB = 90^\\circ$) dengan $B$ mendahului $A$ searah putaran. Pada saat $t = 0$, kabin $A$ berada tepat di titik terendah. Selisih ketinggian antara kabin $B$ dan kabin $A$ tepat pada saat $t = 4\\text{ menit}$ adalah ...",
    "options": {
      "A": "$10\\text{ m}$",
      "B": "$10\\left(\\sqrt{3} - 1\\right)\\text{ m}$",
      "C": "$10\\left(\\sqrt{3} + 1\\right)\\text{ m}$",
      "D": "$10\\sqrt{3}\\text{ m}$",
      "E": "$20\\left(\\sqrt{3} - 1\\right)\\text{ m}$"
    },
    "answer": "B",
    "explanation": "1. Kecepatan sudut putaran bianglala adalah $\\omega = \\frac{360^\\circ}{12\\text{ menit}} = 30^\\circ/\\text{menit}$ (atau $\\frac{\\pi}{6}\\text{ rad/menit}$).\n2. Model ketinggian kabin $A$ (dimulai dari titik terendah pada $t = 0$): $h_A(t) = 22 - 20\\cos(30^\\circ t)$.\n3. Karena kabin $B$ mendahului $A$ sebesar $90^\\circ$ (dimulai pada posisi setinggi pusat $O$ dan bergerak naik), model ketinggiannya adalah $h_B(t) = 22 - 20\\cos(30^\\circ t + 90^\\circ) = 22 + 20\\sin(30^\\circ t)$.\n4. Pada saat $t = 4\\text{ menit}$ ($30^\\circ \\times 4 = 120^\\circ$):\n   - $h_A(4) = 22 - 20\\cos(120^\\circ) = 22 - 20\\left(-\\frac{1}{2}\\right) = 32\\text{ m}$.\n   - $h_B(4) = 22 + 20\\sin(120^\\circ) = 22 + 20\\left(\\frac{\\sqrt{3}}{2}\\right) = 22 + 10\\sqrt{3}\\text{ m}$.\n5. Selisih ketinggiannya adalah $|h_B(4) - h_A(4)| = |(22 + 10\\sqrt{3}) - 32| = 10\\sqrt{3} - 10 = 10(\\sqrt{3} - 1)\\text{ m}$.\nJawaban: B",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Posisi awal (t = 0) kabin A dan kabin B pada bianglala berjari-jari 20 m",
      "points": [
        { "id": "O", "x": 0, "y": 4.4, "label": "O", "labelOffset": [-0.45, 0.3], "dot": true },
        { "id": "A", "x": 0, "y": 0.4, "label": "A (t = 0)", "labelOffset": [1.05, -0.15], "dot": true },
        { "id": "B", "x": 4.0, "y": 4.4, "label": "B (t = 0)", "labelOffset": [0.95, 0.35], "dot": true },
        { "id": "G1", "x": -2.5, "y": 0, "dot": false },
        { "id": "G2", "x": 2.5, "y": 0, "dot": false },
        { "id": "L", "x": -5.2, "y": 0, "dot": false },
        { "id": "R", "x": 5.8, "y": 0, "dot": false },
        { "id": "H0", "x": 5.2, "y": 0, "dot": false },
        { "id": "H1", "x": 5.2, "y": 4.4, "dot": false }
      ],
      "circles": [
        { "center": "O", "radius": 4.0, "stroke": "#4f46e5" }
      ],
      "segments": [
        { "from": "L", "to": "R", "color": "slate" },
        { "from": "O", "to": "G1", "color": "slate" },
        { "from": "O", "to": "G2", "color": "slate" },
        { "from": "O", "to": "A", "label": "20 m", "labelOffset": [-0.65, 0], "color": "indigo" },
        { "from": "O", "to": "B", "label": "20 m", "labelOffset": [0, 0.4], "color": "rose" },
        { "from": "B", "to": "H1", "dashed": true, "color": "slate" },
        { "from": "H0", "to": "H1", "label": "22 m", "labelOffset": [0.7, 0], "dashed": true, "color": "teal" }
      ],
      "angles": [
        { "vertex": "O", "from": "A", "to": "B", "rightAngle": true, "radius": 0.65, "color": "amber" }
      ],
      "texts": [
        { "x": -3.8, "y": -0.5, "text": "Tanah", "color": "slate", "size": 11 },
        { "x": 0, "y": 8.9, "text": "Putaran berlawanan jarum jam (T = 12 menit)", "color": "indigo", "size": 11 }
      ]
    }
  },
  {
    "id": 151,
    "code": "TRG-151",
    "level": "L1",
    "cognitiveTag": "C2 — Memahami",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Interpretasi Geometris Identitas Pythagoras",
    "grade": "Kelas 10",
    "indicator": "Mengidentifikasi identitas Pythagoras dasar berdasarkan segitiga siku-siku pada lingkaran satuan.",
    "question": "Perhatikan lingkaran satuan (berjari-jari $1$) dengan titik $P(\\cos\\theta, \\sin\\theta)$ pada kuadran I berikut ini. Berdasarkan teorema Pythagoras pada segitiga siku-siku yang terbentuk di gambar, identitas trigonometri dasar yang langsung diperoleh adalah ...",
    "options": {
      "A": "$\\sin\\theta + \\cos\\theta = 1$",
      "B": "$\\sin^2\\theta - \\cos^2\\theta = 1$",
      "C": "$\\tan^2\\theta + \\sec^2\\theta = 1$",
      "D": "$\\sin^2\\theta + \\cos^2\\theta = 1$",
      "E": "$\\csc^2\\theta + \\cot^2\\theta = 1$"
    },
    "answer": "D",
    "explanation": "1. Pada lingkaran satuan berjari-jari $1$, sisi mendatar segitiga siku-siku memiliki panjang $\\cos\\theta$, sisi tegaknya $\\sin\\theta$, dan sisi miringnya (jari-jari) sama dengan $1$.\n2. Dengan menerapkan teorema Pythagoras: $(\\text{sisi mendatar})^2 + (\\text{sisi tegak})^2 = (\\text{sisi miring})^2$.\n3. Diperoleh $\\cos^2\\theta + \\sin^2\\theta = 1^2$, atau $\\sin^2\\theta + \\cos^2\\theta = 1$.\nJawaban: D",
    "hasDiagram": true,
    "diagram": {
      "type": "unit-circle",
      "caption": "Segitiga siku-siku pada lingkaran satuan berjari-jari 1",
      "radiusLabel": "1",
      "showQuadrants": true,
      "angles": [
        {
          "deg": 50,
          "label": "θ",
          "pointLabel": "P(cos θ, sin θ)",
          "color": "indigo",
          "showProjections": true,
          "xProjLabel": "cos θ",
          "yProjLabel": "sin θ",
          "showRightTriangle": true
        }
      ]
    }
  },
  {
    "id": 152,
    "code": "TRG-152",
    "level": "L1",
    "cognitiveTag": "C1 — Mengingat",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Identitas Kebalikan dan Hasil Bagi",
    "grade": "Kelas 10",
    "indicator": "Menyederhanakan perkalian fungsi trigonometri menggunakan identitas kebalikan dan hasil bagi.",
    "question": "Bentuk sederhana dari $\\tan\\theta \\cdot \\cos\\theta \\cdot \\csc\\theta$ (untuk sudut $\\theta$ di mana semua fungsi terdefinisi) adalah ...",
    "options": {
      "A": "$1$",
      "B": "$\\sin\\theta$",
      "C": "$\\cos\\theta$",
      "D": "$\\tan\\theta$",
      "E": "$\\sec\\theta$"
    },
    "answer": "A",
    "explanation": "1. Gunakan identitas hasil bagi $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ dan identitas kebalikan $\\csc\\theta = \\frac{1}{\\sin\\theta}$.\n2. Substitusikan ke ekspresi semula:\n$$\\tan\\theta \\cdot \\cos\\theta \\cdot \\csc\\theta = \\frac{\\sin\\theta}{\\cos\\theta} \\cdot \\cos\\theta \\cdot \\frac{1}{\\sin\\theta} = 1$$\n3. Jadi, bentuk sederhananya adalah $1$.\nJawaban: A",
    "hasDiagram": false
  },
  {
    "id": 153,
    "code": "TRG-153",
    "level": "L1",
    "cognitiveTag": "C2 — Memahami",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Identitas Pythagoras Tangen dan Sekan",
    "grade": "Kelas 10",
    "indicator": "Menentukan bentuk ekuivalen dari 1 + tan² x menggunakan identitas Pythagoras.",
    "question": "Untuk setiap sudut $x$ dengan $\\cos x \\neq 0$, bentuk $1 + \\tan^2 x$ senilai dengan ...",
    "options": {
      "A": "$\\csc^2 x$",
      "B": "$\\cos^2 x$",
      "C": "$\\cot^2 x$",
      "D": "$\\sin^2 x$",
      "E": "$\\sec^2 x$"
    },
    "answer": "E",
    "explanation": "1. Dari identitas Pythagoras $\\sin^2 x + \\cos^2 x = 1$, bagi kedua ruas dengan $\\cos^2 x$ (karena $\\cos x \\neq 0$):\n$$\\frac{\\sin^2 x}{\\cos^2 x} + \\frac{\\cos^2 x}{\\cos^2 x} = \\frac{1}{\\cos^2 x}$$\n2. Diperoleh $\\tan^2 x + 1 = \\sec^2 x$, sehingga $1 + \\tan^2 x = \\sec^2 x$.\nJawaban: E",
    "hasDiagram": false
  },
  {
    "id": 154,
    "code": "TRG-154",
    "level": "L1",
    "cognitiveTag": "C2 — Memahami",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Penyederhanaan Dasar dengan Identitas Pythagoras",
    "grade": "Kelas 10",
    "indicator": "Menyederhanakan perkalian bentuk (1 − cos² α) dengan kosekan.",
    "question": "Bentuk paling sederhana dari $(1 - \\cos^2\\alpha)\\csc\\alpha$ untuk $\\sin\\alpha \\neq 0$ adalah ...",
    "options": {
      "A": "$\\cos\\alpha$",
      "B": "$\\tan\\alpha$",
      "C": "$\\sin\\alpha$",
      "D": "$\\cot\\alpha$",
      "E": "$\\sec\\alpha$"
    },
    "answer": "C",
    "explanation": "1. Berdasarkan identitas $\\sin^2\\alpha + \\cos^2\\alpha = 1$, diperoleh $1 - \\cos^2\\alpha = \\sin^2\\alpha$.\n2. Substitusikan bersama $\\csc\\alpha = \\frac{1}{\\sin\\alpha}$:\n$$(1 - \\cos^2\\alpha)\\csc\\alpha = \\sin^2\\alpha \\cdot \\frac{1}{\\sin\\alpha} = \\sin\\alpha$$\n3. Jadi, bentuk paling sederhananya adalah $\\sin\\alpha$.\nJawaban: C",
    "hasDiagram": false
  },
  {
    "id": 155,
    "code": "TRG-155",
    "level": "L1",
    "cognitiveTag": "C2 — Memahami",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Identitas Pythagoras Kotangen dan Kosekan",
    "grade": "Kelas 10",
    "indicator": "Menghitung nilai ekspresi numerik menggunakan identitas csc² θ − cot² θ = 1.",
    "question": "Nilai dari $5\\csc^2 37^\\circ - 5\\cot^2 37^\\circ$ adalah ...",
    "options": {
      "A": "$-5$",
      "B": "$5$",
      "C": "$0$",
      "D": "$1$",
      "E": "$25$"
    },
    "answer": "B",
    "explanation": "1. Faktorkan bilangan $5$: $5\\csc^2 37^\\circ - 5\\cot^2 37^\\circ = 5(\\csc^2 37^\\circ - \\cot^2 37^\\circ)$.\n2. Dari identitas Pythagoras $1 + \\cot^2\\theta = \\csc^2\\theta$, berlaku $\\csc^2\\theta - \\cot^2\\theta = 1$ untuk setiap sudut $\\theta$ yang terdefinisi.\n3. Maka $5(\\csc^2 37^\\circ - \\cot^2 37^\\circ) = 5(1) = 5$.\nJawaban: B",
    "hasDiagram": false
  },
  {
    "id": 156,
    "code": "TRG-156",
    "level": "L1",
    "cognitiveTag": "C2 — Memahami",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Identitas Kebalikan pada Penjumlahan Pecahan",
    "grade": "Kelas 10",
    "indicator": "Menyederhanakan penjumlahan pecahan trigonometri menggunakan identitas kebalikan dan Pythagoras.",
    "question": "Bentuk $\\frac{\\sin x}{\\csc x} + \\frac{\\cos x}{\\sec x}$ untuk setiap sudut $x$ yang terdefinisi senilai dengan ...",
    "options": {
      "A": "$0$",
      "B": "$\\tan x$",
      "C": "$\\sin x + \\cos x$",
      "D": "$2$",
      "E": "$1$"
    },
    "answer": "E",
    "explanation": "1. Gunakan identitas kebalikan $\\frac{1}{\\csc x} = \\sin x$ dan $\\frac{1}{\\sec x} = \\cos x$.\n2. Diperoleh $\\frac{\\sin x}{\\csc x} + \\frac{\\cos x}{\\sec x} = \\sin x \\cdot \\sin x + \\cos x \\cdot \\cos x = \\sin^2 x + \\cos^2 x$.\n3. Berdasarkan identitas Pythagoras, $\\sin^2 x + \\cos^2 x = 1$.\nJawaban: E",
    "hasDiagram": false
  },
  {
    "id": 157,
    "code": "TRG-157",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Pemfaktoran Selisih Pangkat Empat Trigonometri",
    "grade": "Kelas 10",
    "indicator": "Menyederhanakan pecahan yang memuat sin⁴ x − cos⁴ x melalui pemfaktoran aljabar dan identitas Pythagoras.",
    "question": "Untuk sudut $x$ dengan $\\sin x \\neq \\cos x$, bentuk paling sederhana dari $\\frac{\\sin^4 x - \\cos^4 x}{\\sin x - \\cos x} - \\cos x$ adalah ...",
    "options": {
      "A": "$\\sin x$",
      "B": "$\\cos x$",
      "C": "$\\sin x + \\cos x$",
      "D": "$\\sin x - \\cos x$",
      "E": "$1$"
    },
    "answer": "A",
    "explanation": "1. Faktorkan pembilang sebagai selisih dua kuadrat:\n$$\\sin^4 x - \\cos^4 x = (\\sin^2 x + \\cos^2 x)(\\sin^2 x - \\cos^2 x)$$\n2. Karena $\\sin^2 x + \\cos^2 x = 1$, diperoleh $\\sin^4 x - \\cos^4 x = (\\sin x - \\cos x)(\\sin x + \\cos x)$.\n3. Substitusikan kembali ke ekspresi awal:\n$$\\frac{(\\sin x - \\cos x)(\\sin x + \\cos x)}{\\sin x - \\cos x} - \\cos x = (\\sin x + \\cos x) - \\cos x = \\sin x$$\nJawaban: A",
    "hasDiagram": false
  },
  {
    "id": 158,
    "code": "TRG-158",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Penyederhanaan Penjumlahan Pecahan Trigonometri",
    "grade": "Kelas 10",
    "indicator": "Menyederhanakan penjumlahan pecahan rasional trigonometri dengan menyamakan penyebut.",
    "question": "Untuk sudut $x$ dengan $\\cos x \\neq 0$ dan $\\sin x \\neq -1$, bentuk sederhana dari $\\frac{\\cos x}{1 + \\sin x} + \\tan x$ adalah ...",
    "options": {
      "A": "$\\cos x$",
      "B": "$\\sin x$",
      "C": "$\\csc x$",
      "D": "$\\sec x$",
      "E": "$\\cot x$"
    },
    "answer": "D",
    "explanation": "1. Ubah $\\tan x = \\frac{\\sin x}{\\cos x}$ lalu samakan penyebutnya:\n$$\\frac{\\cos x}{1 + \\sin x} + \\frac{\\sin x}{\\cos x} = \\frac{\\cos^2 x + \\sin x(1 + \\sin x)}{\\cos x(1 + \\sin x)}$$\n2. Jabarkan pembilang dan gunakan $\\sin^2 x + \\cos^2 x = 1$:\n$$\\frac{\\cos^2 x + \\sin^2 x + \\sin x}{\\cos x(1 + \\sin x)} = \\frac{1 + \\sin x}{\\cos x(1 + \\sin x)}$$\n3. Karena $1 + \\sin x \\neq 0$, sederhanakan menjadi $\\frac{1}{\\cos x} = \\sec x$.\nJawaban: D",
    "hasDiagram": false
  },
  {
    "id": 159,
    "code": "TRG-159",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Manipulasi Aljabar Nilai sin x + cos x",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai sin x · cos x jika diketahui nilai sin x + cos x.",
    "question": "Diketahui $\\sin x + \\cos x = \\frac{4}{3}$. Nilai dari $\\sin x \\cdot \\cos x$ adalah ...",
    "options": {
      "A": "$\\frac{7}{9}$",
      "B": "$\\frac{7}{18}$",
      "C": "$\\frac{1}{3}$",
      "D": "$\\frac{5}{18}$",
      "E": "$\\frac{8}{9}$"
    },
    "answer": "B",
    "explanation": "1. Kuadratkan kedua ruas persamaan $\\sin x + \\cos x = \\frac{4}{3}$:\n$$(\\sin x + \\cos x)^2 = \\frac{16}{9}$$\n2. Jabarkan ruas kiri: $\\sin^2 x + 2\\sin x\\cos x + \\cos^2 x = \\frac{16}{9}$.\n3. Karena $\\sin^2 x + \\cos^2 x = 1$, diperoleh $1 + 2\\sin x\\cos x = \\frac{16}{9} \\implies 2\\sin x\\cos x = \\frac{7}{9}$.\n4. Bagi kedua ruas dengan $2$: $\\sin x\\cos x = \\frac{7}{18}$.\nJawaban: B",
    "hasDiagram": false
  },
  {
    "id": 160,
    "code": "TRG-160",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Interpretasi Geometris Tangen dan Sekan pada Lingkaran Satuan",
    "grade": "Kelas 10",
    "indicator": "Menentukan panjang segmen luar PT menggunakan interpretasi geometris identitas 1 + tan² θ = sec² θ pada lingkaran satuan.",
    "question": "Perhatikan lingkaran satuan (berpusat di $O$ dan berjari-jari $OA = OP = 1$) berikut ini. Garis $AT$ menyinggung lingkaran di titik $A$ sehingga $OA \\perp AT$, dan ruas garis $OT$ memotong lingkaran di $P$ dengan $\\angle AOT = \\theta$ ($0^\\circ < \\theta < 90^\\circ$). Jika panjang ruas garis singgung $AT = \\frac{3}{4}$, maka panjang segmen $PT$ adalah ...",
    "options": {
      "A": "$\\frac{5}{4}$",
      "B": "$\\frac{3}{5}$",
      "C": "$\\frac{1}{4}$",
      "D": "$\\frac{1}{5}$",
      "E": "$\\frac{1}{2}$"
    },
    "answer": "C",
    "explanation": "1. Pada segitiga siku-siku $OAT$ (siku-siku di $A$) dengan $OA = 1$, berlaku $\\tan\\theta = \\frac{AT}{OA} = AT = \\frac{3}{4}$ dan $\\sec\\theta = \\frac{OT}{OA} = OT$.\n2. Menggunakan identitas Pythagoras $1 + \\tan^2\\theta = \\sec^2\\theta$ (karena $\\theta$ di kuadran I maka $\\sec\\theta > 0$):\n$$OT = \\sec\\theta = \\sqrt{1 + \\left(\\frac{3}{4}\\right)^2} = \\sqrt{\\frac{25}{16}} = \\frac{5}{4}$$\n3. Karena $P$ terletak pada ruas garis $OT$ dan $OP = 1$ (jari-jari lingkaran), maka $PT = OT - OP = \\frac{5}{4} - 1 = \\frac{1}{4}$.\nJawaban: C",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Ruas garis singgung AT = tan θ dan sekan OT = sec θ pada lingkaran satuan",
      "points": [
        { "id": "O", "x": 0, "y": 0, "label": "O", "labelOffset": [-0.35, -0.35], "dot": true },
        { "id": "A", "x": 3, "y": 0, "label": "A", "labelOffset": [0.3, -0.35], "dot": true },
        { "id": "T", "x": 3, "y": 2.25, "label": "T", "labelOffset": [0.35, 0.2], "dot": true },
        { "id": "P", "x": 2.4, "y": 1.8, "label": "P", "labelOffset": [-0.25, 0.35], "dot": true }
      ],
      "circles": [
        { "center": "O", "radius": 3, "stroke": "#4f46e5" }
      ],
      "segments": [
        { "from": "O", "to": "A", "label": "1", "labelOffset": [0, -0.4], "color": "indigo" },
        { "from": "A", "to": "T", "label": "tan θ = 3/4", "labelOffset": [1.15, 0], "color": "teal" },
        { "from": "O", "to": "P", "label": "1", "labelOffset": [-0.3, 0.3], "color": "indigo" },
        { "from": "P", "to": "T", "color": "rose" }
      ],
      "angles": [
        { "vertex": "O", "from": "A", "to": "T", "label": "θ", "radius": 0.9, "color": "amber" },
        { "vertex": "A", "from": "O", "to": "T", "rightAngle": true, "radius": 0.4, "color": "slate" }
      ]
    }
  },
  {
    "id": 161,
    "code": "TRG-161",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Penyederhanaan Ekspresi Tangen dan Kotangen",
    "grade": "Kelas 11",
    "indicator": "Menyederhanakan pembagian (tan x + cot x) dengan sec x menggunakan identitas dasar.",
    "question": "Bentuk paling sederhana dari $\\frac{\\tan x + \\cot x}{\\sec x}$ (untuk sudut $x$ di mana semua fungsi terdefinisi) adalah ...",
    "options": {
      "A": "$\\sin x$",
      "B": "$\\cos x$",
      "C": "$\\tan x$",
      "D": "$\\sec x$",
      "E": "$\\csc x$"
    },
    "answer": "E",
    "explanation": "1. Ubah pembilang ke dalam bentuk sinus dan kosinus:\n$$\\tan x + \\cot x = \\frac{\\sin x}{\\cos x} + \\frac{\\cos x}{\\sin x} = \\frac{\\sin^2 x + \\cos^2 x}{\\sin x\\cos x} = \\frac{1}{\\sin x\\cos x}$$\n2. Bagikan hasil tersebut dengan $\\sec x = \\frac{1}{\\cos x}$:\n$$\\frac{\\tan x + \\cot x}{\\sec x} = \\frac{1}{\\sin x\\cos x} \\cdot \\cos x = \\frac{1}{\\sin x} = \\csc x$$\nJawaban: E",
    "hasDiagram": false
  },
  {
    "id": 162,
    "code": "TRG-162",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Identitas Sekan dan Tangen (sec θ + tan θ = p)",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai sec θ − tan θ dan sec θ dari persamaan sec θ + tan θ = p.",
    "question": "Jika $\\sec\\theta + \\tan\\theta = 3$, maka nilai dari $\\sec\\theta - \\tan\\theta$ dan $\\sec\\theta$ berturut-turut adalah ...",
    "options": {
      "A": "$\\frac{1}{3}$ dan $\\frac{4}{3}$",
      "B": "$\\frac{1}{3}$ dan $\\frac{5}{3}$",
      "C": "$-\\frac{1}{3}$ dan $\\frac{5}{3}$",
      "D": "$\\frac{1}{3}$ dan $\\frac{10}{3}$",
      "E": "$3$ dan $\\frac{5}{3}$"
    },
    "answer": "B",
    "explanation": "1. Gunakan identitas $\\sec^2\\theta - \\tan^2\\theta = 1$ dan faktorkan sebagai selisih dua kuadrat:\n$$(\\sec\\theta + \\tan\\theta)(\\sec\\theta - \\tan\\theta) = 1$$\n2. Karena $\\sec\\theta + \\tan\\theta = 3$, maka $\\sec\\theta - \\tan\\theta = \\frac{1}{3}$.\n3. Jumlahkan kedua persamaan: $2\\sec\\theta = 3 + \\frac{1}{3} = \\frac{10}{3} \\implies \\sec\\theta = \\frac{5}{3}$.\n4. Jadi, nilai $\\sec\\theta - \\tan\\theta$ dan $\\sec\\theta$ berturut-turut adalah $\\frac{1}{3}$ dan $\\frac{5}{3}$.\nJawaban: B",
    "hasDiagram": false
  },
  {
    "id": 163,
    "code": "TRG-163",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Penyederhanaan Bentuk Akar Trigonometri dengan Syarat Kuadran",
    "grade": "Kelas 11",
    "indicator": "Menyederhanakan bentuk akar pecahan trigonometri dengan memperhatikan tanda fungsi di kuadran III.",
    "question": "Diketahui sudut $x$ berada di kuadran III ($180^\\circ < x < 270^\\circ$). Bentuk paling sederhana dari $\\sqrt{\\frac{1 - \\cos x}{1 + \\cos x}}$ adalah ...",
    "options": {
      "A": "$\\cot x - \\csc x$",
      "B": "$\\csc x - \\cot x$",
      "C": "$\\csc x + \\cot x$",
      "D": "$-\\csc x - \\cot x$",
      "E": "$\\sec x - \\tan x$"
    },
    "answer": "A",
    "explanation": "1. Kalikan pembilang dan penyebut di dalam akar dengan $(1 - \\cos x)$ (bernilai positif karena $-1 < \\cos x < 0$):\n$$\\sqrt{\\frac{(1 - \\cos x)^2}{1 - \\cos^2 x}} = \\sqrt{\\frac{(1 - \\cos x)^2}{\\sin^2 x}} = \\frac{|1 - \\cos x|}{|\\sin x|}$$\n2. Pada kuadran III ($180^\\circ < x < 270^\\circ$), berlaku $\\cos x < 0$ sehingga $1 - \\cos x > 0$, dan $\\sin x < 0$ sehingga $|\\sin x| = -\\sin x$.\n3. Akibatnya:\n$$\\frac{1 - \\cos x}{-\\sin x} = -\\frac{1}{\\sin x} + \\frac{\\cos x}{\\sin x} = -\\csc x + \\cot x = \\cot x - \\csc x$$\nJawaban: A",
    "hasDiagram": false
  },
  {
    "id": 164,
    "code": "TRG-164",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Penyederhanaan Jumlah Kuadrat Kombinasi Linear",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai konstan dari penjumlahan dua kuadrat kombinasi linear sinus dan kosinus.",
    "question": "Nilai dari $(2\\sin x + 3\\cos x)^2 + (3\\sin x - 2\\cos x)^2$ untuk setiap $x \\in \\mathbb{R}$ adalah ...",
    "options": {
      "A": "$5$",
      "B": "$10$",
      "C": "$12$",
      "D": "$13$",
      "E": "$25$"
    },
    "answer": "D",
    "explanation": "1. Jabarkan masing-masing bentuk kuadrat:\n   - $(2\\sin x + 3\\cos x)^2 = 4\\sin^2 x + 12\\sin x\\cos x + 9\\cos^2 x$\n   - $(3\\sin x - 2\\cos x)^2 = 9\\sin^2 x - 12\\sin x\\cos x + 4\\cos^2 x$\n2. Jumlahkan keduanya sehingga suku silang $12\\sin x\\cos x$ saling meniadakan:\n$$13\\sin^2 x + 13\\cos^2 x = 13(\\sin^2 x + \\cos^2 x) = 13(1) = 13$$\nJawaban: D",
    "hasDiagram": false
  },
  {
    "id": 165,
    "code": "TRG-165",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Evaluasi Pecahan Homogen Sinus-Kosinus dari Tangen",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai pecahan homogen sinus dan kosinus jika diketahui nilai tan θ.",
    "question": "Diketahui $\\tan\\theta = \\frac{2}{3}$. Nilai dari $\\frac{3\\sin\\theta + 2\\cos\\theta}{3\\sin\\theta - \\cos\\theta}$ adalah ...",
    "options": {
      "A": "$2$",
      "B": "$3$",
      "C": "$4$",
      "D": "$5$",
      "E": "$6$"
    },
    "answer": "C",
    "explanation": "1. Karena $\\tan\\theta = \\frac{2}{3}$ terdefinisi, maka $\\cos\\theta \\neq 0$. Bagi pembilang dan penyebut dengan $\\cos\\theta$:\n$$\\frac{\\frac{3\\sin\\theta}{\\cos\\theta} + \\frac{2\\cos\\theta}{\\cos\\theta}}{\\frac{3\\sin\\theta}{\\cos\\theta} - \\frac{\\cos\\theta}{\\cos\\theta}} = \\frac{3\\tan\\theta + 2}{3\\tan\\theta - 1}$$\n2. Substitusikan $\\tan\\theta = \\frac{2}{3}$:\n$$\\frac{3\\left(\\frac{2}{3}\\right) + 2}{3\\left(\\frac{2}{3}\\right) - 1} = \\frac{2 + 2}{2 - 1} = \\frac{4}{1} = 4$$\nJawaban: C",
    "hasDiagram": false
  },
  {
    "id": 166,
    "code": "TRG-166",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Penyederhanaan Penjumlahan Pecahan Sekawan",
    "grade": "Kelas 11",
    "indicator": "Menyederhanakan penjumlahan dua pecahan trigonometri dengan penyebut saling sekawan.",
    "question": "Bentuk paling sederhana dari $\\frac{1}{1 - \\sin\\alpha} + \\frac{1}{1 + \\sin\\alpha}$ untuk sudut $\\alpha$ dengan $\\cos\\alpha \\neq 0$ adalah ...",
    "options": {
      "A": "$2\\sec^2\\alpha$",
      "B": "$2\\csc^2\\alpha$",
      "C": "$2\\cos^2\\alpha$",
      "D": "$2\\tan^2\\alpha$",
      "E": "$\\sec^2\\alpha$"
    },
    "answer": "A",
    "explanation": "1. Samakan penyebut kedua pecahan:\n$$\\frac{1}{1 - \\sin\\alpha} + \\frac{1}{1 + \\sin\\alpha} = \\frac{(1 + \\sin\\alpha) + (1 - \\sin\\alpha)}{(1 - \\sin\\alpha)(1 + \\sin\\alpha)} = \\frac{2}{1 - \\sin^2\\alpha}$$\n2. Gunakan identitas Pythagoras $1 - \\sin^2\\alpha = \\cos^2\\alpha$:\n$$\\frac{2}{\\cos^2\\alpha} = 2\\sec^2\\alpha$$\nJawaban: A",
    "hasDiagram": false
  },
  {
    "id": 167,
    "code": "TRG-167",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Hubungan sin x + cos x dengan tan x + cot x",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai tan x + cot x jika diketahui nilai sin x + cos x.",
    "question": "Diketahui $\\sin x + \\cos x = \\frac{5}{4}$. Nilai dari $\\tan x + \\cot x$ adalah ...",
    "options": {
      "A": "$\\frac{9}{32}$",
      "B": "$\\frac{16}{9}$",
      "C": "$\\frac{25}{9}$",
      "D": "$\\frac{9}{16}$",
      "E": "$\\frac{32}{9}$"
    },
    "answer": "E",
    "explanation": "1. Kuadratkan kedua ruas dari $\\sin x + \\cos x = \\frac{5}{4}$:\n$$\\sin^2 x + 2\\sin x\\cos x + \\cos^2 x = \\frac{25}{16} \\implies 1 + 2\\sin x\\cos x = \\frac{25}{16}$$\n2. Diperoleh $2\\sin x\\cos x = \\frac{9}{16} \\implies \\sin x\\cos x = \\frac{9}{32}$.\n3. Ubah $\\tan x + \\cot x$ ke bentuk sinus dan kosinus:\n$$\\tan x + \\cot x = \\frac{\\sin x}{\\cos x} + \\frac{\\cos x}{\\sin x} = \\frac{\\sin^2 x + \\cos^2 x}{\\sin x\\cos x} = \\frac{1}{\\sin x\\cos x}$$\n4. Substitusikan $\\sin x\\cos x = \\frac{9}{32}$ sehingga diperoleh $\\tan x + \\cot x = \\frac{32}{9}$.\nJawaban: E",
    "hasDiagram": false
  },
  {
    "id": 168,
    "code": "TRG-168",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Penerapan Identitas pada Segitiga Siku-Siku",
    "grade": "Kelas 10",
    "indicator": "Menentukan nilai sin θ · cos θ dari segitiga siku-siku yang diketahui panjang sisi miring dan kelilingnya menggunakan identitas trigonometri.",
    "question": "Perhatikan segitiga siku-siku $ABC$ (siku-siku di $C$) dengan panjang sisi miring $AB = 10\\text{ cm}$ dan $\\angle BAC = \\theta$ berikut ini. Jika keliling segitiga $ABC$ adalah $24\\text{ cm}$, maka nilai dari $\\sin\\theta \\cdot \\cos\\theta$ adalah ...",
    "options": {
      "A": "$\\frac{24}{25}$",
      "B": "$\\frac{12}{25}$",
      "C": "$\\frac{7}{25}$",
      "D": "$\\frac{14}{25}$",
      "E": "$\\frac{9}{25}$"
    },
    "answer": "B",
    "explanation": "1. Pada segitiga siku-siku $ABC$ dengan hipotenusa $AB = 10\\text{ cm}$, panjang sisi siku-sikunya adalah $BC = 10\\sin\\theta$ dan $AC = 10\\cos\\theta$.\n2. Dari keliling segitiga $ABC$ sebesar $24\\text{ cm}$ diperoleh:\n$$10\\sin\\theta + 10\\cos\\theta + 10 = 24 \\implies 10(\\sin\\theta + \\cos\\theta) = 14 \\implies \\sin\\theta + \\cos\\theta = \\frac{7}{5}$$\n3. Kuadratkan kedua ruas dan gunakan $\\sin^2\\theta + \\cos^2\\theta = 1$:\n$$1 + 2\\sin\\theta\\cos\\theta = \\frac{49}{25} \\implies 2\\sin\\theta\\cos\\theta = \\frac{24}{25} \\implies \\sin\\theta\\cos\\theta = \\frac{12}{25}$$\nJawaban: B",
    "hasDiagram": true,
    "diagram": {
      "type": "right-triangle",
      "caption": "Segitiga siku-siku ABC (siku-siku di C) dengan AB = 10 cm dan ∠BAC = θ",
      "vertices": ["C", "A", "B"],
      "rightAt": "bottom-right",
      "baseLength": 8,
      "heightLength": 6,
      "labels": {
        "base": "AC",
        "height": "BC",
        "hypotenuse": "10 cm"
      },
      "angles": {
        "atBaseEnd": "θ"
      }
    }
  },
  {
    "id": 169,
    "code": "TRG-169",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Eliminasi Parameter Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Mengeliminasi parameter θ dari pasangan persamaan parametrik sinus-kosinus menjadi persamaan Kartesius.",
    "question": "Diketahui persamaan parametrik $x = 3\\cos\\theta + 1$ dan $y = 2\\sin\\theta - 4$ dengan $\\theta \\in \\mathbb{R}$. Persamaan Kartesius yang menghubungkan $x$ dan $y$ (setelah mengeliminasi parameter $\\theta$) adalah ...",
    "options": {
      "A": "$\\frac{(x + 1)^2}{9} + \\frac{(y - 4)^2}{4} = 1$",
      "B": "$\\frac{(x - 1)^2}{3} + \\frac{(y + 4)^2}{2} = 1$",
      "C": "$\\frac{(x - 1)^2}{4} + \\frac{(y + 4)^2}{9} = 1$",
      "D": "$\\frac{(x - 1)^2}{9} + \\frac{(y + 4)^2}{4} = 1$",
      "E": "$\\frac{(x - 1)^2}{9} - \\frac{(y + 4)^2}{4} = 1$"
    },
    "answer": "D",
    "explanation": "1. Nyatakan $\\cos\\theta$ dan $\\sin\\theta$ dalam $x$ dan $y$:\n$$\\cos\\theta = \\frac{x - 1}{3} \\quad \\text{dan} \\quad \\sin\\theta = \\frac{y + 4}{2}$$\n2. Substitusikan keduanya ke dalam identitas Pythagoras $\\cos^2\\theta + \\sin^2\\theta = 1$:\n$$\\left(\\frac{x - 1}{3}\\right)^2 + \\left(\\frac{y + 4}{2}\\right)^2 = 1$$\n3. Diperoleh persamaan elips $\\frac{(x - 1)^2}{9} + \\frac{(y + 4)^2}{4} = 1$.\nJawaban: D",
    "hasDiagram": false
  },
  {
    "id": 170,
    "code": "TRG-170",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Identitas Jumlah Pangkat Enam (sin⁶ x + cos⁶ x)",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai sin⁶ x + cos⁶ x dari nilai sin x · cos x menggunakan pemfaktoran jumlah kubus.",
    "question": "Diketahui $\\sin x \\cdot \\cos x = \\frac{1}{3}$. Nilai dari $\\sin^6 x + \\cos^6 x$ adalah ...",
    "options": {
      "A": "$\\frac{1}{3}$",
      "B": "$\\frac{5}{9}$",
      "C": "$\\frac{2}{3}$",
      "D": "$\\frac{7}{9}$",
      "E": "$\\frac{8}{9}$"
    },
    "answer": "C",
    "explanation": "1. Gunakan identitas aljabar $a^3 + b^3 = (a + b)^3 - 3ab(a + b)$ dengan $a = \\sin^2 x$ dan $b = \\cos^2 x$.\n2. Karena $a + b = \\sin^2 x + \\cos^2 x = 1$, maka:\n$$\\sin^6 x + \\cos^6 x = (\\sin^2 x + \\cos^2 x)^3 - 3\\sin^2 x\\cos^2 x(\\sin^2 x + \\cos^2 x) = 1 - 3(\\sin x\\cos x)^2$$\n3. Substitusikan $\\sin x\\cos x = \\frac{1}{3}$:\n$$\\sin^6 x + \\cos^6 x = 1 - 3\\left(\\frac{1}{3}\\right)^2 = 1 - \\frac{3}{9} = 1 - \\frac{1}{3} = \\frac{2}{3}$$\nJawaban: C",
    "hasDiagram": false
  },
  {
    "id": 171,
    "code": "TRG-171",
    "level": "L2",
    "cognitiveTag": "C3 — Menerapkan",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Penyederhanaan Pecahan Sekan, Kosinus, dan Tangen",
    "grade": "Kelas 11",
    "indicator": "Menyederhanakan bentuk (sec x − cos x) / tan x menjadi satu fungsi trigonometri tunggal.",
    "question": "Bentuk paling sederhana dari $\\frac{\\sec x - \\cos x}{\\tan x}$ untuk setiap $x$ dengan $\\sin x \\neq 0$ dan $\\cos x \\neq 0$ adalah ...",
    "options": {
      "A": "$\\cos x$",
      "B": "$\\tan x$",
      "C": "$\\cot x$",
      "D": "$\\sec x$",
      "E": "$\\sin x$"
    },
    "answer": "E",
    "explanation": "1. Ubah pembilang ke dalam bentuk sinus dan kosinus:\n$$\\sec x - \\cos x = \\frac{1}{\\cos x} - \\cos x = \\frac{1 - \\cos^2 x}{\\cos x} = \\frac{\\sin^2 x}{\\cos x}$$\n2. Bagi hasilnya dengan $\\tan x = \\frac{\\sin x}{\\cos x}$:\n$$\\frac{\\sec x - \\cos x}{\\tan x} = \\frac{\\sin^2 x}{\\cos x} \\cdot \\frac{\\cos x}{\\sin x} = \\sin x$$\nJawaban: E",
    "hasDiagram": false
  },
  {
    "id": 172,
    "code": "TRG-172",
    "level": "L3",
    "cognitiveTag": "C4 — Menganalisis",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Manipulasi Aljabar Jumlah Pangkat Tiga (sin³ x + cos³ x)",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai sin³ x + cos³ x jika diketahui nilai sin x + cos x melalui sintesis beberapa identitas aljabar.",
    "question": "Diketahui $\\sin x + \\cos x = \\frac{1}{2}$. Nilai dari $\\sin^3 x + \\cos^3 x$ adalah ...",
    "options": {
      "A": "$\\frac{5}{16}$",
      "B": "$\\frac{11}{16}$",
      "C": "$\\frac{7}{16}$",
      "D": "$\\frac{13}{16}$",
      "E": "$\\frac{1}{8}$"
    },
    "answer": "B",
    "explanation": "1. Kuadratkan kedua ruas persamaan $\\sin x + \\cos x = \\frac{1}{2}$:\n$$1 + 2\\sin x\\cos x = \\frac{1}{4} \\implies 2\\sin x\\cos x = -\\frac{3}{4} \\implies \\sin x\\cos x = -\\frac{3}{8}$$\n2. Faktorkan jumlah pangkat tiga menggunakan $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$:\n$$\\sin^3 x + \\cos^3 x = (\\sin x + \\cos x)(\\sin^2 x + \\cos^2 x - \\sin x\\cos x) = (\\sin x + \\cos x)(1 - \\sin x\\cos x)$$\n3. Substitusikan nilai yang telah diperoleh:\n$$\\sin^3 x + \\cos^3 x = \\frac{1}{2}\\left(1 - \\left(-\\frac{3}{8}\\right)\\right) = \\frac{1}{2} \\cdot \\frac{11}{8} = \\frac{11}{16}$$\nJawaban: B",
    "hasDiagram": false
  },
  {
    "id": 173,
    "code": "TRG-173",
    "level": "L3",
    "cognitiveTag": "C4 — Menganalisis",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Representasi Fungsi Trigonometri dalam Parameter p",
    "grade": "Kelas 11",
    "indicator": "Menentukan bentuk aljabar sin θ dalam parameter p apabila diketahui sec θ + tan θ = p.",
    "question": "Diketahui $\\sec\\theta + \\tan\\theta = p$ dengan $p \\neq 0$. Nilai $\\sin\\theta$ yang dinyatakan dalam $p$ adalah ...",
    "options": {
      "A": "$\\frac{2p}{p^2 + 1}$",
      "B": "$\\frac{p^2 + 1}{p^2 - 1}$",
      "C": "$\\frac{1 - p^2}{1 + p^2}$",
      "D": "$\\frac{p^2 - 1}{p^2 + 1}$",
      "E": "$\\frac{p^2 - 1}{2p}$"
    },
    "answer": "D",
    "explanation": "1. Dari identitas $\\sec^2\\theta - \\tan^2\\theta = 1$, diperoleh $(\\sec\\theta + \\tan\\theta)(\\sec\\theta - \\tan\\theta) = 1$, sehingga:\n$$\\sec\\theta - \\tan\\theta = \\frac{1}{p}$$\n2. Jumlahkan dengan $\\sec\\theta + \\tan\\theta = p$: $2\\sec\\theta = p + \\frac{1}{p} = \\frac{p^2 + 1}{p} \\implies \\cos\\theta = \\frac{2p}{p^2 + 1}$.\n3. Kurangkan kedua persamaan: $2\\tan\\theta = p - \\frac{1}{p} = \\frac{p^2 - 1}{p} \\implies \\tan\\theta = \\frac{p^2 - 1}{2p}$.\n4. Maka $\\sin\\theta = \\tan\\theta \\cdot \\cos\\theta = \\frac{p^2 - 1}{2p} \\cdot \\frac{2p}{p^2 + 1} = \\frac{p^2 - 1}{p^2 + 1}$.\nJawaban: D",
    "hasDiagram": false
  },
  {
    "id": 174,
    "code": "TRG-174",
    "level": "L3",
    "cognitiveTag": "C4 — Menganalisis",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Menentukan Konstanta Identitas Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Menentukan konstanta A dan B agar suatu persamaan pecahan trigonometri berlaku sebagai identitas untuk semua x yang terdefinisi.",
    "question": "Jika kesamaan $\\frac{1 + \\sin x}{1 - \\sin x} + \\frac{1 - \\sin x}{1 + \\sin x} = A\\tan^2 x + B$ berlaku sebagai identitas untuk setiap sudut $x$ dengan $\\cos x \\neq 0$ (dengan $A, B$ konstanta real), maka nilai dari $2A + 3B$ adalah ...",
    "options": {
      "A": "$14$",
      "B": "$10$",
      "C": "$12$",
      "D": "$16$",
      "E": "$18$"
    },
    "answer": "A",
    "explanation": "1. Sederhanakan ruas kiri dengan menyamakan penyebut:\n$$\\frac{(1 + \\sin x)^2 + (1 - \\sin x)^2}{(1 - \\sin x)(1 + \\sin x)} = \\frac{(1 + 2\\sin x + \\sin^2 x) + (1 - 2\\sin x + \\sin^2 x)}{1 - \\sin^2 x} = \\frac{2 + 2\\sin^2 x}{\\cos^2 x}$$\n2. Pisahkan pecahan menjadi dua suku:\n$$\\frac{2}{\\cos^2 x} + \\frac{2\\sin^2 x}{\\cos^2 x} = 2\\sec^2 x + 2\\tan^2 x$$\n3. Substitusikan identitas $\\sec^2 x = 1 + \\tan^2 x$:\n$$2(1 + \\tan^2 x) + 2\\tan^2 x = 4\\tan^2 x + 2$$\n4. Karena berlaku untuk semua $x$, diperoleh $A = 4$ dan $B = 2$, sehingga $2A + 3B = 2(4) + 3(2) = 8 + 6 = 14$.\nJawaban: A",
    "hasDiagram": false
  },
  {
    "id": 175,
    "code": "TRG-175",
    "level": "L3",
    "cognitiveTag": "C4 — Menganalisis",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Eliminasi Parameter Sekan dan Tangen",
    "grade": "Kelas 11",
    "indicator": "Mengeliminasi parameter θ dari sistem kombinasi linear sekan dan tangen untuk mendapatkan ekspresi invarian.",
    "question": "Diketahui hubungan parametrik $x = a\\sec\\theta + b\\tan\\theta$ dan $y = a\\tan\\theta + b\\sec\\theta$ dengan $a, b$ konstanta real. Hasil dari $x^2 - y^2$ yang tidak bergantung pada sudut $\\theta$ adalah ...",
    "options": {
      "A": "$a^2 + b^2$",
      "B": "$b^2 - a^2$",
      "C": "$a^2 - b^2$",
      "D": "$2ab$",
      "E": "$(a - b)^2$"
    },
    "answer": "C",
    "explanation": "1. Kuadratkan masing-masing persamaan:\n   - $x^2 = a^2\\sec^2\\theta + 2ab\\sec\\theta\\tan\\theta + b^2\\tan^2\\theta$\n   - $y^2 = a^2\\tan^2\\theta + 2ab\\sec\\theta\\tan\\theta + b^2\\sec^2\\theta$\n2. Kurangkan $y^2$ dari $x^2$ sehingga suku $2ab\\sec\\theta\\tan\\theta$ saling menghapus:\n$$x^2 - y^2 = a^2(\\sec^2\\theta - \\tan^2\\theta) + b^2(\\tan^2\\theta - \\sec^2\\theta)$$\n3. Menggunakan identitas $\\sec^2\\theta - \\tan^2\\theta = 1$, diperoleh $x^2 - y^2 = a^2(1) + b^2(-1) = a^2 - b^2$.\nJawaban: C",
    "hasDiagram": false
  },
  {
    "id": 176,
    "code": "TRG-176",
    "level": "L3",
    "cognitiveTag": "C4 — Menganalisis",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Penyederhanaan Polinom Trigonometri Berderajat Tinggi",
    "grade": "Kelas 11",
    "indicator": "Menganalisis pola pangkat kubik pada polinom kosinus berderajat tinggi dari syarat sin x + sin² x = 1.",
    "question": "Diketahui sudut $x$ memenuhi persamaan $\\sin x + \\sin^2 x = 1$. Nilai dari $\\cos^{12} x + 3\\cos^{10} x + 3\\cos^8 x + \\cos^6 x + 2\\cos^4 x + 2\\cos^2 x - 1$ adalah ...",
    "options": {
      "A": "$-1$",
      "B": "$0$",
      "C": "$1$",
      "D": "$3$",
      "E": "$2$"
    },
    "answer": "E",
    "explanation": "1. Dari $\\sin x + \\sin^2 x = 1$, diperoleh $\\sin x = 1 - \\sin^2 x = \\cos^2 x$.\n2. Substitusikan $\\sin x = \\cos^2 x$ kembali ke persamaan awal sehingga diperoleh $\\cos^2 x + \\cos^4 x = 1$.\n3. Perhatikan empat suku pertama ekspresi memiliki koefisien binomial $(1, 3, 3, 1)$:\n$$\\cos^{12} x + 3\\cos^{10} x + 3\\cos^8 x + \\cos^6 x = (\\cos^4 x + \\cos^2 x)^3$$\n4. Maka seluruh ekspresi dapat ditulis sebagai:\n$$(\\cos^4 x + \\cos^2 x)^3 + 2(\\cos^4 x + \\cos^2 x) - 1 = 1^3 + 2(1) - 1 = 2$$\nJawaban: E",
    "hasDiagram": false
  },
  {
    "id": 177,
    "code": "TRG-177",
    "level": "L3",
    "cognitiveTag": "C5 — Mengevaluasi",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Evaluasi Kebenaran Identitas Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Mengevaluasi dan mengidentifikasi pernyataan mana saja yang merupakan identitas trigonometri yang valid.",
    "question": "Perhatikan empat kesamaan trigonometri berikut ini (diasumsikan semua fungsi pada masing-masing pernyataan terdefinisi):\n(1) $\\sec^4 x - \\tan^4 x = \\sec^2 x + \\tan^2 x$\n(2) $\\frac{\\sin x}{1 + \\cos x} = \\frac{1 - \\cos x}{\\sin x}$\n(3) $(\\sin x + \\cos x)^2 + (\\sin x - \\cos x)^2 = 2$\n(4) $\\tan^2 x - \\sin^2 x = \\tan^2 x \\cdot \\cos^2 x$\nPernyataan yang merupakan identitas trigonometri yang benar adalah ...",
    "options": {
      "A": "(1), (2), dan (3) saja",
      "B": "(1) dan (3) saja",
      "C": "(2) dan (4) saja",
      "D": "(1), (3), dan (4) saja",
      "E": "(1), (2), (3), dan (4)"
    },
    "answer": "A",
    "explanation": "1. Uji (1): $\\sec^4 x - \\tan^4 x = (\\sec^2 x - \\tan^2 x)(\\sec^2 x + \\tan^2 x) = 1 \\cdot (\\sec^2 x + \\tan^2 x) = \\sec^2 x + \\tan^2 x$. (BENAR)\n2. Uji (2): $\\frac{\\sin x}{1 + \\cos x} \\cdot \\frac{1 - \\cos x}{1 - \\cos x} = \\frac{\\sin x(1 - \\cos x)}{1 - \\cos^2 x} = \\frac{\\sin x(1 - \\cos x)}{\\sin^2 x} = \\frac{1 - \\cos x}{\\sin x}$. (BENAR)\n3. Uji (3): $(\\sin^2 x + 2\\sin x\\cos x + \\cos^2 x) + (\\sin^2 x - 2\\sin x\\cos x + \\cos^2 x) = 2(\\sin^2 x + \\cos^2 x) = 2$. (BENAR)\n4. Uji (4): $\\tan^2 x - \\sin^2 x = \\sin^2 x\\left(\\frac{1}{\\cos^2 x} - 1\\right) = \\sin^2 x\\left(\\frac{1 - \\cos^2 x}{\\cos^2 x}\\right) = \\sin^2 x \\cdot \\tan^2 x \\neq \\tan^2 x \\cdot \\cos^2 x$ (contoh penyangkal $x = 60^\\circ$: ruas kiri $= \\frac{9}{4}$, ruas kanan $= \\frac{3}{4}$). (SALAH)\n5. Jadi, pernyataan yang benar adalah (1), (2), dan (3) saja.\nJawaban: A",
    "hasDiagram": false
  },
  {
    "id": 178,
    "code": "TRG-178",
    "level": "L3",
    "cognitiveTag": "C4 — Menganalisis",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Identitas Kuadrat Kombinasi Linear untuk Menentukan Tangen",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai tan θ dari persamaan a sin θ + b cos θ = √(a² + b²) menggunakan identitas aljabar-trigonometri.",
    "question": "Diketahui sudut $\\theta$ memenuhi persamaan $3\\sin\\theta + 4\\cos\\theta = 5$. Nilai dari $\\tan\\theta$ adalah ...",
    "options": {
      "A": "$\\frac{4}{3}$",
      "B": "$\\frac{3}{5}$",
      "C": "$\\frac{3}{4}$",
      "D": "$\\frac{4}{5}$",
      "E": "$-\\frac{3}{4}$"
    },
    "answer": "C",
    "explanation": "1. Gunakan identitas jumlah dua kuadrat kombinasi linear:\n$$(3\\sin\\theta + 4\\cos\\theta)^2 + (4\\sin\\theta - 3\\cos\\theta)^2 = (9 + 16)\\sin^2\\theta + (16 + 9)\\cos^2\\theta = 25(\\sin^2\\theta + \\cos^2\\theta) = 25$$\n2. Substitusikan $3\\sin\\theta + 4\\cos\\theta = 5$:\n$$5^2 + (4\\sin\\theta - 3\\cos\\theta)^2 = 25 \\implies (4\\sin\\theta - 3\\cos\\theta)^2 = 0$$\n3. Akibatnya $4\\sin\\theta - 3\\cos\\theta = 0 \\implies 4\\sin\\theta = 3\\cos\\theta$.\n4. Karena $\\cos\\theta \\neq 0$ (jika $\\cos\\theta = 0$ maka $3\\sin\\theta = 5$, mustahil), bagi kedua ruas dengan $4\\cos\\theta$: $\\tan\\theta = \\frac{3}{4}$.\nJawaban: C",
    "hasDiagram": false
  },
  {
    "id": 179,
    "code": "TRG-179",
    "level": "L3",
    "cognitiveTag": "C4 — Menganalisis",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Optimasi Ekspresi Tangen dan Kotangen",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai minimum dari ekspresi berbentuk a tan² x + b cot² x + c pada sudut lancip menggunakan kuadrat sempurna dan identitas kebalikan.",
    "question": "Untuk setiap sudut lancip $x$ ($0^\\circ < x < 90^\\circ$), nilai minimum dari ekspresi $E(x) = 4\\tan^2 x + 9\\cot^2 x + 5$ adalah ...",
    "options": {
      "A": "$12$",
      "B": "$17$",
      "C": "$18$",
      "D": "$19$",
      "E": "$25$"
    },
    "answer": "B",
    "explanation": "1. Karena $\\tan x \\cdot \\cot x = 1$, bentuk $4\\tan^2 x + 9\\cot^2 x$ dapat diubah menjadi kuadrat sempurna:\n$$4\\tan^2 x + 9\\cot^2 x = (2\\tan x - 3\\cot x)^2 + 12\\tan x\\cot x = (2\\tan x - 3\\cot x)^2 + 12$$\n2. Maka $E(x) = (2\\tan x - 3\\cot x)^2 + 12 + 5 = (2\\tan x - 3\\cot x)^2 + 17$.\n3. Karena kuadrat bilangan real selalu tak negatif, $(2\\tan x - 3\\cot x)^2 \\ge 0$, sehingga $E(x) \\ge 17$.\n4. Nilai minimum $17$ benar-benar tercapai pada sudut lancip saat $2\\tan x = 3\\cot x \\iff \\tan^2 x = \\frac{3}{2} \\iff \\tan x = \\sqrt{\\frac{3}{2}}$.\nJawaban: B",
    "hasDiagram": false
  },
  {
    "id": 180,
    "code": "TRG-180",
    "level": "L3",
    "cognitiveTag": "C4 — Menganalisis",
    "topicId": 6,
    "topic": "Identitas Trigonometri Dasar & Penyederhanaan Ekspresi",
    "subtopic": "Sintesis Identitas tan x + cot x dan Jumlah Kubus",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai tan³ x + cot³ x dari nilai sin x · cos x melalui sintesis identitas hasil bagi, Pythagoras, dan jumlah kubus.",
    "question": "Diketahui sudut lancip $x$ memenuhi $\\sin x \\cdot \\cos x = \\frac{1}{4}$. Nilai dari $\\tan^3 x + \\cot^3 x$ adalah ...",
    "options": {
      "A": "$48$",
      "B": "$56$",
      "C": "$60$",
      "D": "$52$",
      "E": "$64$"
    },
    "answer": "D",
    "explanation": "1. Tentukan terlebih dahulu nilai $\\tan x + \\cot x$ menggunakan identitas dasar:\n$$\\tan x + \\cot x = \\frac{\\sin x}{\\cos x} + \\frac{\\cos x}{\\sin x} = \\frac{\\sin^2 x + \\cos^2 x}{\\sin x\\cos x} = \\frac{1}{\\sin x\\cos x} = \\frac{1}{\\frac{1}{4}} = 4$$\n2. Gunakan identitas pemfaktoran kubik $a^3 + b^3 = (a + b)^3 - 3ab(a + b)$ dengan $a = \\tan x$, $b = \\cot x$, dan $ab = \\tan x\\cot x = 1$:\n$$\\tan^3 x + \\cot^3 x = (\\tan x + \\cot x)^3 - 3(\\tan x\\cot x)(\\tan x + \\cot x)$$\n3. Substitusikan $\\tan x + \\cot x = 4$:\n$$\\tan^3 x + \\cot^3 x = 4^3 - 3(1)(4) = 64 - 12 = 52$$\nJawaban: D",
    "hasDiagram": false
  }
];
