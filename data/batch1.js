window.TRIG_BANK_BATCHES = window.TRIG_BANK_BATCHES || {};
window.TRIG_BANK_BATCHES.batch1 = [
  {
    "id": 1,
    "code": "TRG-001",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Konversi Derajat ke Radian",
    "grade": "Kelas 10",
    "indicator": "Mengonversi besar sudut dari satuan derajat ke satuan radian dalam bentuk kelipatan pi.",
    "question": "Besar sudut $225^\\circ$ jika dinyatakan dalam satuan radian adalah ....",
    "options": {
      "A": "$\\frac{3}{4}\\pi\\text{ rad}$",
      "B": "$\\frac{4}{3}\\pi\\text{ rad}$",
      "C": "$\\frac{5}{4}\\pi\\text{ rad}$",
      "D": "$\\frac{5}{6}\\pi\\text{ rad}$",
      "E": "$\\frac{7}{4}\\pi\\text{ rad}$"
    },
    "answer": "C",
    "explanation": "Hubungan antara satuan derajat dan radian adalah $180^\\circ = \\pi\\text{ rad}$, sehingga $1^\\circ = \\frac{\\pi}{180}\\text{ rad}$.\n$$225^\\circ = 225 \\times \\frac{\\pi}{180}\\text{ rad}$$\nSederhanakan pembilang dan penyebut dengan membagi keduanya dengan FPB$(225, 180) = 45$:\n$$225^\\circ = \\frac{225 \\div 45}{180 \\div 45}\\pi = \\frac{5}{4}\\pi\\text{ rad}$$\nJadi, jawaban yang benar adalah C.",
    "hasDiagram": false
  },
  {
    "id": 2,
    "code": "TRG-002",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Perbandingan Trigonometri Dasar",
    "grade": "Kelas 10",
    "indicator": "Menentukan nilai sinus dan tangen suatu sudut lancip berdasarkan gambar segitiga siku-siku.",
    "question": "Perhatikan gambar segitiga siku-siku $ABC$ berikut (siku-siku di $B$). Berdasarkan ukuran sisi yang tertera pada gambar, nilai $\\sin\\theta$ dan $\\tan\\theta$ berturut-turut adalah ....",
    "options": {
      "A": "$\\frac{5}{13}$ dan $\\frac{5}{12}$",
      "B": "$\\frac{12}{13}$ dan $\\frac{5}{12}$",
      "C": "$\\frac{5}{13}$ dan $\\frac{12}{5}$",
      "D": "$\\frac{12}{13}$ dan $\\frac{12}{5}$",
      "E": "$\\frac{13}{5}$ dan $\\frac{5}{12}$"
    },
    "answer": "A",
    "explanation": "Pada segitiga siku-siku $ABC$ dengan sudut $\\theta$ di titik $C$:\n- Sisi depan sudut $\\theta$ adalah $AB = 5\\text{ cm}$.\n- Sisi samping sudut $\\theta$ adalah $BC = 12\\text{ cm}$.\n- Sisi miring (hipotenusa) adalah $AC = 13\\text{ cm}$.\nMaka diperoleh:\n$$\\sin\\theta = \\frac{\\text{depan}}{\\text{miring}} = \\frac{AB}{AC} = \\frac{5}{13}$$\n$$\\tan\\theta = \\frac{\\text{depan}}{\\text{samping}} = \\frac{AB}{BC} = \\frac{5}{12}$$\nJadi, jawaban yang benar adalah A.",
    "hasDiagram": true,
    "diagram": {
      "type": "right-triangle",
      "caption": "Segitiga siku-siku ABC dengan sudut θ di C",
      "vertices": ["B", "C", "A"],
      "rightAt": "bottom-left",
      "baseLength": 12,
      "heightLength": 5,
      "labels": {
        "base": "12 cm",
        "height": "5 cm",
        "hypotenuse": "13 cm"
      },
      "angles": {
        "atBaseEnd": "θ"
      }
    }
  },
  {
    "id": 3,
    "code": "TRG-003",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Konversi Radian ke Derajat",
    "grade": "Kelas 10",
    "indicator": "Mengonversi besar sudut dari satuan radian ke satuan derajat.",
    "question": "Besar sudut $\\frac{7}{12}\\pi\\text{ rad}$ jika dinyatakan dalam satuan derajat adalah ....",
    "options": {
      "A": "$75^\\circ$",
      "B": "$84^\\circ$",
      "C": "$95^\\circ$",
      "D": "$100^\\circ$",
      "E": "$105^\\circ$"
    },
    "answer": "E",
    "explanation": "Karena $\\pi\\text{ rad} = 180^\\circ$, substitusikan $\\pi = 180^\\circ$ ke dalam bentuk sudut:\n$$\\frac{7}{12}\\pi\\text{ rad} = \\frac{7}{12} \\times 180^\\circ$$\n$$= 7 \\times 15^\\circ = 105^\\circ$$\nJadi, jawaban yang benar adalah E.",
    "hasDiagram": false
  },
  {
    "id": 4,
    "code": "TRG-004",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Perbandingan Kebalikan (Sekan, Kosekan, Kotangen)",
    "grade": "Kelas 10",
    "indicator": "Menentukan nilai sekan sudut lancip berdasarkan gambar segitiga siku-siku.",
    "question": "Perhatikan gambar segitiga siku-siku $PQR$ yang siku-siku di $Q$ berikut. Nilai dari $\\sec\\alpha$ adalah ....",
    "options": {
      "A": "$\\frac{15}{17}$",
      "B": "$\\frac{17}{15}$",
      "C": "$\\frac{17}{8}$",
      "D": "$\\frac{8}{17}$",
      "E": "$\\frac{15}{8}$"
    },
    "answer": "B",
    "explanation": "Pada segitiga siku-siku $PQR$ dengan sudut $\\alpha$ di titik $R$:\n- Sisi depan sudut $\\alpha$ adalah $PQ = 8\\text{ cm}$.\n- Sisi samping sudut $\\alpha$ adalah $QR = 15\\text{ cm}$.\n- Sisi miring (hipotenusa) adalah $PR = 17\\text{ cm}$.\nKarena $\\sec\\alpha = \\frac{1}{\\cos\\alpha} = \\frac{\\text{miring}}{\\text{samping}}$, maka:\n$$\\sec\\alpha = \\frac{PR}{QR} = \\frac{17}{15}$$\nJadi, jawaban yang benar adalah B.",
    "hasDiagram": true,
    "diagram": {
      "type": "right-triangle",
      "caption": "Segitiga siku-siku PQR dengan siku-siku di Q dan sudut α di R",
      "vertices": ["Q", "P", "R"],
      "rightAt": "bottom-right",
      "baseLength": 8,
      "heightLength": 15,
      "labels": {
        "base": "8 cm",
        "height": "15 cm",
        "hypotenuse": "17 cm"
      },
      "angles": {
        "atTop": "α"
      }
    }
  },
  {
    "id": 5,
    "code": "TRG-005",
    "level": "L1",
    "cognitiveTag": "C1 (Mengingat)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Ukuran Sudut dan Putaran Penuh",
    "grade": "Kelas 10",
    "indicator": "Mengonversi ukuran sudut dari satuan putaran penuh ke satuan derajat.",
    "question": "Besar sudut yang setara dengan $\\frac{3}{8}$ putaran penuh adalah ....",
    "options": {
      "A": "$67{,}5^\\circ$",
      "B": "$108^\\circ$",
      "C": "$120^\\circ$",
      "D": "$135^\\circ$",
      "E": "$150^\\circ$"
    },
    "answer": "D",
    "explanation": "Satu putaran penuh besarnya adalah $360^\\circ$.\n$$\\frac{3}{8}\\text{ putaran} = \\frac{3}{8} \\times 360^\\circ = 3 \\times 45^\\circ = 135^\\circ$$\nJadi, jawaban yang benar adalah D.",
    "hasDiagram": false
  },
  {
    "id": 6,
    "code": "TRG-006",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Perbandingan Trigonometri Sudut Berpenyiku",
    "grade": "Kelas 10",
    "indicator": "Mengidentifikasi kesamaan perbandingan trigonometri dua sudut lancip saling berpenyiku pada segitiga siku-siku.",
    "question": "Perhatikan segitiga siku-siku $KLM$ (siku-siku di $K$) pada gambar berikut. Berdasarkan hubungan dua sudut lancip yang saling berpenyiku ($\\alpha + \\beta = 90^\\circ$), pernyataan yang benar adalah ....",
    "options": {
      "A": "$\\sin\\alpha = \\sin\\beta = \\frac{7}{25}$",
      "B": "$\\sin\\alpha = \\cos\\beta = \\frac{7}{25}$",
      "C": "$\\cos\\alpha = \\cos\\beta = \\frac{24}{25}$",
      "D": "$\\tan\\alpha = \\tan\\beta = \\frac{7}{24}$",
      "E": "$\\sin\\alpha = \\cos\\beta = \\frac{24}{25}$"
    },
    "answer": "B",
    "explanation": "Pada segitiga siku-siku $KLM$ dengan siku-siku di $K$, sisi $KM = 7\\text{ cm}$, $KL = 24\\text{ cm}$, dan sisi miring $LM = 25\\text{ cm}$.\n- Terhadap sudut $\\alpha$ di $L$: sisi depan $= KM = 7\\text{ cm}$, sehingga $\\sin\\alpha = \\frac{7}{25}$.\n- Terhadap sudut $\\beta$ di $M$: sisi samping $= KM = 7\\text{ cm}$, sehingga $\\cos\\beta = \\frac{7}{25}$.\nHal ini sesuai dengan sifat sudut berpenyiku $\\sin\\alpha = \\cos(90^\\circ - \\alpha) = \\cos\\beta = \\frac{7}{25}$.\nJadi, jawaban yang benar adalah B.",
    "hasDiagram": true,
    "diagram": {
      "type": "right-triangle",
      "caption": "Segitiga siku-siku KLM dengan sudut berpenyiku α dan β",
      "vertices": ["K", "L", "M"],
      "rightAt": "top-left",
      "baseLength": 24,
      "heightLength": 7,
      "labels": {
        "base": "24 cm",
        "height": "7 cm",
        "hypotenuse": "25 cm"
      },
      "angles": {
        "atBaseEnd": "α",
        "atTop": "β"
      }
    }
  },
  {
    "id": 7,
    "code": "TRG-007",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Operasi Sudut Derajat, Menit, dan Detik",
    "grade": "Kelas 10",
    "indicator": "Menghitung penjumlahan sudut dalam format derajat-menit-detik dan mengonversinya ke bentuk derajat desimal.",
    "question": "Hasil penjumlahan sudut $46^\\circ 48' 45'' + 28^\\circ 33' 45''$ jika dinyatakan dalam bentuk derajat desimal adalah ....",
    "options": {
      "A": "$74{,}375^\\circ$",
      "B": "$74{,}825^\\circ$",
      "C": "$75{,}225^\\circ$",
      "D": "$75{,}325^\\circ$",
      "E": "$75{,}375^\\circ$"
    },
    "answer": "E",
    "explanation": "Jumlahkan masing-masing satuan dari detik, menit, lalu derajat (ingat $1^\\circ = 60'$ dan $1' = 60''$):\n1. Detik: $45'' + 45'' = 90'' = 1'\\ 30''$.\n2. Menit: $48' + 33' + 1' = 82' = 1^\\circ\\ 22'$.\n3. Derajat: $46^\\circ + 28^\\circ + 1^\\circ = 75^\\circ$.\nDiperoleh hasil $75^\\circ 22' 30''$. Konversi ke derajat desimal:\n$$75^\\circ + \\frac{22}{60}^\\circ + \\frac{30}{3600}^\\circ = 75^\\circ + \\frac{1320 + 30}{3600}^\\circ = 75^\\circ + \\frac{1350}{3600}^\\circ = 75^\\circ + \\frac{3}{8}^\\circ = 75{,}375^\\circ$$\nJadi, jawaban yang benar adalah E.",
    "hasDiagram": false
  },
  {
    "id": 8,
    "code": "TRG-008",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Panjang Busur dan Sudut Pusat dalam Radian",
    "grade": "Kelas 10",
    "indicator": "Menentukan besar sudut pusat juring lingkaran dalam satuan derajat dari panjang busur dan jari-jari yang diketahui pada gambar.",
    "question": "Perhatikan gambar juring lingkaran $OAB$ berikut. Jika panjang jari-jari lingkaran $r = 18\\text{ cm}$ dan panjang busur $\\widehat{AB} = 15\\pi\\text{ cm}$, besar sudut pusat $\\theta$ dalam satuan derajat adalah ....",
    "options": {
      "A": "$120^\\circ$",
      "B": "$135^\\circ$",
      "C": "$150^\\circ$",
      "D": "$160^\\circ$",
      "E": "$216^\\circ$"
    },
    "answer": "C",
    "explanation": "Hubungan panjang busur $s$, jari-jari $r$, dan sudut pusat $\\theta$ (dalam radian) adalah $s = r \\cdot \\theta$.\n$$\\theta = \\frac{s}{r} = \\frac{15\\pi}{18} = \\frac{5}{6}\\pi\\text{ rad}$$\nKonversi ke satuan derajat dengan $\\pi\\text{ rad} = 180^\\circ$:\n$$\\theta = \\frac{5}{6} \\times 180^\\circ = 5 \\times 30^\\circ = 150^\\circ$$\nJadi, jawaban yang benar adalah C.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Juring lingkaran OAB berjari-jari 18 cm dengan panjang busur 15π cm",
      "points": [
        { "id": "O", "x": 0, "y": 0, "label": "O", "labelOffset": [0, -14], "dot": true },
        { "id": "A", "x": 4, "y": 0, "label": "A", "labelOffset": [12, 4], "dot": true },
        { "id": "B", "x": -3.464, "y": 2, "label": "B", "labelOffset": [-14, 6], "dot": true }
      ],
      "arcs": [
        { "center": "O", "radius": 4, "startDeg": 0, "endDeg": 150, "fill": "rgba(99,102,241,0.14)", "stroke": "#4f46e5", "sector": true }
      ],
      "segments": [
        { "from": "O", "to": "A", "label": "r = 18 cm", "labelOffset": [0, 14], "color": "indigo" },
        { "from": "O", "to": "B", "label": "r = 18 cm", "labelOffset": [-14, 10], "color": "indigo" }
      ],
      "angles": [
        { "vertex": "O", "from": "A", "to": "B", "label": "θ", "radius": 1.0, "color": "rose" }
      ],
      "texts": [
        { "x": 0.9, "y": 4.35, "text": "s = 15π cm", "color": "indigo", "size": 13, "bold": true }
      ]
    }
  },
  {
    "id": 9,
    "code": "TRG-009",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Aplikasi Putaran Roda dan Ukuran Radian",
    "grade": "Kelas 10",
    "indicator": "Menghitung besar perpindahan sudut dalam radian dari gerak putaran roda pada selang waktu tertentu.",
    "question": "Sebuah roda sepeda berjari-jari $35\\text{ cm}$ berputar konstan dengan kecepatan sudut $45$ putaran per menit. Besar sudut yang ditempuh oleh sebuah titik pada tepi roda selama $8$ detik dalam satuan radian adalah ....",
    "options": {
      "A": "$12\\pi\\text{ rad}$",
      "B": "$6\\pi\\text{ rad}$",
      "C": "$9\\pi\\text{ rad}$",
      "D": "$15\\pi\\text{ rad}$",
      "E": "$24\\pi\\text{ rad}$"
    },
    "answer": "A",
    "explanation": "Ubah kecepatan putaran ke satuan putaran per detik:\n$$f = \\frac{45\\text{ putaran}}{60\\text{ detik}} = \\frac{3}{4}\\text{ putaran/detik}$$\nBanyak putaran yang ditempuh selama $t = 8$ detik adalah:\n$$n = \\frac{3}{4} \\times 8 = 6\\text{ putaran}$$\nKarena $1$ putaran penuh sama dengan $2\\pi\\text{ rad}$, maka besar sudut yang ditempuh adalah:\n$$\\theta = 6 \\times 2\\pi = 12\\pi\\text{ rad}$$\nJadi, jawaban yang benar adalah A.",
    "hasDiagram": false
  },
  {
    "id": 10,
    "code": "TRG-010",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Teorema Pythagoras dan Bentuk Akar",
    "grade": "Kelas 10",
    "indicator": "Menentukan nilai operasi perbandingan trigonometri dari segitiga siku-siku yang salah satu sisinya berbentuk akar.",
    "question": "Perhatikan gambar segitiga siku-siku $ABC$ dengan siku-siku di $C$ berikut. Jika $BC = 6\\text{ cm}$ dan $AB = 9\\text{ cm}$, maka nilai dari $\\tan\\theta + \\cos\\theta$ adalah ....",
    "options": {
      "A": "$\\frac{7\\sqrt{5}}{15}$",
      "B": "$\\frac{8\\sqrt{5}}{15}$",
      "C": "$\\frac{3\\sqrt{5}}{5}$",
      "D": "$\\frac{11\\sqrt{5}}{15}$",
      "E": "$\\frac{13\\sqrt{5}}{15}$"
    },
    "answer": "D",
    "explanation": "Tentukan panjang sisi $AC$ menggunakan Teorema Pythagoras pada $\\triangle ABC$ siku-siku di $C$:\n$$AC = \\sqrt{AB^2 - BC^2} = \\sqrt{9^2 - 6^2} = \\sqrt{81 - 36} = \\sqrt{45} = 3\\sqrt{5}\\text{ cm}$$\nTerhadap sudut $\\theta$ di titik $A$, sisi depan $= BC = 6\\text{ cm}$, sisi samping $= AC = 3\\sqrt{5}\\text{ cm}$, dan sisi miring $= AB = 9\\text{ cm}$.\n$$\\tan\\theta = \\frac{6}{3\\sqrt{5}} = \\frac{2}{\\sqrt{5}} = \\frac{2\\sqrt{5}}{5}, \\qquad \\cos\\theta = \\frac{3\\sqrt{5}}{9} = \\frac{\\sqrt{5}}{3}$$\nJumlahkan keduanya dengan menyamakan penyebut:\n$$\\tan\\theta + \\cos\\theta = \\frac{2\\sqrt{5}}{5} + \\frac{\\sqrt{5}}{3} = \\frac{6\\sqrt{5} + 5\\sqrt{5}}{15} = \\frac{11\\sqrt{5}}{15}$$\nJadi, jawaban yang benar adalah D.",
    "hasDiagram": true,
    "diagram": {
      "type": "right-triangle",
      "caption": "Segitiga siku-siku ABC dengan BC = 6 cm, AB = 9 cm, dan sudut θ di A",
      "vertices": ["C", "A", "B"],
      "rightAt": "bottom-left",
      "baseLength": 6.71,
      "heightLength": 6,
      "labels": {
        "height": "6 cm",
        "hypotenuse": "9 cm"
      },
      "angles": {
        "atBaseEnd": "θ"
      }
    }
  },
  {
    "id": 11,
    "code": "TRG-011",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Hubungan Enam Perbandingan Trigonometri",
    "grade": "Kelas 10",
    "indicator": "Menghitung nilai suatu ekspresi trigonometri apabila salah satu perbandingan trigonometri sudut lancip diketahui.",
    "question": "Diketahui $\\alpha$ adalah sudut lancip dengan $\\cos\\alpha = \\frac{5}{13}$. Nilai dari $\\frac{\\sec\\alpha + \\tan\\alpha}{\\csc\\alpha}$ adalah ....",
    "options": {
      "A": "$\\frac{60}{13}$",
      "B": "$\\frac{65}{12}$",
      "C": "$\\frac{12}{13}$",
      "D": "$\\frac{25}{13}$",
      "E": "$\\frac{13}{60}$"
    },
    "answer": "A",
    "explanation": "Dari $\\cos\\alpha = \\frac{5}{13} = \\frac{\\text{samping}}{\\text{miring}}$, diperoleh sisi samping $= 5$ dan sisi miring $= 13$.\nDengan Teorema Pythagoras, panjang sisi depan adalah:\n$$\\text{depan} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12$$\nDiperoleh $\\sec\\alpha = \\frac{13}{5}$, $\\tan\\alpha = \\frac{12}{5}$, dan $\\csc\\alpha = \\frac{13}{12}$.\nSubstitusikan ke ekspresi yang ditanyakan:\n$$\\frac{\\sec\\alpha + \\tan\\alpha}{\\csc\\alpha} = \\frac{\\frac{13}{5} + \\frac{12}{5}}{\\frac{13}{12}} = \\frac{\\frac{25}{5}}{\\frac{13}{12}} = 5 \\times \\frac{12}{13} = \\frac{60}{13}$$\nJadi, jawaban yang benar adalah A.",
    "hasDiagram": false
  },
  {
    "id": 12,
    "code": "TRG-012",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Ekspresi Homogen Sinus dan Kosinus",
    "grade": "Kelas 10",
    "indicator": "Menentukan nilai pecahan aljabar yang memuat sinus dan kosinus dari nilai tangen yang diketahui.",
    "question": "Jika $\\theta$ adalah sudut lancip dan diketahui $\\tan\\theta = \\frac{3}{4}$, maka nilai dari $\\frac{2\\sin\\theta + 3\\cos\\theta}{4\\sin\\theta - \\cos\\theta}$ adalah ....",
    "options": {
      "A": "$\\frac{3}{4}$",
      "B": "$\\frac{7}{4}$",
      "C": "$2$",
      "D": "$\\frac{9}{4}$",
      "E": "$\\frac{11}{4}$"
    },
    "answer": "D",
    "explanation": "Bagi pembilang dan penyebut dengan $\\cos\\theta$ (karena $\\theta$ lancip, $\\cos\\theta \\neq 0$):\n$$\\frac{2\\sin\\theta + 3\\cos\\theta}{4\\sin\\theta - \\cos\\theta} = \\frac{2\\tan\\theta + 3}{4\\tan\\theta - 1}$$\nSubstitusikan $\\tan\\theta = \\frac{3}{4}$:\n$$= \\frac{2\\left(\\frac{3}{4}\\right) + 3}{4\\left(\\frac{3}{4}\\right) - 1} = \\frac{\\frac{3}{2} + 3}{3 - 1} = \\frac{\\frac{9}{2}}{2} = \\frac{9}{4}$$\n(Hasil yang sama diperoleh jika memakai tripel Pythagoras $3$-$4$-$5$ dengan $\\sin\\theta = \\frac{3}{5}$ dan $\\cos\\theta = \\frac{4}{5}$.)\nJadi, jawaban yang benar adalah D.",
    "hasDiagram": false
  },
  {
    "id": 13,
    "code": "TRG-013",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Segitiga Siku-Siku Bertumpuk",
    "grade": "Kelas 10",
    "indicator": "Menentukan nilai perbandingan trigonometri pada konfigurasi dua segitiga siku-siku yang bersekutu satu sisi.",
    "question": "Perhatikan gambar segitiga siku-siku $ABC$ dengan titik $D$ terletak pada sisi $BC$ berikut. Diketahui $AD = 13\\text{ cm}$, $BD = 5\\text{ cm}$, dan $DC = 11\\text{ cm}$. Nilai dari $\\sin\\alpha + \\cos\\alpha$ adalah ....",
    "options": {
      "A": "$\\frac{6}{5}$",
      "B": "$\\frac{7}{5}$",
      "C": "$\\frac{8}{5}$",
      "D": "$\\frac{17}{13}$",
      "E": "$\\frac{23}{20}$"
    },
    "answer": "B",
    "explanation": "1. Pada $\\triangle ABD$ siku-siku di $B$, cari tinggi $AB$:\n$$AB = \\sqrt{AD^2 - BD^2} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\text{ cm}$$\n2. Panjang alas keseluruhan adalah $BC = BD + DC = 5 + 11 = 16\\text{ cm}$.\n3. Pada $\\triangle ABC$ siku-siku di $B$, cari sisi miring $AC$:\n$$AC = \\sqrt{AB^2 + BC^2} = \\sqrt{12^2 + 16^2} = \\sqrt{144 + 256} = \\sqrt{400} = 20\\text{ cm}$$\n4. Maka diperoleh $\\sin\\alpha = \\frac{AB}{AC} = \\frac{12}{20} = \\frac{3}{5}$ dan $\\cos\\alpha = \\frac{BC}{AC} = \\frac{16}{20} = \\frac{4}{5}$.\n5. Sehingga $\\sin\\alpha + \\cos\\alpha = \\frac{3}{5} + \\frac{4}{5} = \\frac{7}{5}$.\nJadi, jawaban yang benar adalah B.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Segitiga siku-siku ABC dengan titik D pada BC dan sudut α di C",
      "points": [
        { "id": "B", "x": 0, "y": 0, "label": "B", "labelOffset": [-12, 12], "dot": true },
        { "id": "A", "x": 0, "y": 4.8, "label": "A", "labelOffset": [-12, -8], "dot": true },
        { "id": "D", "x": 2, "y": 0, "label": "D", "labelOffset": [0, 16], "dot": true },
        { "id": "C", "x": 6.4, "y": 0, "label": "C", "labelOffset": [12, 12], "dot": true }
      ],
      "polygons": [
        { "points": ["B", "D", "A"], "fill": "rgba(99,102,241,0.10)", "stroke": "#4f46e5" },
        { "points": ["D", "C", "A"], "fill": "rgba(20,184,166,0.08)", "stroke": "#0d9488" }
      ],
      "segments": [
        { "from": "B", "to": "A", "color": "indigo" },
        { "from": "B", "to": "D", "label": "5 cm", "labelOffset": [0, 14], "color": "indigo" },
        { "from": "D", "to": "C", "label": "11 cm", "labelOffset": [0, 14], "color": "teal" },
        { "from": "A", "to": "D", "label": "13 cm", "labelOffset": [16, -4], "color": "indigo" },
        { "from": "A", "to": "C", "color": "teal" }
      ],
      "angles": [
        { "vertex": "B", "from": "D", "to": "A", "rightAngle": true, "color": "slate" },
        { "vertex": "C", "from": "A", "to": "D", "label": "α", "radius": 1.1, "color": "rose" }
      ]
    }
  },
  {
    "id": 14,
    "code": "TRG-014",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Sudut Antara Jarum Jam dalam Radian",
    "grade": "Kelas 10",
    "indicator": "Menghitung besar sudut terkecil yang dibentuk jarum jam analog dan menyatakannya dalam satuan radian.",
    "question": "Besar sudut terkecil yang dibentuk oleh jarum pendek (jam) dan jarum panjang (menit) pada sebuah jam dinding analog tepat pada pukul $04.20$ jika dinyatakan dalam satuan radian adalah ....",
    "options": {
      "A": "$0\\text{ rad}$",
      "B": "$\\frac{\\pi}{36}\\text{ rad}$",
      "C": "$\\frac{\\pi}{12}\\text{ rad}$",
      "D": "$\\frac{\\pi}{9}\\text{ rad}$",
      "E": "$\\frac{\\pi}{18}\\text{ rad}$"
    },
    "answer": "E",
    "explanation": "Hitung posisi masing-masing jarum terhadap angka $12$:\n- Jarum menit pada menit ke-$20$: $20 \\times 6^\\circ = 120^\\circ$.\n- Jarum jam pada pukul $04.20$: $4 \\times 30^\\circ + 20 \\times 0{,}5^\\circ = 120^\\circ + 10^\\circ = 130^\\circ$.\nSelisih sudut terkecil antara kedua jarum adalah:\n$$\\theta = |130^\\circ - 120^\\circ| = 10^\\circ$$\nKonversi ke satuan radian:\n$$10^\\circ = 10 \\times \\frac{\\pi}{180}\\text{ rad} = \\frac{\\pi}{18}\\text{ rad}$$\nJadi, jawaban yang benar adalah E.",
    "hasDiagram": false
  },
  {
    "id": 15,
    "code": "TRG-015",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Garis Tinggi ke Hipotenusa Segitiga Siku-Siku",
    "grade": "Kelas 10",
    "indicator": "Menentukan panjang garis tinggi ke sisi miring dan nilai kosinus sudut pada segitiga bagian dalam.",
    "question": "Perhatikan segitiga siku-siku $ABC$ (siku-siku di $C$) dengan garis tinggi $CD$ ke sisi miring $AB$ pada gambar berikut. Jika $AC = 15\\text{ cm}$ dan $BC = 20\\text{ cm}$, maka panjang garis tinggi $CD$ dan nilai $\\cos\\angle ACD$ berturut-turut adalah ....",
    "options": {
      "A": "$10\\text{ cm}$ dan $\\frac{3}{5}$",
      "B": "$12\\text{ cm}$ dan $\\frac{3}{5}$",
      "C": "$12\\text{ cm}$ dan $\\frac{4}{5}$",
      "D": "$16\\text{ cm}$ dan $\\frac{4}{5}$",
      "E": "$16\\text{ cm}$ dan $\\frac{3}{5}$"
    },
    "answer": "C",
    "explanation": "1. Cari panjang hipotenusa $AB$ dengan Teorema Pythagoras:\n$$AB = \\sqrt{AC^2 + BC^2} = \\sqrt{15^2 + 20^2} = \\sqrt{625} = 25\\text{ cm}$$\n2. Gunakan kesamaan luas $\\triangle ABC$ untuk menentukan $CD$:\n$$\\frac{1}{2} \\cdot AB \\cdot CD = \\frac{1}{2} \\cdot AC \\cdot BC \\implies CD = \\frac{15 \\times 20}{25} = 12\\text{ cm}$$\n3. Pada $\\triangle ACD$ yang siku-siku di $D$, sisi samping $\\angle ACD$ adalah $CD = 12\\text{ cm}$ dan sisi miringnya adalah $AC = 15\\text{ cm}$:\n$$\\cos\\angle ACD = \\frac{CD}{AC} = \\frac{12}{15} = \\frac{4}{5}$$\n(Catatan: juga berlaku $\\angle ACD = \\beta$, sehingga $\\cos\\angle ACD = \\cos\\beta = \\frac{20}{25} = \\frac{4}{5}$.)\nJadi, jawaban yang benar adalah C.",
    "hasDiagram": true,
    "diagram": {
      "type": "right-triangle",
      "caption": "Segitiga siku-siku ABC dengan garis tinggi CD ke hipotenusa AB",
      "vertices": ["C", "B", "A"],
      "rightAt": "bottom-left",
      "baseLength": 20,
      "heightLength": 15,
      "labels": {
        "base": "20 cm",
        "height": "15 cm",
        "hypotenuse": "AB"
      },
      "angles": {
        "atBaseEnd": "β"
      },
      "altitude": {
        "footLabel": "D",
        "lengthLabel": "CD"
      }
    }
  }
  ,
  {
    "id": 16,
    "code": "TRG-016",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Perbandingan Trigonometri Sudut Berpenyiku",
    "grade": "Kelas 10",
    "indicator": "Menghitung nilai operasi perbandingan trigonometri sudut penyiku dari kosekan sudut yang diketahui.",
    "question": "Diketahui $\\alpha$ dan $\\beta$ adalah dua sudut lancip yang saling berpenyiku ($\\alpha + \\beta = 90^\\circ$). Jika $\\csc\\alpha = \\frac{17}{8}$, maka nilai dari $\\tan\\beta + \\sec\\beta$ adalah ....",
    "options": {
      "A": "$\\frac{1}{4}$",
      "B": "$\\frac{5}{3}$",
      "C": "$2$",
      "D": "$4$",
      "E": "$\\frac{17}{4}$"
    },
    "answer": "D",
    "explanation": "Dari $\\csc\\alpha = \\frac{17}{8}$, diperoleh $\\sin\\alpha = \\frac{8}{17}$.\nDengan tripel Pythagoras $(8, 15, 17)$, diperoleh $\\cos\\alpha = \\frac{15}{17}$.\nKarena $\\alpha + \\beta = 90^\\circ$, berlaku sifat sudut berpenyiku:\n$$\\sin\\beta = \\cos\\alpha = \\frac{15}{17}, \\qquad \\cos\\beta = \\sin\\alpha = \\frac{8}{17}$$\nMaka:\n$$\\tan\\beta = \\frac{\\sin\\beta}{\\cos\\beta} = \\frac{15}{8}, \\qquad \\sec\\beta = \\frac{1}{\\cos\\beta} = \\frac{17}{8}$$\nSehingga:\n$$\\tan\\beta + \\sec\\beta = \\frac{15}{8} + \\frac{17}{8} = \\frac{32}{8} = 4$$\nJadi, jawaban yang benar adalah D.",
    "hasDiagram": false
  },
  {
    "id": 17,
    "code": "TRG-017",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Perbandingan Trigonometri dalam Parameter Aljabar",
    "grade": "Kelas 10",
    "indicator": "Menentukan nilai tangen sudut lancip dalam bentuk aljabar jika nilai sinusnya dinyatakan dalam parameter.",
    "question": "Diketahui $\\theta$ adalah sudut lancip dengan $\\sin\\theta = \\frac{2p}{p^2 + 1}$ untuk $p > 1$. Nilai $\\tan\\theta$ dinyatakan dalam $p$ adalah ....",
    "options": {
      "A": "$\\frac{p^2 - 1}{p^2 + 1}$",
      "B": "$\\frac{2p}{p^2 - 1}$",
      "C": "$\\frac{p^2 - 1}{2p}$",
      "D": "$\\frac{p^2 + 1}{p^2 - 1}$",
      "E": "$\\frac{2p}{\\sqrt{p^2 - 1}}$"
    },
    "answer": "B",
    "explanation": "Misalkan pada segitiga siku-siku dengan sudut $\\theta$, panjang sisi depan $= 2p$ dan sisi miring $= p^2 + 1$.\nCari panjang sisi samping menggunakan Teorema Pythagoras:\n$$\\text{samping} = \\sqrt{(p^2 + 1)^2 - (2p)^2} = \\sqrt{p^4 + 2p^2 + 1 - 4p^2}$$\n$$= \\sqrt{p^4 - 2p^2 + 1} = \\sqrt{(p^2 - 1)^2} = p^2 - 1 \\quad (\\text{karena } p > 1 \\implies p^2 - 1 > 0)$$\nMaka nilai $\\tan\\theta$ adalah:\n$$\\tan\\theta = \\frac{\\text{depan}}{\\text{samping}} = \\frac{2p}{p^2 - 1}$$\nJadi, jawaban yang benar adalah B.",
    "hasDiagram": false
  },
  {
    "id": 18,
    "code": "TRG-018",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Perbandingan Trigonometri pada Persegi Panjang",
    "grade": "Kelas 10",
    "indicator": "Menghitung hasil kali perbandingan trigonometri dua sudut yang terbentuk di dalam sebuah persegi panjang.",
    "question": "Perhatikan persegi panjang $PQRS$ dengan titik $T$ terletak pada sisi $SR$ seperti pada gambar berikut. Diketahui $PS = 8\\text{ cm}$, $ST = 6\\text{ cm}$, dan $TR = 15\\text{ cm}$. Nilai dari $\\sin\\alpha \\cdot \\cos\\beta$ adalah ....",
    "options": {
      "A": "$\\frac{12}{17}$",
      "B": "$\\frac{9}{17}$",
      "C": "$\\frac{32}{85}$",
      "D": "$\\frac{24}{85}$",
      "E": "$\\frac{15}{17}$"
    },
    "answer": "A",
    "explanation": "Karena $PQRS$ persegi panjang, maka $QR = PS = 8\\text{ cm}$ dan $\\angle S = \\angle R = 90^\\circ$.\n1. Pada $\\triangle PST$ siku-siku di $S$:\n$$PT = \\sqrt{PS^2 + ST^2} = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10\\text{ cm}$$\n$$\\sin\\alpha = \\frac{PS}{PT} = \\frac{8}{10} = \\frac{4}{5}$$\n2. Pada $\\triangle QRT$ siku-siku di $R$:\n$$QT = \\sqrt{QR^2 + TR^2} = \\sqrt{8^2 + 15^2} = \\sqrt{289} = 17\\text{ cm}$$\n$$\\cos\\beta = \\frac{TR}{QT} = \\frac{15}{17}$$\n3. Maka hasil kalinya adalah:\n$$\\sin\\alpha \\cdot \\cos\\beta = \\frac{4}{5} \\times \\frac{15}{17} = \\frac{12}{17}$$\nJadi, jawaban yang benar adalah A.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Persegi panjang PQRS dengan titik T pada SR serta sudut α dan β",
      "points": [
        { "id": "P", "x": 0, "y": 0, "label": "P", "labelOffset": [-12, 12], "dot": true },
        { "id": "Q", "x": 6.3, "y": 0, "label": "Q", "labelOffset": [12, 12], "dot": true },
        { "id": "R", "x": 6.3, "y": 2.4, "label": "R", "labelOffset": [12, -10], "dot": true },
        { "id": "S", "x": 0, "y": 2.4, "label": "S", "labelOffset": [-12, -10], "dot": true },
        { "id": "T", "x": 1.8, "y": 2.4, "label": "T", "labelOffset": [0, -14], "dot": true }
      ],
      "polygons": [
        { "points": ["P", "S", "T"], "fill": "rgba(99,102,241,0.12)", "stroke": "#4f46e5" },
        { "points": ["Q", "T", "R"], "fill": "rgba(20,184,166,0.12)", "stroke": "#0d9488" }
      ],
      "segments": [
        { "from": "P", "to": "Q", "color": "slate" },
        { "from": "Q", "to": "R", "color": "teal" },
        { "from": "P", "to": "S", "label": "8 cm", "labelOffset": [-22, 0], "color": "indigo" },
        { "from": "S", "to": "T", "label": "6 cm", "labelOffset": [0, -14], "color": "indigo" },
        { "from": "T", "to": "R", "label": "15 cm", "labelOffset": [0, -14], "color": "teal" },
        { "from": "P", "to": "T", "color": "indigo" },
        { "from": "Q", "to": "T", "color": "teal" }
      ],
      "angles": [
        { "vertex": "S", "from": "P", "to": "T", "rightAngle": true, "color": "slate" },
        { "vertex": "R", "from": "T", "to": "Q", "rightAngle": true, "color": "slate" },
        { "vertex": "T", "from": "S", "to": "P", "label": "α", "radius": 0.75, "color": "indigo" },
        { "vertex": "T", "from": "Q", "to": "R", "label": "β", "radius": 1.0, "color": "rose" }
      ]
    }
  },
  {
    "id": 19,
    "code": "TRG-019",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Perbandingan Trigonometri pada Belah Ketupat",
    "grade": "Kelas 10",
    "indicator": "Menentukan nilai kotangen sudut yang dibentuk diagonal dan sisi belah ketupat.",
    "question": "Sebuah belah ketupat $ABCD$ memiliki keliling $52\\text{ cm}$ dan panjang diagonal $AC = 10\\text{ cm}$. Jika $\\theta = \\angle ABD$, maka nilai dari $\\cot\\theta$ adalah ....",
    "options": {
      "A": "$\\frac{5}{13}$",
      "B": "$\\frac{12}{13}$",
      "C": "$\\frac{5}{12}$",
      "D": "$\\frac{13}{5}$",
      "E": "$\\frac{12}{5}$"
    },
    "answer": "E",
    "explanation": "1. Panjang setiap sisi belah ketupat adalah $AB = \\frac{52}{4} = 13\\text{ cm}$.\n2. Misalkan diagonal $AC$ dan $BD$ berpotongan tegak lurus di titik $O$. Maka $AO = \\frac{1}{2}AC = 5\\text{ cm}$.\n3. Pada $\\triangle AOB$ siku-siku di $O$:\n$$BO = \\sqrt{AB^2 - AO^2} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = 12\\text{ cm}$$\n4. Karena $\\theta = \\angle ABD = \\angle ABO$, sisi depan $\\theta$ adalah $AO = 5\\text{ cm}$ dan sisi samping $\\theta$ adalah $BO = 12\\text{ cm}$.\n$$\\cot\\theta = \\frac{\\text{samping}}{\\text{depan}} = \\frac{BO}{AO} = \\frac{12}{5}$$\nJadi, jawaban yang benar adalah E.",
    "hasDiagram": false
  },
  {
    "id": 20,
    "code": "TRG-020",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Perbandingan Trigonometri pada Trapesium Siku-Siku",
    "grade": "Kelas 10",
    "indicator": "Menghitung selisih kosekan dan kotangen sudut lancip pada sebuah trapesium siku-siku.",
    "question": "Perhatikan trapesium siku-siku $ABCD$ (siku-siku di $A$ dan $D$) pada gambar berikut. Jika $AB = 22\\text{ cm}$, $DC = 10\\text{ cm}$, dan $AD = 9\\text{ cm}$, maka nilai dari $\\csc\\theta - \\cot\\theta$ adalah ....",
    "options": {
      "A": "$\\frac{1}{5}$",
      "B": "$\\frac{1}{4}$",
      "C": "$\\frac{1}{3}$",
      "D": "$\\frac{2}{3}$",
      "E": "$\\frac{4}{3}$"
    },
    "answer": "C",
    "explanation": "Tarik garis tinggi dari titik $C$ tegak lurus terhadap sisi $AB$ di titik $E$, sehingga $AE = DC = 10\\text{ cm}$ dan $CE = AD = 9\\text{ cm}$.\n1. Panjang $EB = AB - AE = 22 - 10 = 12\\text{ cm}$.\n2. Pada $\\triangle CEB$ siku-siku di $E$:\n$$BC = \\sqrt{CE^2 + EB^2} = \\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} = 15\\text{ cm}$$\n3. Terhadap sudut $\\theta$ di titik $B$, diperoleh:\n$$\\csc\\theta = \\frac{BC}{CE} = \\frac{15}{9} = \\frac{5}{3}, \\qquad \\cot\\theta = \\frac{EB}{CE} = \\frac{12}{9} = \\frac{4}{3}$$\n4. Maka $\\csc\\theta - \\cot\\theta = \\frac{5}{3} - \\frac{4}{3} = \\frac{1}{3}$.\nJadi, jawaban yang benar adalah C.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Trapesium siku-siku ABCD dengan AB = 22 cm, DC = 10 cm, dan AD = 9 cm",
      "points": [
        { "id": "A", "x": 0, "y": 0, "label": "A", "labelOffset": [-12, 12], "dot": true },
        { "id": "B", "x": 5.5, "y": 0, "label": "B", "labelOffset": [12, 12], "dot": true },
        { "id": "C", "x": 2.5, "y": 2.25, "label": "C", "labelOffset": [12, -10], "dot": true },
        { "id": "D", "x": 0, "y": 2.25, "label": "D", "labelOffset": [-12, -10], "dot": true }
      ],
      "polygons": [
        { "points": ["A", "B", "C", "D"], "fill": "rgba(99,102,241,0.10)", "stroke": "#4f46e5" }
      ],
      "segments": [
        { "from": "A", "to": "B", "label": "22 cm", "labelOffset": [0, 16], "color": "indigo" },
        { "from": "D", "to": "C", "label": "10 cm", "labelOffset": [0, -14], "color": "indigo" },
        { "from": "A", "to": "D", "label": "9 cm", "labelOffset": [-22, 0], "color": "indigo" },
        { "from": "B", "to": "C", "color": "indigo" }
      ],
      "angles": [
        { "vertex": "A", "from": "B", "to": "D", "rightAngle": true, "color": "slate" },
        { "vertex": "D", "from": "A", "to": "C", "rightAngle": true, "color": "slate" },
        { "vertex": "B", "from": "C", "to": "A", "label": "θ", "radius": 0.9, "color": "rose" }
      ]
    }
  },
  {
    "id": 21,
    "code": "TRG-021",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Aplikasi Kontekstual Segitiga Siku-Siku",
    "grade": "Kelas 10",
    "indicator": "Menghitung jarak horizontal pada masalah tangga bersandar menggunakan perbandingan trigonometri.",
    "question": "Sebuah tangga sepanjang $6{,}5\\text{ m}$ disandarkan pada dinding rumah yang tegak lurus terhadap lantai datar. Jika nilai tangen sudut yang dibentuk tangga terhadap lantai adalah $\\frac{12}{5}$, maka jarak kaki tangga ke dinding adalah ....",
    "options": {
      "A": "$6{,}0\\text{ m}$",
      "B": "$5{,}0\\text{ m}$",
      "C": "$3{,}9\\text{ m}$",
      "D": "$3{,}25\\text{ m}$",
      "E": "$2{,}5\\text{ m}$"
    },
    "answer": "E",
    "explanation": "Misalkan $\\theta$ adalah sudut antara tangga dan lantai. Diketahui $\\tan\\theta = \\frac{\\text{depan}}{\\text{samping}} = \\frac{12}{5}$.\nDengan tripel Pythagoras $(5, 12, 13)$, diperoleh perbandingan sisi miring $= 13$, sehingga:\n$$\\cos\\theta = \\frac{\\text{samping}}{\\text{miring}} = \\frac{5}{13}$$\nJarak kaki tangga ke dinding ($x$) adalah sisi samping sudut $\\theta$:\n$$x = \\text{panjang tangga} \\times \\cos\\theta = 6{,}5 \\times \\frac{5}{13} = 0{,}5 \\times 5 = 2{,}5\\text{ m}$$\nJadi, jawaban yang benar adalah E.",
    "hasDiagram": false
  },
  {
    "id": 22,
    "code": "TRG-022",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Penalaran Keliling dan Luas Segitiga Siku-Siku",
    "grade": "Kelas 10",
    "indicator": "Menentukan luas segitiga siku-siku apabila diketahui keliling dan nilai sinus salah satu sudut lancipnya.",
    "question": "Diketahui sebuah segitiga siku-siku $ABC$ (siku-siku di $C$) memiliki keliling $60\\text{ cm}$. Jika $\\sin A = \\frac{8}{17}$, maka luas segitiga $ABC$ adalah ....",
    "options": {
      "A": "$60\\text{ cm}^2$",
      "B": "$90\\text{ cm}^2$",
      "C": "$135\\text{ cm}^2$",
      "D": "$150\\text{ cm}^2$",
      "E": "$270\\text{ cm}^2$"
    },
    "answer": "C",
    "explanation": "Karena $\\sin A = \\frac{BC}{AB} = \\frac{8}{17}$, misalkan $BC = 8k$ dan $AB = 17k$ dengan $k > 0$.\nDengan Teorema Pythagoras, panjang sisi $AC$ adalah:\n$$AC = \\sqrt{(17k)^2 - (8k)^2} = \\sqrt{289k^2 - 64k^2} = \\sqrt{225k^2} = 15k$$\nGunakan informasi keliling segitiga $ABC = 60\\text{ cm}$:\n$$8k + 15k + 17k = 60 \\implies 40k = 60 \\implies k = \\frac{3}{2}$$\nMaka luas segitiga $ABC$ adalah:\n$$L = \\frac{1}{2} \\cdot BC \\cdot AC = \\frac{1}{2}(8k)(15k) = 60k^2 = 60 \\left(\\frac{3}{2}\\right)^2 = 60 \\times \\frac{9}{4} = 135\\text{ cm}^2$$\nJadi, jawaban yang benar adalah C.",
    "hasDiagram": false
  },
  {
    "id": 23,
    "code": "TRG-023",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Proyeksi Sisi dan Garis Tinggi Segitiga Siku-Siku",
    "grade": "Kelas 10",
    "indicator": "Menganalisis perbandingan proyeksi ruas hipotenusa oleh garis tinggi untuk menentukan nilai perbandingan trigonometri sudut lancip.",
    "question": "Perhatikan segitiga siku-siku $ABC$ (siku-siku di $C$) dengan garis tinggi $CD$ ke hipotenusa $AB$ pada gambar berikut. Jika perbandingan panjang ruas $AD : DB = 9 : 16$, maka nilai dari $\\sec\\alpha + \\tan\\alpha$ adalah ....",
    "options": {
      "A": "$2$",
      "B": "$\\frac{25}{12}$",
      "C": "$\\frac{7}{3}$",
      "D": "$3$",
      "E": "$\\frac{10}{3}$"
    },
    "answer": "D",
    "explanation": "Misalkan $AD = 9k$ dan $DB = 16k$ ($k > 0$), sehingga $AB = AD + DB = 25k$.\n1. Pada segitiga siku-siku dengan garis tinggi $CD$ ke hipotenusa, berlaku dalil garis tinggi:\n$$CD^2 = AD \\cdot DB = (9k)(16k) = 144k^2 \\implies CD = 12k$$\n2. Pada $\\triangle ADC$ siku-siku di $D$:\n$$AC = \\sqrt{AD^2 + CD^2} = \\sqrt{(9k)^2 + (12k)^2} = \\sqrt{225k^2} = 15k$$\n3. Pada $\\triangle ABC$ siku-siku di $C$, sisi $BC = \\sqrt{AB^2 - AC^2} = \\sqrt{(25k)^2 - (15k)^2} = 20k$.\n4. Terhadap sudut $\\alpha$ di titik $A$, diperoleh:\n$$\\sec\\alpha = \\frac{AB}{AC} = \\frac{25k}{15k} = \\frac{5}{3}, \\qquad \\tan\\alpha = \\frac{BC}{AC} = \\frac{20k}{15k} = \\frac{4}{3}$$\n5. Sehingga $\\sec\\alpha + \\tan\\alpha = \\frac{5}{3} + \\frac{4}{3} = \\frac{9}{3} = 3$.\nJadi, jawaban yang benar adalah D.",
    "hasDiagram": true,
    "diagram": {
      "type": "right-triangle",
      "caption": "Segitiga siku-siku ABC dengan garis tinggi CD membagi AB dengan rasio AD : DB = 9 : 16",
      "vertices": ["C", "A", "B"],
      "rightAt": "bottom-right",
      "baseLength": 15,
      "heightLength": 20,
      "labels": {
        "base": "AC",
        "height": "BC",
        "hypotenuse": "AB"
      },
      "angles": {
        "atBaseEnd": "α"
      },
      "altitude": {
        "footLabel": "D",
        "lengthLabel": "CD"
      }
    }
  },
  {
    "id": 24,
    "code": "TRG-024",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Persamaan Aljabar Linear Sinus dan Kosinus",
    "grade": "Kelas 10",
    "indicator": "Menentukan nilai operasi perbandingan trigonometri dari persamaan linear yang menghubungkan sinus dan kosinus sudut lancip.",
    "question": "Diketahui $\\theta$ adalah sudut lancip yang memenuhi persamaan $3\\sin\\theta + 4\\cos\\theta = 5$. Nilai dari $\\tan\\theta + \\sec\\theta$ adalah ....",
    "options": {
      "A": "$2$",
      "B": "$3$",
      "C": "$\\frac{7}{4}$",
      "D": "$\\frac{9}{4}$",
      "E": "$\\frac{5}{2}$"
    },
    "answer": "A",
    "explanation": "Ubah persamaan menjadi $3\\sin\\theta = 5 - 4\\cos\\theta$, lalu kuadratkan kedua ruas:\n$$9\\sin^2\\theta = 25 - 40\\cos\\theta + 16\\cos^2\\theta$$\nSubstitusikan $\\sin^2\\theta = 1 - \\cos^2\\theta$ (dari Teorema Pythagoras pada segitiga siku-siku):\n$$9(1 - \\cos^2\\theta) = 25 - 40\\cos\\theta + 16\\cos^2\\theta$$\n$$25\\cos^2\\theta - 40\\cos\\theta + 16 = 0 \\implies (5\\cos\\theta - 4)^2 = 0$$\nDiperoleh $\\cos\\theta = \\frac{4}{5}$. Substitusikan kembali ke persamaan awal:\n$$3\\sin\\theta = 5 - 4\\left(\\frac{4}{5}\\right) = \\frac{9}{5} \\implies \\sin\\theta = \\frac{3}{5}$$\nMaka $\\tan\\theta = \\frac{3}{4}$ dan $\\sec\\theta = \\frac{5}{4}$, sehingga:\n$$\\tan\\theta + \\sec\\theta = \\frac{3}{4} + \\frac{5}{4} = \\frac{8}{4} = 2$$\nJadi, jawaban yang benar adalah A.",
    "hasDiagram": false
  },
  {
    "id": 25,
    "code": "TRG-025",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Pemodelan Sistem Roda Bersinggungan dan Seporos",
    "grade": "Kelas 10",
    "indicator": "Menganalisis perpindahan sudut dan panjang busur pada sistem tiga roda terhubung (bersinggungan dan seporos).",
    "question": "Tiga buah roda $P$, $Q$, dan $R$ terhubung dalam suatu sistem mesin: roda $P$ ($r_P = 8\\text{ cm}$) bersinggungan dengan roda $Q$ ($r_Q = 12\\text{ cm}$), sedangkan roda $Q$ dipasang seporos (satu sumbu putar) dengan roda $R$ ($r_R = 15\\text{ cm}$). Jika roda $P$ berputar sebesar $225^\\circ$, panjang busur yang ditempuh sebuah titik pada tepi roda $R$ adalah ....",
    "options": {
      "A": "$10\\pi\\text{ cm}$",
      "B": "$\\frac{25}{2}\\pi\\text{ cm}$",
      "C": "$\\frac{45}{4}\\pi\\text{ cm}$",
      "D": "$15\\pi\\text{ cm}$",
      "E": "$\\frac{75}{4}\\pi\\text{ cm}$"
    },
    "answer": "B",
    "explanation": "1. Ubah sudut putar roda $P$ ke radian:\n$$\\theta_P = 225^\\circ = 225 \\times \\frac{\\pi}{180} = \\frac{5}{4}\\pi\\text{ rad}$$\n2. Roda $P$ dan $Q$ bersinggungan, sehingga panjang busur tepi keduanya sama ($s_P = s_Q$):\n$$r_P \\cdot \\theta_P = r_Q \\cdot \\theta_Q \\implies 8 \\cdot \\frac{5}{4}\\pi = 12 \\cdot \\theta_Q \\implies 10\\pi = 12\\theta_Q \\implies \\theta_Q = \\frac{5}{6}\\pi\\text{ rad}$$\n3. Roda $Q$ dan $R$ seporos, sehingga besar sudut putarnya sama ($\\theta_R = \\theta_Q = \\frac{5}{6}\\pi\\text{ rad}$).\n4. Panjang busur pada tepi roda $R$ adalah:\n$$s_R = r_R \\cdot \\theta_R = 15 \\times \\frac{5}{6}\\pi = \\frac{25}{2}\\pi\\text{ cm}$$\nJadi, jawaban yang benar adalah B.",
    "hasDiagram": false
  },
  {
    "id": 26,
    "code": "TRG-026",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Geometri Terpadu pada Persegi",
    "grade": "Kelas 10",
    "indicator": "Menganalisis sifat segitiga siku-siku yang terbentuk di dalam persegi untuk menentukan nilai kosinus sudut.",
    "question": "Perhatikan persegi $ABCD$ pada gambar berikut. Titik $E$ adalah titik tengah sisi $BC$, sedangkan titik $F$ terletak pada sisi $CD$ sehingga $CF : FD = 1 : 3$. Nilai dari $\\cos\\theta$ (dengan $\\theta = \\angle EAF$) adalah ....",
    "options": {
      "A": "$\\frac{\\sqrt{5}}{5}$",
      "B": "$\\frac{1}{2}$",
      "C": "$\\frac{2\\sqrt{5}}{5}$",
      "D": "$\\frac{3}{5}$",
      "E": "$\\frac{4}{5}$"
    },
    "answer": "C",
    "explanation": "Karena perbandingan trigonometri tidak bergantung pada skala, misalkan panjang sisi persegi $ABCD$ adalah $4\\text{ satuan}$.\nMaka $BE = EC = 2$, $CF = 1$, dan $FD = 3$.\n1. Hitung ketiga sisi $\\triangle AEF$ dengan Teorema Pythagoras:\n- $AE = \\sqrt{AB^2 + BE^2} = \\sqrt{4^2 + 2^2} = \\sqrt{20} = 2\\sqrt{5}$\n- $EF = \\sqrt{EC^2 + CF^2} = \\sqrt{2^2 + 1^2} = \\sqrt{5}$\n- $AF = \\sqrt{AD^2 + FD^2} = \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5$\n2. Periksa kebalikan Teorema Pythagoras pada $\\triangle AEF$:\n$$AE^2 + EF^2 = 20 + 5 = 25 = AF^2$$\nArtinya, $\\triangle AEF$ siku-siku di $E$ dengan sisi miring $AF = 5$.\n3. Oleh karena itu:\n$$\\cos\\theta = \\frac{AE}{AF} = \\frac{2\\sqrt{5}}{5}$$\nJadi, jawaban yang benar adalah C.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Persegi ABCD dengan E titik tengah BC dan CF : FD = 1 : 3",
      "points": [
        { "id": "A", "x": 0, "y": 0, "label": "A", "labelOffset": [-12, 12], "dot": true },
        { "id": "B", "x": 4, "y": 0, "label": "B", "labelOffset": [12, 12], "dot": true },
        { "id": "C", "x": 4, "y": 4, "label": "C", "labelOffset": [12, -10], "dot": true },
        { "id": "D", "x": 0, "y": 4, "label": "D", "labelOffset": [-12, -10], "dot": true },
        { "id": "E", "x": 4, "y": 2, "label": "E", "labelOffset": [14, 0], "dot": true },
        { "id": "F", "x": 3, "y": 4, "label": "F", "labelOffset": [0, -14], "dot": true }
      ],
      "polygons": [
        { "points": ["A", "B", "C", "D"], "fill": "rgba(148,163,184,0.06)", "stroke": "#475569" },
        { "points": ["A", "E", "F"], "fill": "rgba(99,102,241,0.16)", "stroke": "#4f46e5", "strokeWidth": 2 }
      ],
      "segments": [
        { "from": "A", "to": "B", "color": "slate" },
        { "from": "B", "to": "C", "color": "slate" },
        { "from": "C", "to": "D", "color": "slate" },
        { "from": "D", "to": "A", "color": "slate" },
        { "from": "A", "to": "E", "color": "indigo" },
        { "from": "E", "to": "F", "color": "indigo" },
        { "from": "A", "to": "F", "color": "indigo" }
      ],
      "angles": [
        { "vertex": "B", "from": "C", "to": "A", "rightAngle": true, "color": "slate" },
        { "vertex": "C", "from": "D", "to": "B", "rightAngle": true, "color": "slate" },
        { "vertex": "A", "from": "E", "to": "F", "label": "θ", "radius": 1.15, "color": "rose" }
      ]
    }
  },
  {
    "id": 27,
    "code": "TRG-027",
    "level": "L3",
    "cognitiveTag": "C5 (Mengevaluasi)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Evaluasi Sifat Perbandingan Trigonometri Sudut Lancip",
    "grade": "Kelas 10",
    "indicator": "Mengevaluasi kebenaran beberapa pernyataan mengenai ketaksamaan dan sifat perbandingan trigonometri dua sudut berpenyiku.",
    "question": "Diketahui $\\alpha$ dan $\\beta$ adalah dua sudut lancip pada suatu segitiga siku-siku dengan $\\alpha + \\beta = 90^\\circ$ dan $\\alpha < \\beta$. Perhatikan empat pernyataan berikut:\n(1) $\\sin\\alpha < \\cos\\alpha$\n(2) $\\tan\\alpha \\cdot \\tan\\beta = 1$\n(3) $\\sin\\alpha + \\sin\\beta > 1$\n(4) $\\tan\\alpha > \\cot\\alpha$\nPernyataan yang benar adalah ....",
    "options": {
      "A": "(1), (2), dan (3)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (4)",
      "E": "(1), (2), (3), dan (4)"
    },
    "answer": "A",
    "explanation": "Misalkan pada segitiga siku-siku, sisi di depan $\\alpha$ adalah $a$, sisi di depan $\\beta$ adalah $b$, dan sisi miringnya $c$. Karena $\\alpha < \\beta$ dan $\\alpha + \\beta = 90^\\circ$, berlaku $0^\\circ < \\alpha < 45^\\circ < \\beta < 90^\\circ$ sehingga $a < b < c$.\n- Pernyataan (1): $\\sin\\alpha = \\frac{a}{c}$ dan $\\cos\\alpha = \\frac{b}{c}$. Karena $a < b$, maka $\\sin\\alpha < \\cos\\alpha$ (BENAR).\n- Pernyataan (2): $\\tan\\alpha \\cdot \\tan\\beta = \\frac{a}{b} \\cdot \\frac{b}{a} = 1$ (BENAR).\n- Pernyataan (3): $\\sin\\alpha + \\sin\\beta = \\frac{a + b}{c}$. Menurut ketaksamaan segitiga $a + b > c$, sehingga $\\frac{a + b}{c} > 1$ (BENAR).\n- Pernyataan (4): $\\tan\\alpha = \\frac{a}{b} < 1$ dan $\\cot\\alpha = \\frac{b}{a} > 1$, seharusnya $\\tan\\alpha < \\cot\\alpha$ (SALAH).\nJadi, pernyataan yang benar adalah (1), (2), dan (3), yaitu jawaban A.",
    "hasDiagram": false
  },
  {
    "id": 28,
    "code": "TRG-028",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Hubungan Akar Persamaan Kuadrat dan Trigonometri",
    "grade": "Kelas 10",
    "indicator": "Menentukan konstanta persamaan kuadrat dan nilai ekspresi trigonometri jika akar-akarnya adalah sinus dan kosinus sudut lancip.",
    "question": "Diketahui $\\sin\\theta$ dan $\\cos\\theta$ (dengan $\\theta$ sudut lancip) merupakan akar-akar persamaan kuadrat $25x^2 - 35x + k = 0$. Nilai $k$ dan nilai $\\tan\\theta + \\cot\\theta$ berturut-turut adalah ....",
    "options": {
      "A": "$k = 12$ dan $\\frac{12}{25}$",
      "B": "$k = 24$ dan $\\frac{25}{12}$",
      "C": "$k = 12$ dan $\\frac{7}{5}$",
      "D": "$k = 6$ dan $\\frac{25}{6}$",
      "E": "$k = 12$ dan $\\frac{25}{12}$"
    },
    "answer": "E",
    "explanation": "Dari rumus jumlah dan hasil kali akar persamaan kuadrat $25x^2 - 35x + k = 0$:\n$$\\sin\\theta + \\cos\\theta = \\frac{35}{25} = \\frac{7}{5}, \\qquad \\sin\\theta \\cdot \\cos\\theta = \\frac{k}{25}$$\nKuadratkan kedua ruas persamaan pertama dan gunakan $\\sin^2\\theta + \\cos^2\\theta = 1$:\n$$(\\sin\\theta + \\cos\\theta)^2 = \\frac{49}{25} \\implies 1 + 2\\sin\\theta\\cos\\theta = \\frac{49}{25}$$\n$$2\\sin\\theta\\cos\\theta = \\frac{24}{25} \\implies \\sin\\theta\\cos\\theta = \\frac{12}{25}$$\nKarena $\\sin\\theta\\cos\\theta = \\frac{k}{25}$, maka $k = 12$.\nSelanjutnya hitung nilai $\\tan\\theta + \\cot\\theta$:\n$$\\tan\\theta + \\cot\\theta = \\frac{\\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{\\sin\\theta} = \\frac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\frac{1}{\\frac{12}{25}} = \\frac{25}{12}$$\nJadi, jawaban yang benar adalah E.",
    "hasDiagram": false
  },
  {
    "id": 29,
    "code": "TRG-029",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Rantai Segitiga Siku-Siku Berjenjang",
    "grade": "Kelas 10",
    "indicator": "Menentukan keliling segi empat yang tersusun dari dua segitiga siku-siku berjenjang dengan memanfaatkan perbandingan trigonometri.",
    "question": "Perhatikan gambar segi empat $ABCD$ yang tersusun dari $\\triangle ABC$ (siku-siku di $B$) dan $\\triangle ACD$ (siku-siku di $C$) berikut. Jika $\\tan\\alpha = \\frac{4}{3}$, $\\cos\\beta = \\frac{5}{13}$, dan panjang $AD = 26\\text{ cm}$, maka keliling segi empat $ABCD$ adalah ....",
    "options": {
      "A": "$48\\text{ cm}$",
      "B": "$54\\text{ cm}$",
      "C": "$60\\text{ cm}$",
      "D": "$64\\text{ cm}$",
      "E": "$74\\text{ cm}$"
    },
    "answer": "D",
    "explanation": "1. Pada $\\triangle ACD$ siku-siku di $C$, diketahui $\\cos\\beta = \\frac{AC}{AD} = \\frac{5}{13}$ dan $AD = 26\\text{ cm}$:\n$$AC = 26 \\times \\frac{5}{13} = 10\\text{ cm}$$\n$$CD = \\sqrt{AD^2 - AC^2} = \\sqrt{26^2 - 10^2} = \\sqrt{676 - 100} = \\sqrt{576} = 24\\text{ cm}$$\n2. Pada $\\triangle ABC$ siku-siku di $B$, diketahui $\\tan\\alpha = \\frac{BC}{AB} = \\frac{4}{3}$. Misalkan $BC = 4k$ dan $AB = 3k$, sehingga hipotenusa $AC = \\sqrt{(3k)^2 + (4k)^2} = 5k$.\nKarena $AC = 10\\text{ cm}$, diperoleh $5k = 10 \\implies k = 2$.\nMaka $AB = 3(2) = 6\\text{ cm}$ dan $BC = 4(2) = 8\\text{ cm}$.\n3. Keliling segi empat $ABCD$ adalah jumlah keempat sisi terluarnya:\n$$K = AB + BC + CD + AD = 6 + 8 + 24 + 26 = 64\\text{ cm}$$\nJadi, jawaban yang benar adalah D.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Segi empat ABCD terdiri atas dua segitiga siku-siku ABC dan ACD",
      "points": [
        { "id": "A", "x": 3.5, "y": 0, "label": "A", "labelOffset": [-10, 14], "dot": true },
        { "id": "B", "x": 5.0, "y": 0, "label": "B", "labelOffset": [12, 12], "dot": true },
        { "id": "C", "x": 5.0, "y": 2.0, "label": "C", "labelOffset": [14, 0], "dot": true },
        { "id": "D", "x": 0.2, "y": 5.6, "label": "D", "labelOffset": [-14, -8], "dot": true }
      ],
      "polygons": [
        { "points": ["A", "B", "C"], "fill": "rgba(99,102,241,0.14)", "stroke": "#4f46e5" },
        { "points": ["A", "C", "D"], "fill": "rgba(20,184,166,0.10)", "stroke": "#0d9488" }
      ],
      "segments": [
        { "from": "A", "to": "B", "color": "indigo" },
        { "from": "B", "to": "C", "color": "indigo" },
        { "from": "A", "to": "C", "dashed": true, "color": "slate" },
        { "from": "C", "to": "D", "color": "teal" },
        { "from": "A", "to": "D", "label": "26 cm", "labelOffset": [-22, 6], "color": "teal" }
      ],
      "angles": [
        { "vertex": "B", "from": "C", "to": "A", "rightAngle": true, "color": "slate" },
        { "vertex": "C", "from": "A", "to": "D", "rightAngle": true, "color": "slate" },
        { "vertex": "A", "from": "B", "to": "C", "label": "α", "radius": 0.75, "color": "indigo" },
        { "vertex": "A", "from": "C", "to": "D", "label": "β", "radius": 1.15, "color": "rose" }
      ]
    }
  },
  {
    "id": 30,
    "code": "TRG-030",
    "level": "L3",
    "cognitiveTag": "C6 (Mencipta)",
    "topicId": 1,
    "topic": "Ukuran Sudut & Perbandingan Trigonometri Segitiga Siku-Siku",
    "subtopic": "Pola Deret Sudut Saling Berpenyiku",
    "grade": "Kelas 10",
    "indicator": "Menyintesis sifat sudut saling berpenyiku untuk menentukan nilai eksak kombinasi perkalian dan penjumlahan trigonometri beruntun.",
    "question": "Nilai eksak dari $(\\tan 5^\\circ \\cdot \\tan 10^\\circ \\cdot \\tan 15^\\circ \\cdot \\ldots \\cdot \\tan 85^\\circ) + (\\sin^2 10^\\circ + \\sin^2 20^\\circ + \\sin^2 30^\\circ + \\ldots + \\sin^2 80^\\circ)$ adalah ....",
    "options": {
      "A": "$4$",
      "B": "$5$",
      "C": "$5{,}5$",
      "D": "$6$",
      "E": "$9$"
    },
    "answer": "B",
    "explanation": "Gunakan sifat sudut saling berpenyiku: $\\tan(90^\\circ - \\theta) = \\cot\\theta = \\frac{1}{\\tan\\theta}$ dan $\\sin(90^\\circ - \\theta) = \\cos\\theta$.\n1. Bagian perkalian terdiri atas $17$ faktor ($5^\\circ$ sampai $85^\\circ$ kelipatan $5^\\circ$). Pasangkan sudut berpenyiku:\n$$(\\tan 5^\\circ \\tan 85^\\circ)(\\tan 10^\\circ \\tan 80^\\circ)\\cdots(\\tan 40^\\circ \\tan 50^\\circ) \\cdot \\tan 45^\\circ = 1^8 \\cdot 1 = 1$$\n2. Bagian penjumlahan terdiri atas $8$ suku ($10^\\circ$ sampai $80^\\circ$ kelipatan $10^\\circ$). Pasangkan menjadi $4$ pasang sudut berpenyiku:\n$$(\\sin^2 10^\\circ + \\sin^2 80^\\circ) + (\\sin^2 20^\\circ + \\sin^2 70^\\circ) + (\\sin^2 30^\\circ + \\sin^2 60^\\circ) + (\\sin^2 40^\\circ + \\sin^2 50^\\circ)$$\nKarena $\\sin^2\\theta + \\sin^2(90^\\circ - \\theta) = \\sin^2\\theta + \\cos^2\\theta = 1$, maka jumlah keempat pasang tersebut adalah $4 \\times 1 = 4$.\n3. Total nilai ekspresi $= 1 + 4 = 5$.\nJadi, jawaban yang benar adalah B.",
    "hasDiagram": false
  }
  ,
  {
    "id": 31,
    "code": "TRG-031",
    "level": "L1",
    "cognitiveTag": "C1 (Mengingat)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Nilai Eksak Sudut Istimewa",
    "grade": "Kelas 10",
    "indicator": "Menghitung nilai operasi hitung sederhana perbandingan trigonometri sudut istimewa di Kuadran I.",
    "question": "Nilai eksak dari $2\\sin 60^\\circ - \\tan 60^\\circ + 4\\cos 60^\\circ$ adalah ....",
    "options": {
      "A": "$2$",
      "B": "$2\\sqrt{3}$",
      "C": "$2 + \\sqrt{3}$",
      "D": "$2\\sqrt{3} - 2$",
      "E": "$4$"
    },
    "answer": "A",
    "explanation": "Substitusikan nilai perbandingan trigonometri sudut istimewa $60^\\circ$:\n- $\\sin 60^\\circ = \\frac{1}{2}\\sqrt{3}$\n- $\\tan 60^\\circ = \\sqrt{3}$\n- $\\cos 60^\\circ = \\frac{1}{2}$\nMaka:\n$$2\\sin 60^\\circ - \\tan 60^\\circ + 4\\cos 60^\\circ = 2\\left(\\frac{1}{2}\\sqrt{3}\\right) - \\sqrt{3} + 4\\left(\\frac{1}{2}\\right)$$\n$$= \\sqrt{3} - \\sqrt{3} + 2 = 2$$\nJadi, jawaban yang benar adalah A.",
    "hasDiagram": false
  },
  {
    "id": 32,
    "code": "TRG-032",
    "level": "L1",
    "cognitiveTag": "C1 (Mengingat)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Tanda Fungsi Trigonometri di Empat Kuadran",
    "grade": "Kelas 10",
    "indicator": "Mengidentifikasi fungsi trigonometri yang bernilai positif pada kuadran tertentu.",
    "question": "Jika suatu sudut $\\theta$ terletak di Kuadran III ($180^\\circ < \\theta < 270^\\circ$), maka perbandingan trigonometri yang bernilai positif adalah ....",
    "options": {
      "A": "$\\sin\\theta$ dan $\\csc\\theta$",
      "B": "$\\cos\\theta$ dan $\\sec\\theta$",
      "C": "$\\sin\\theta$ dan $\\tan\\theta$",
      "D": "$\\tan\\theta$ dan $\\cot\\theta$",
      "E": "$\\cos\\theta$ dan $\\cot\\theta$"
    },
    "answer": "D",
    "explanation": "Pada Kuadran III, koordinat titik $P(x, y)$ pada sisi terminal memiliki $x < 0$ dan $y < 0$, sedangkan jari-jari $r > 0$.\n- $\\sin\\theta = \\frac{y}{r} < 0$ dan $\\csc\\theta = \\frac{r}{y} < 0$\n- $\\cos\\theta = \\frac{x}{r} < 0$ dan $\\sec\\theta = \\frac{r}{x} < 0$\n- $\\tan\\theta = \\frac{y}{x} > 0$ dan $\\cot\\theta = \\frac{x}{y} > 0$\nJadi, hanya $\\tan\\theta$ dan $\\cot\\theta$ yang bernilai positif, yaitu jawaban D.",
    "hasDiagram": false
  },
  {
    "id": 33,
    "code": "TRG-033",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Lingkaran Satuan dan Sudut di Kuadran II",
    "grade": "Kelas 10",
    "indicator": "Menentukan koordinat titik pada lingkaran satuan yang bersesuaian dengan sudut di Kuadran II.",
    "question": "Perhatikan gambar lingkaran satuan dengan sudut $150^\\circ$ di Kuadran II berikut. Koordinat titik $P(x, y) = (\\cos 150^\\circ, \\sin 150^\\circ)$ adalah ....",
    "options": {
      "A": "$\\left(\\frac{1}{2}\\sqrt{3},\\ \\frac{1}{2}\\right)$",
      "B": "$\\left(-\\frac{1}{2}\\sqrt{3},\\ \\frac{1}{2}\\right)$",
      "C": "$\\left(-\\frac{1}{2},\\ \\frac{1}{2}\\sqrt{3}\\right)$",
      "D": "$\\left(-\\frac{1}{2}\\sqrt{3},\\ -\\frac{1}{2}\\right)$",
      "E": "$\\left(\\frac{1}{2},\\ -\\frac{1}{2}\\sqrt{3}\\right)$"
    },
    "answer": "B",
    "explanation": "Sudut $150^\\circ$ berada di Kuadran II dengan sudut relasi $150^\\circ = 180^\\circ - 30^\\circ$.\nDi Kuadran II, kosinus bernilai negatif ($x < 0$) dan sinus bernilai positif ($y > 0$):\n- $x = \\cos 150^\\circ = \\cos(180^\\circ - 30^\\circ) = -\\cos 30^\\circ = -\\frac{1}{2}\\sqrt{3}$\n- $y = \\sin 150^\\circ = \\sin(180^\\circ - 30^\\circ) = \\sin 30^\\circ = \\frac{1}{2}$\nMaka koordinat titik $P$ adalah $\\left(-\\frac{1}{2}\\sqrt{3},\\ \\frac{1}{2}\\right)$.\nJadi, jawaban yang benar adalah B.",
    "hasDiagram": true,
    "diagram": {
      "type": "unit-circle",
      "caption": "Lingkaran satuan (r = 1) dengan titik P(x, y) pada sudut 150° di Kuadran II",
      "radiusLabel": "r = 1",
      "showQuadrants": true,
      "angles": [
        {
          "deg": 150,
          "label": "150°",
          "pointLabel": "P(x, y)",
          "color": "indigo",
          "showProjections": true,
          "xProjLabel": "x",
          "yProjLabel": "y",
          "showRightTriangle": true
        }
      ]
    }
  },
  {
    "id": 34,
    "code": "TRG-034",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Sudut Berelasi di Kuadran III dan IV",
    "grade": "Kelas 10",
    "indicator": "Menghitung penjumlahan nilai trigonometri sudut berelasi di Kuadran III dan IV.",
    "question": "Nilai eksak dari $\\tan 225^\\circ + \\cos 300^\\circ$ adalah ....",
    "options": {
      "A": "$-\\frac{3}{2}$",
      "B": "$-\\frac{1}{2}$",
      "C": "$\\frac{1}{2}$",
      "D": "$1$",
      "E": "$\\frac{3}{2}$"
    },
    "answer": "E",
    "explanation": "Gunakan rumus sudut berelasi pada masing-masing kuadran:\n- $225^\\circ$ di Kuadran III ($\\tan > 0$): $\\tan 225^\\circ = \\tan(180^\\circ + 45^\\circ) = \\tan 45^\\circ = 1$.\n- $300^\\circ$ di Kuadran IV ($\\cos > 0$): $\\cos 300^\\circ = \\cos(360^\\circ - 60^\\circ) = \\cos 60^\\circ = \\frac{1}{2}$.\nSehingga:\n$$\\tan 225^\\circ + \\cos 300^\\circ = 1 + \\frac{1}{2} = \\frac{3}{2}$$\nJadi, jawaban yang benar adalah E.",
    "hasDiagram": false
  },
  {
    "id": 35,
    "code": "TRG-035",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Perbandingan Trigonometri Sudut Negatif",
    "grade": "Kelas 10",
    "indicator": "Menentukan nilai operasi hitung fungsi trigonometri pada sudut negatif.",
    "question": "Nilai eksak dari $\\sin(-30^\\circ) + \\cos(-60^\\circ) - \\tan(-45^\\circ)$ adalah ....",
    "options": {
      "A": "$-2$",
      "B": "$-1$",
      "C": "$1$",
      "D": "$2$",
      "E": "$0$"
    },
    "answer": "C",
    "explanation": "Gunakan sifat sudut negatif: $\\sin(-\\alpha) = -\\sin\\alpha$, $\\cos(-\\alpha) = \\cos\\alpha$, dan $\\tan(-\\alpha) = -\\tan\\alpha$.\n- $\\sin(-30^\\circ) = -\\sin 30^\\circ = -\\frac{1}{2}$\n- $\\cos(-60^\\circ) = \\cos 60^\\circ = \\frac{1}{2}$\n- $\\tan(-45^\\circ) = -\\tan 45^\\circ = -1$\nSubstitusikan ke ekspresi:\n$$-\\frac{1}{2} + \\frac{1}{2} - (-1) = 0 + 1 = 1$$\nJadi, jawaban yang benar adalah C.",
    "hasDiagram": false
  },
  {
    "id": 36,
    "code": "TRG-036",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Koordinat Kutub ke Koordinat Kartesius",
    "grade": "Kelas 10",
    "indicator": "Mengonversi koordinat kutub suatu titik menjadi koordinat Kartesius.",
    "question": "Koordinat Kartesius dari titik $A(8,\\ 120^\\circ)$ adalah ....",
    "options": {
      "A": "$(4,\\ 4\\sqrt{3})$",
      "B": "$(4\\sqrt{3},\\ -4)$",
      "C": "$(-4\\sqrt{3},\\ 4)$",
      "D": "$(-4,\\ 4\\sqrt{3})$",
      "E": "$(-4,\\ -4\\sqrt{3})$"
    },
    "answer": "D",
    "explanation": "Dari koordinat kutub $(r, \\theta) = (8, 120^\\circ)$, konversi ke Kartesius menggunakan $x = r\\cos\\theta$ dan $y = r\\sin\\theta$:\n- $x = 8\\cos 120^\\circ = 8\\left(-\\frac{1}{2}\\right) = -4$\n- $y = 8\\sin 120^\\circ = 8\\left(\\frac{1}{2}\\sqrt{3}\\right) = 4\\sqrt{3}$\nJadi, koordinat Kartesius titik $A$ adalah $(-4,\\ 4\\sqrt{3})$, yaitu jawaban D.",
    "hasDiagram": false
  },
  {
    "id": 37,
    "code": "TRG-037",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Operasi Pecahan Sudut Istimewa dalam Radian",
    "grade": "Kelas 10",
    "indicator": "Menghitung nilai operasi pecahan fungsi trigonometri sudut istimewa yang dinyatakan dalam satuan radian.",
    "question": "Nilai eksak dari $\\frac{\\sin^2 \\frac{\\pi}{3} + \\cos^2 \\frac{\\pi}{4}}{\\tan \\frac{\\pi}{6} \\cdot \\csc \\frac{\\pi}{3}}$ adalah ....",
    "options": {
      "A": "$\\frac{15}{8}$",
      "B": "$\\frac{5}{6}$",
      "C": "$\\frac{15}{4}$",
      "D": "$\\frac{5\\sqrt{3}}{8}$",
      "E": "$\\frac{9}{8}$"
    },
    "answer": "A",
    "explanation": "Ingat bahwa $\\frac{\\pi}{3} = 60^\\circ$, $\\frac{\\pi}{4} = 45^\\circ$, dan $\\frac{\\pi}{6} = 30^\\circ$.\n1. Hitung pembilang:\n$$\\sin^2 \\frac{\\pi}{3} + \\cos^2 \\frac{\\pi}{4} = \\left(\\frac{\\sqrt{3}}{2}\\right)^2 + \\left(\\frac{\\sqrt{2}}{2}\\right)^2 = \\frac{3}{4} + \\frac{2}{4} = \\frac{5}{4}$$\n2. Hitung penyebut:\n$$\\tan \\frac{\\pi}{6} \\cdot \\csc \\frac{\\pi}{3} = \\frac{1}{\\sqrt{3}} \\cdot \\frac{2}{\\sqrt{3}} = \\frac{2}{3}$$\n3. Bagi pembilang dengan penyebut:\n$$\\frac{\\frac{5}{4}}{\\frac{2}{3}} = \\frac{5}{4} \\times \\frac{3}{2} = \\frac{15}{8}$$\nJadi, jawaban yang benar adalah A.",
    "hasDiagram": false
  },
  {
    "id": 38,
    "code": "TRG-038",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Ekspresi Majemuk Sudut Berelasi di Empat Kuadran",
    "grade": "Kelas 10",
    "indicator": "Menghitung nilai pecahan aljabar yang memuat sudut berelasi dari Kuadran II, III, dan IV.",
    "question": "Nilai eksak dari $\\frac{\\sin 120^\\circ \\cdot \\cos 210^\\circ - \\tan 315^\\circ}{\\cos 330^\\circ \\cdot \\sin 240^\\circ}$ adalah ....",
    "options": {
      "A": "$-\\frac{7}{3}$",
      "B": "$-1$",
      "C": "$-\\frac{1}{3}$",
      "D": "$\\frac{1}{3}$",
      "E": "$\\frac{7}{3}$"
    },
    "answer": "C",
    "explanation": "Tentukan nilai masing-masing fungsi trigonometri dengan sudut berelasi:\n- $\\sin 120^\\circ = \\sin(180^\\circ - 60^\\circ) = \\frac{\\sqrt{3}}{2}$ (Kuadran II)\n- $\\cos 210^\\circ = \\cos(180^\\circ + 30^\\circ) = -\\frac{\\sqrt{3}}{2}$ (Kuadran III)\n- $\\tan 315^\\circ = \\tan(360^\\circ - 45^\\circ) = -1$ (Kuadran IV)\n- $\\cos 330^\\circ = \\cos(360^\\circ - 30^\\circ) = \\frac{\\sqrt{3}}{2}$ (Kuadran IV)\n- $\\sin 240^\\circ = \\sin(180^\\circ + 60^\\circ) = -\\frac{\\sqrt{3}}{2}$ (Kuadran III)\nSubstitusikan ke bentuk pecahan:\n$$\\frac{\\left(\\frac{\\sqrt{3}}{2}\\right)\\left(-\\frac{\\sqrt{3}}{2}\\right) - (-1)}{\\left(\\frac{\\sqrt{3}}{2}\\right)\\left(-\\frac{\\sqrt{3}}{2}\\right)} = \\frac{-\\frac{3}{4} + 1}{-\\frac{3}{4}} = \\frac{\\frac{1}{4}}{-\\frac{3}{4}} = -\\frac{1}{3}$$\nJadi, jawaban yang benar adalah C.",
    "hasDiagram": false
  },
  {
    "id": 39,
    "code": "TRG-039",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Menentukan Fungsi Lain pada Kuadran Tertentu",
    "grade": "Kelas 10",
    "indicator": "Menentukan nilai operasi sekan dan tangen jika diketahui nilai sinus dan letak kuadrannya.",
    "question": "Diketahui $\\sin\\alpha = -\\frac{12}{13}$ dengan $\\alpha$ berada di Kuadran III ($180^\\circ < \\alpha < 270^\\circ$). Nilai dari $\\sec\\alpha - \\tan\\alpha$ adalah ....",
    "options": {
      "A": "$-\\frac{1}{5}$",
      "B": "$-5$",
      "C": "$\\frac{1}{5}$",
      "D": "$5$",
      "E": "$-\\frac{13}{12}$"
    },
    "answer": "B",
    "explanation": "Dari $|\\sin\\alpha| = \\frac{12}{13}$ dan tripel Pythagoras $(5, 12, 13)$, diperoleh $|\\cos\\alpha| = \\frac{5}{13}$.\nKarena $\\alpha$ di Kuadran III, maka $\\cos\\alpha < 0$, $\\sec\\alpha < 0$, dan $\\tan\\alpha > 0$:\n- $\\cos\\alpha = -\\frac{5}{13} \\implies \\sec\\alpha = -\\frac{13}{5}$\n- $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{-12/13}{-5/13} = \\frac{12}{5}$\nSehingga:\n$$\\sec\\alpha - \\tan\\alpha = -\\frac{13}{5} - \\frac{12}{5} = -\\frac{25}{5} = -5$$\nJadi, jawaban yang benar adalah B.",
    "hasDiagram": false
  },
  {
    "id": 40,
    "code": "TRG-040",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Titik P(x, y) pada Sisi Terminal Sudut",
    "grade": "Kelas 10",
    "indicator": "Menentukan nilai operasi perbandingan trigonometri berdasarkan koordinat titik pada sisi terminal di Kuadran IV.",
    "question": "Perhatikan gambar sudut standar $\\theta$ yang sisi terminalnya melalui titik $P(8, -15)$ di Kuadran IV berikut. Nilai dari $\\csc\\theta + \\cot\\theta$ adalah ....",
    "options": {
      "A": "$\\frac{5}{3}$",
      "B": "$\\frac{3}{5}$",
      "C": "$-\\frac{3}{5}$",
      "D": "$-\\frac{17}{8}$",
      "E": "$-\\frac{5}{3}$"
    },
    "answer": "E",
    "explanation": "Dari titik $P(8, -15)$, diperoleh $x = 8$ dan $y = -15$.\n1. Hitung jarak $r$ titik $P$ ke titik asal $O(0, 0)$:\n$$r = \\sqrt{x^2 + y^2} = \\sqrt{8^2 + (-15)^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17$$\n2. Tentukan $\\csc\\theta$ dan $\\cot\\theta$ berdasarkan definisi koordinat:\n$$\\csc\\theta = \\frac{r}{y} = \\frac{17}{-15} = -\\frac{17}{15}, \\qquad \\cot\\theta = \\frac{x}{y} = \\frac{8}{-15} = -\\frac{8}{15}$$\n3. Jumlahkan keduanya:\n$$\\csc\\theta + \\cot\\theta = -\\frac{17}{15} + \\left(-\\frac{8}{15}\\right) = -\\frac{25}{15} = -\\frac{5}{3}$$\nJadi, jawaban yang benar adalah E.",
    "hasDiagram": true,
    "diagram": {
      "type": "unit-circle",
      "caption": "Sudut standar θ dengan sisi terminal melalui P(8, −15) di Kuadran IV",
      "radiusLabel": "r",
      "showQuadrants": true,
      "angles": [
        {
          "deg": 298,
          "label": "θ",
          "pointLabel": "P(8, −15)",
          "color": "teal",
          "showProjections": true,
          "xProjLabel": "8",
          "yProjLabel": "−15",
          "showRightTriangle": true
        }
      ]
    }
  },
  {
    "id": 41,
    "code": "TRG-041",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Sudut Lebih dari 360° (Koterminal)",
    "grade": "Kelas 10",
    "indicator": "Menghitung nilai operasi trigonometri sudut-sudut lebih dari satu putaran penuh menggunakan sifat periodik.",
    "question": "Nilai eksak dari $\\sin 750^\\circ + \\cos 1140^\\circ - \\tan 855^\\circ$ adalah ....",
    "options": {
      "A": "$0$",
      "B": "$2$",
      "C": "$1$",
      "D": "$-1$",
      "E": "$\\sqrt{3}$"
    },
    "answer": "B",
    "explanation": "Kurangi masing-masing sudut dengan kelipatan $360^\\circ$:\n- $\\sin 750^\\circ = \\sin(2 \\times 360^\\circ + 30^\\circ) = \\sin 30^\\circ = \\frac{1}{2}$\n- $\\cos 1140^\\circ = \\cos(3 \\times 360^\\circ + 60^\\circ) = \\cos 60^\\circ = \\frac{1}{2}$\n- $\\tan 855^\\circ = \\tan(2 \\times 360^\\circ + 135^\\circ) = \\tan 135^\\circ = -\\tan 45^\\circ = -1$\nSubstitusikan ke ekspresi yang ditanyakan:\n$$\\frac{1}{2} + \\frac{1}{2} - (-1) = 1 + 1 = 2$$\nJadi, jawaban yang benar adalah B.",
    "hasDiagram": false
  },
  {
    "id": 42,
    "code": "TRG-042",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Sudut Negatif Lebih dari Satu Putaran",
    "grade": "Kelas 10",
    "indicator": "Menghitung hasil kali perbandingan trigonometri sudut negatif besar dengan sifat sudut koterminal.",
    "question": "Nilai eksak dari $\\cos(-660^\\circ) \\cdot \\sin(-495^\\circ) \\cdot \\sec(-600^\\circ)$ adalah ....",
    "options": {
      "A": "$-\\sqrt{2}$",
      "B": "$-\\frac{1}{2}\\sqrt{2}$",
      "C": "$-\\frac{1}{4}\\sqrt{2}$",
      "D": "$\\sqrt{2}$",
      "E": "$\\frac{1}{2}\\sqrt{2}$"
    },
    "answer": "E",
    "explanation": "Ubah setiap sudut negatif menggunakan sifat sudut negatif dan sudut koterminal ($+720^\\circ$):\n- $\\cos(-660^\\circ) = \\cos(-660^\\circ + 720^\\circ) = \\cos 60^\\circ = \\frac{1}{2}$\n- $\\sin(-495^\\circ) = \\sin(-495^\\circ + 720^\\circ) = \\sin 225^\\circ = -\\sin 45^\\circ = -\\frac{1}{2}\\sqrt{2}$\n- $\\sec(-600^\\circ) = \\sec(-600^\\circ + 720^\\circ) = \\sec 120^\\circ = \\frac{1}{\\cos 120^\\circ} = \\frac{1}{-\\frac{1}{2}} = -2$\nKalikan ketiganya:\n$$\\left(\\frac{1}{2}\\right)\\left(-\\frac{1}{2}\\sqrt{2}\\right)(-2) = \\frac{1}{2}\\sqrt{2}$$\nJadi, jawaban yang benar adalah E.",
    "hasDiagram": false
  },
  {
    "id": 43,
    "code": "TRG-043",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Penyederhanaan Ekspresi Sudut Berelasi",
    "grade": "Kelas 10",
    "indicator": "Menyederhanakan bentuk pecahan yang memuat relasi sudut (90° ± α), (180° ± α), dan (270° ± α).",
    "question": "Bentuk paling sederhana dari $\\frac{\\sin(180^\\circ + \\alpha) \\cdot \\cos(90^\\circ - \\alpha) \\cdot \\tan(270^\\circ + \\alpha)}{\\cos(180^\\circ - \\alpha) \\cdot \\sin(270^\\circ - \\alpha)}$ adalah ....",
    "options": {
      "A": "$\\tan\\alpha$",
      "B": "$-\\tan\\alpha$",
      "C": "$\\cot\\alpha$",
      "D": "$-\\cot\\alpha$",
      "E": "$\\sin\\alpha$"
    },
    "answer": "A",
    "explanation": "Ubah setiap faktor dengan rumus sudut berelasi:\n- $\\sin(180^\\circ + \\alpha) = -\\sin\\alpha$ (Kuadran III)\n- $\\cos(90^\\circ - \\alpha) = \\sin\\alpha$ (Kuadran I)\n- $\\tan(270^\\circ + \\alpha) = -\\cot\\alpha = -\\frac{\\cos\\alpha}{\\sin\\alpha}$ (Kuadran IV)\n- $\\cos(180^\\circ - \\alpha) = -\\cos\\alpha$ (Kuadran II)\n- $\\sin(270^\\circ - \\alpha) = -\\cos\\alpha$ (Kuadran III)\nSubstitusikan ke pecahan:\n$$\\frac{(-\\sin\\alpha)(\\sin\\alpha)\\left(-\\frac{\\cos\\alpha}{\\sin\\alpha}\\right)}{(-\\cos\\alpha)(-\\cos\\alpha)} = \\frac{\\sin\\alpha \\cos\\alpha}{\\cos^2\\alpha} = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\tan\\alpha$$\nJadi, jawaban yang benar adalah A.",
    "hasDiagram": false
  },
  {
    "id": 44,
    "code": "TRG-044",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Koordinat Kartesius ke Koordinat Kutub",
    "grade": "Kelas 10",
    "indicator": "Mengonversi koordinat Kartesius suatu titik di Kuadran III menjadi koordinat kutub.",
    "question": "Koordinat kutub dari titik $B(-6,\\ -6\\sqrt{3})$ untuk $0^\\circ \\le \\theta < 360^\\circ$ adalah ....",
    "options": {
      "A": "$(12,\\ 60^\\circ)$",
      "B": "$(12,\\ 120^\\circ)$",
      "C": "$(12,\\ 210^\\circ)$",
      "D": "$(12,\\ 240^\\circ)$",
      "E": "$(12,\\ 300^\\circ)$"
    },
    "answer": "D",
    "explanation": "Titik $B(-6,\\ -6\\sqrt{3})$ memiliki $x < 0$ dan $y < 0$, sehingga berada di Kuadran III.\n1. Hitung jari-jari $r$:\n$$r = \\sqrt{(-6)^2 + (-6\\sqrt{3})^2} = \\sqrt{36 + 108} = \\sqrt{144} = 12$$\n2. Tentukan sudut $\\theta$:\n$$\\tan\\theta = \\frac{y}{x} = \\frac{-6\\sqrt{3}}{-6} = \\sqrt{3}$$\nSudut lancip yang memenuhi $\\tan\\alpha = \\sqrt{3}$ adalah $60^\\circ$. Karena di Kuadran III, maka:\n$$\\theta = 180^\\circ + 60^\\circ = 240^\\circ$$\nJadi, koordinat kutub titik $B$ adalah $(12,\\ 240^\\circ)$, yaitu jawaban D.",
    "hasDiagram": false
  },
  {
    "id": 45,
    "code": "TRG-045",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Sudut Berelasi dalam Satuan Radian",
    "grade": "Kelas 10",
    "indicator": "Menghitung nilai operasi hitung fungsi trigonometri sudut berelasi yang dinyatakan dalam satuan radian.",
    "question": "Nilai eksak dari $\\sin\\frac{5\\pi}{6} \\cdot \\cos\\frac{4\\pi}{3} + \\tan\\frac{7\\pi}{4} \\cdot \\csc\\frac{7\\pi}{6}$ adalah ....",
    "options": {
      "A": "$-\\frac{9}{4}$",
      "B": "$-\\frac{7}{4}$",
      "C": "$\\frac{7}{4}$",
      "D": "$\\frac{9}{4}$",
      "E": "$\\frac{5}{4}$"
    },
    "answer": "C",
    "explanation": "Tentukan nilai masing-masing fungsi dalam radian:\n- $\\sin\\frac{5\\pi}{6} = \\sin\\left(\\pi - \\frac{\\pi}{6}\\right) = \\sin\\frac{\\pi}{6} = \\frac{1}{2}$ (Kuadran II)\n- $\\cos\\frac{4\\pi}{3} = \\cos\\left(\\pi + \\frac{\\pi}{3}\\right) = -\\cos\\frac{\\pi}{3} = -\\frac{1}{2}$ (Kuadran III)\n- $\\tan\\frac{7\\pi}{4} = \\tan\\left(2\\pi - \\frac{\\pi}{4}\\right) = -\\tan\\frac{\\pi}{4} = -1$ (Kuadran IV)\n- $\\csc\\frac{7\\pi}{6} = \\frac{1}{\\sin\\left(\\pi + \\frac{\\pi}{6}\\right)} = \\frac{1}{-\\frac{1}{2}} = -2$ (Kuadran III)\nSubstitusikan ke ekspresi:\n$$\\left(\\frac{1}{2}\\right)\\left(-\\frac{1}{2}\\right) + (-1)(-2) = -\\frac{1}{4} + 2 = \\frac{7}{4}$$\nJadi, jawaban yang benar adalah C.",
    "hasDiagram": false
  }
  ,
  {
    "id": 46,
    "code": "TRG-046",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Menentukan Nilai Fungsi dari Tangen pada Kuadran II",
    "grade": "Kelas 10",
    "indicator": "Menghitung nilai kombinasi linear sinus dan kosinus apabila nilai tangen dan kuadran sudut diketahui.",
    "question": "Diketahui $\\tan\\beta = -\\frac{3}{4}$ dengan $\\frac{\\pi}{2} < \\beta < \\pi$. Nilai dari $5\\sin\\beta + 10\\cos\\beta$ adalah ....",
    "options": {
      "A": "$11$",
      "B": "$5$",
      "C": "$1$",
      "D": "$-11$",
      "E": "$-5$"
    },
    "answer": "E",
    "explanation": "Interval $\\frac{\\pi}{2} < \\beta < \\pi$ menyatakan bahwa sudut $\\beta$ berada di Kuadran II, sehingga $\\sin\\beta > 0$ dan $\\cos\\beta < 0$.\nDari $|\\tan\\beta| = \\frac{3}{4}$ dan tripel Pythagoras $(3, 4, 5)$, diperoleh:\n$$\\sin\\beta = \\frac{3}{5}, \\qquad \\cos\\beta = -\\frac{4}{5}$$\nSubstitusikan ke ekspresi yang ditanyakan:\n$$5\\sin\\beta + 10\\cos\\beta = 5\\left(\\frac{3}{5}\\right) + 10\\left(-\\frac{4}{5}\\right) = 3 - 8 = -5$$\nJadi, jawaban yang benar adalah E.",
    "hasDiagram": false
  },
  {
    "id": 47,
    "code": "TRG-047",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Analisis Letak Kuadran dari Pertidaksamaan Tanda",
    "grade": "Kelas 10",
    "indicator": "Menentukan letak kuadran suatu sudut berdasarkan dua pertidaksamaan tanda hasil kali fungsi trigonometri.",
    "question": "Jika suatu sudut $\\theta$ memenuhi $\\cos\\theta \\cdot \\tan\\theta < 0$ dan $\\sec\\theta \\cdot \\csc\\theta > 0$, maka sudut $\\theta$ terletak di ....",
    "options": {
      "A": "Kuadran I",
      "B": "Kuadran II",
      "C": "Kuadran III",
      "D": "Kuadran IV",
      "E": "Kuadran II atau Kuadran III"
    },
    "answer": "C",
    "explanation": "1. Sederhanakan pertidaksamaan pertama:\n$$\\cos\\theta \\cdot \\tan\\theta = \\cos\\theta \\cdot \\frac{\\sin\\theta}{\\cos\\theta} = \\sin\\theta < 0$$\nKarena $\\sin\\theta < 0$, maka $\\theta$ berada di Kuadran III atau Kuadran IV.\n2. Analisis pertidaksamaan kedua:\n$$\\sec\\theta \\cdot \\csc\\theta = \\frac{1}{\\cos\\theta \\cdot \\sin\\theta} > 0 \\implies \\cos\\theta \\cdot \\sin\\theta > 0$$\nArtinya $\\cos\\theta$ dan $\\sin\\theta$ bertanda sama. Karena $\\sin\\theta < 0$, maka haruslah $\\cos\\theta < 0$.\n3. Sudut dengan $\\sin\\theta < 0$ dan $\\cos\\theta < 0$ terletak di Kuadran III.\nJadi, jawaban yang benar adalah C.",
    "hasDiagram": false
  },
  {
    "id": 48,
    "code": "TRG-048",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Relasi Sudut (90° + α) pada Lingkaran Satuan",
    "grade": "Kelas 10",
    "indicator": "Menentukan koordinat titik hasil rotasi 90° dan nilai tangen sudut berelasi (90° + α) berdasarkan lingkaran satuan.",
    "question": "Perhatikan gambar lingkaran satuan ($r = 1$) berikut. Titik $A(p, q)$ terletak pada sudut $\\alpha$ di Kuadran I, sedangkan titik $B$ diperoleh dengan memutar $OA$ sebesar $90^\\circ$ berlawanan arah jarum jam sehingga membentuk sudut $90^\\circ + \\alpha$. Berdasarkan hubungan sudut berelasi, koordinat titik $B$ dan nilai $\\tan(90^\\circ + \\alpha)$ berturut-turut adalah ....",
    "options": {
      "A": "$(-q,\\ p)$ dan $-\\frac{p}{q}$",
      "B": "$(q,\\ -p)$ dan $-\\frac{p}{q}$",
      "C": "$(-p,\\ q)$ dan $-\\frac{q}{p}$",
      "D": "$(-q,\\ p)$ dan $-\\frac{q}{p}$",
      "E": "$(-p,\\ -q)$ dan $\\frac{q}{p}$"
    },
    "answer": "A",
    "explanation": "Karena $A(p, q)$ berada pada lingkaran satuan di sudut $\\alpha$, maka $p = \\cos\\alpha$ dan $q = \\sin\\alpha$.\nUntuk titik $B$ pada sudut $90^\\circ + \\alpha$, gunakan rumus sudut berelasi di Kuadran II:\n- $x_B = \\cos(90^\\circ + \\alpha) = -\\sin\\alpha = -q$\n- $y_B = \\sin(90^\\circ + \\alpha) = \\cos\\alpha = p$\nJadi, koordinat titik $B$ adalah $(-q,\\ p)$.\nSelanjutnya, nilai tangen sudut $90^\\circ + \\alpha$ adalah:\n$$\\tan(90^\\circ + \\alpha) = \\frac{y_B}{x_B} = \\frac{p}{-q} = -\\frac{p}{q}$$\nJadi, jawaban yang benar adalah A.",
    "hasDiagram": true,
    "diagram": {
      "type": "unit-circle",
      "caption": "Titik A(p, q) pada sudut α dan bayangannya B pada sudut 90° + α di lingkaran satuan",
      "radiusLabel": "r = 1",
      "showQuadrants": true,
      "angles": [
        {
          "deg": 35,
          "label": "α",
          "pointLabel": "A(p, q)",
          "color": "indigo",
          "showProjections": true,
          "xProjLabel": "p",
          "yProjLabel": "q",
          "showRightTriangle": true
        },
        {
          "deg": 125,
          "label": "90° + α",
          "pointLabel": "B",
          "color": "rose",
          "showProjections": false,
          "showRightTriangle": false
        }
      ]
    }
  },
  {
    "id": 49,
    "code": "TRG-049",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Substitusi Parameter pada Sudut Berelasi",
    "grade": "Kelas 10",
    "indicator": "Menyatakan hasil operasi beberapa fungsi trigonometri sudut berelasi dalam suatu parameter yang diketahui.",
    "question": "Diketahui $\\sin 28^\\circ = m$. Nilai dari $\\cos 118^\\circ + \\sin 208^\\circ - \\cos 298^\\circ$ yang dinyatakan dalam $m$ adalah ....",
    "options": {
      "A": "$3m$",
      "B": "$m$",
      "C": "$-m$",
      "D": "$-3m$",
      "E": "$-2m$"
    },
    "answer": "D",
    "explanation": "Nyatakan setiap sudut sebagai relasi terhadap $28^\\circ$:\n- $\\cos 118^\\circ = \\cos(90^\\circ + 28^\\circ) = -\\sin 28^\\circ = -m$ (Kuadran II, kosinus negatif)\n- $\\sin 208^\\circ = \\sin(180^\\circ + 28^\\circ) = -\\sin 28^\\circ = -m$ (Kuadran III, sinus negatif)\n- $\\cos 298^\\circ = \\cos(270^\\circ + 28^\\circ) = \\sin 28^\\circ = m$ (Kuadran IV, kosinus positif)\nSubstitusikan ketiga hasil tersebut:\n$$\\cos 118^\\circ + \\sin 208^\\circ - \\cos 298^\\circ = (-m) + (-m) - m = -3m$$\nJadi, jawaban yang benar adalah D.",
    "hasDiagram": false
  },
  {
    "id": 50,
    "code": "TRG-050",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Nilai Trigonometri Sudut Pembatas Kuadran",
    "grade": "Kelas 10",
    "indicator": "Menghitung nilai kombinasi linear sinus dan kosinus sudut-sudut pembatas kuadran (90°, 180°, 270°, 360°).",
    "question": "Nilai dari $3\\sin 270^\\circ - 4\\cos 180^\\circ + 2\\sin 90^\\circ - 5\\cos 360^\\circ$ adalah ....",
    "options": {
      "A": "$-10$",
      "B": "$-2$",
      "C": "$0$",
      "D": "$2$",
      "E": "$8$"
    },
    "answer": "B",
    "explanation": "Substitusikan nilai trigonometri sudut pembatas kuadran:\n- $\\sin 270^\\circ = -1$\n- $\\cos 180^\\circ = -1$\n- $\\sin 90^\\circ = 1$\n- $\\cos 360^\\circ = 1$\nHitung nilainya:\n$$3(-1) - 4(-1) + 2(1) - 5(1) = -3 + 4 + 2 - 5 = -2$$\nJadi, jawaban yang benar adalah B.",
    "hasDiagram": false
  },
  {
    "id": 51,
    "code": "TRG-051",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Aplikasi Koordinat Kutub dan Jarak Dua Titik",
    "grade": "Kelas 10",
    "indicator": "Menentukan jarak antara dua titik yang diketahui dalam koordinat kutub melalui konversi ke koordinat Kartesius.",
    "question": "Diketahui dua titik dinyatakan dalam koordinat kutub, yaitu $P(6,\\ 45^\\circ)$ dan $Q(8,\\ 135^\\circ)$. Jarak antara titik $P$ dan titik $Q$ adalah ....",
    "options": {
      "A": "$2\\sqrt{7}$",
      "B": "$8\\sqrt{2}$",
      "C": "$10$",
      "D": "$10\\sqrt{2}$",
      "E": "$14$"
    },
    "answer": "C",
    "explanation": "Konversi kedua titik ke koordinat Kartesius:\n- Titik $P(6,\\ 45^\\circ)$: $x_P = 6\\cos 45^\\circ = 3\\sqrt{2}$ dan $y_P = 6\\sin 45^\\circ = 3\\sqrt{2}$.\n- Titik $Q(8,\\ 135^\\circ)$: $x_Q = 8\\cos 135^\\circ = -4\\sqrt{2}$ dan $y_Q = 8\\sin 135^\\circ = 4\\sqrt{2}$.\nHitung jarak $PQ$ dengan rumus jarak dua titik:\n$$PQ = \\sqrt{(x_Q - x_P)^2 + (y_Q - y_P)^2} = \\sqrt{(-4\\sqrt{2} - 3\\sqrt{2})^2 + (4\\sqrt{2} - 3\\sqrt{2})^2}$$\n$$= \\sqrt{(-7\\sqrt{2})^2 + (\\sqrt{2})^2} = \\sqrt{98 + 2} = \\sqrt{100} = 10$$\n(Cara cepat: sudut $\\angle POQ = 135^\\circ - 45^\\circ = 90^\\circ$, sehingga $PQ = \\sqrt{6^2 + 8^2} = 10$.)\nJadi, jawaban yang benar adalah C.",
    "hasDiagram": false
  },
  {
    "id": 52,
    "code": "TRG-052",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Substitusi Parameter Pecahan Sudut Berelasi",
    "grade": "Kelas 10",
    "indicator": "Menganalisis relasi tangen beberapa sudut di Kuadran II untuk menyederhanakan bentuk pecahan dalam parameter.",
    "question": "Diketahui $\\tan 35^\\circ = k$. Bentuk nilai dari $\\frac{\\tan 145^\\circ - \\tan 125^\\circ}{1 + \\tan 145^\\circ \\cdot \\tan 125^\\circ}$ yang dinyatakan dalam $k$ adalah ....",
    "options": {
      "A": "$\\frac{k^2 - 1}{2k}$",
      "B": "$\\frac{1 + k^2}{2k}$",
      "C": "$\\frac{2k}{1 - k^2}$",
      "D": "$\\frac{1 - k^2}{k}$",
      "E": "$\\frac{1 - k^2}{2k}$"
    },
    "answer": "E",
    "explanation": "Nyatakan $\\tan 145^\\circ$ dan $\\tan 125^\\circ$ dalam $k = \\tan 35^\\circ$ menggunakan sudut berelasi:\n- $\\tan 145^\\circ = \\tan(180^\\circ - 35^\\circ) = -\\tan 35^\\circ = -k$\n- $\\tan 125^\\circ = \\tan(90^\\circ + 35^\\circ) = -\\cot 35^\\circ = -\\frac{1}{\\tan 35^\\circ} = -\\frac{1}{k}$\nSubstitusikan ke bentuk pecahan:\n$$\\frac{(-k) - \\left(-\\frac{1}{k}\\right)}{1 + (-k)\\left(-\\frac{1}{k}\\right)} = \\frac{\\frac{1}{k} - k}{1 + 1} = \\frac{\\frac{1 - k^2}{k}}{2} = \\frac{1 - k^2}{2k}$$\nJadi, jawaban yang benar adalah E.",
    "hasDiagram": false
  },
  {
    "id": 53,
    "code": "TRG-053",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Deret Sudut Berelasi Saling Menghilangkan",
    "grade": "Kelas 10",
    "indicator": "Menganalisis pasangan sudut berelasi pada dua deret trigonometri untuk menentukan nilai eksak penjumlahannya.",
    "question": "Nilai eksak dari $(\\cos 10^\\circ + \\cos 20^\\circ + \\cos 30^\\circ + \\ldots + \\cos 350^\\circ) + (\\sin 30^\\circ + \\sin 60^\\circ + \\sin 90^\\circ + \\ldots + \\sin 300^\\circ)$ adalah ....",
    "options": {
      "A": "$-1$",
      "B": "$-\\frac{1}{2}$",
      "C": "$0$",
      "D": "$\\frac{1}{2}$",
      "E": "$1$"
    },
    "answer": "B",
    "explanation": "Selesaikan masing-masing deret menggunakan sifat sudut berelasi:\n1. Deret pertama (kelipatan $10^\\circ$ dari $10^\\circ$ hingga $350^\\circ$):\n- Untuk $10^\\circ$ s.d. $170^\\circ$, gunakan $\\cos\\alpha + \\cos(180^\\circ - \\alpha) = 0$: pasangan $(10^\\circ, 170^\\circ), (20^\\circ, 160^\\circ), \\ldots, (80^\\circ, 100^\\circ)$ semuanya bernilai $0$, dan tersisa $\\cos 90^\\circ = 0$.\n- Untuk $190^\\circ$ s.d. $350^\\circ$, gunakan $\\cos(180^\\circ + \\alpha) + \\cos(360^\\circ - \\alpha) = -\\cos\\alpha + \\cos\\alpha = 0$: pasangan $(190^\\circ, 350^\\circ), \\ldots, (260^\\circ, 280^\\circ)$ semuanya bernilai $0$, dan tersisa $\\cos 270^\\circ = 0$.\n- Suku yang tersisa hanyalah $\\cos 180^\\circ = -1$. Jadi jumlah deret pertama $= -1$.\n2. Deret kedua (kelipatan $30^\\circ$ dari $30^\\circ$ hingga $300^\\circ$):\nGunakan $\\sin\\alpha + \\sin(360^\\circ - \\alpha) = 0$. Pasangan $(60^\\circ, 300^\\circ), (90^\\circ, 270^\\circ), (120^\\circ, 240^\\circ), (150^\\circ, 210^\\circ)$ masing-masing bernilai $0$, dan $\\sin 180^\\circ = 0$. Tersisa satu suku tanpa pasangan, yaitu $\\sin 30^\\circ = \\frac{1}{2}$.\n3. Total nilai ekspresi $= -1 + \\frac{1}{2} = -\\frac{1}{2}$.\nJadi, jawaban yang benar adalah B.",
    "hasDiagram": false
  },
  {
    "id": 54,
    "code": "TRG-054",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Analisis Dua Sudut pada Lingkaran Satuan dan Sudut Berelasi",
    "grade": "Kelas 10",
    "indicator": "Menentukan nilai ekspresi sudut berelasi majemuk dari dua sudut di Kuadran II dan Kuadran III yang digambarkan pada lingkaran satuan.",
    "question": "Perhatikan lingkaran satuan ($r = 1$) pada gambar berikut yang memuat titik $P\\left(-\\frac{3}{5}, y_1\\right)$ pada sudut $\\alpha$ di Kuadran II dan titik $Q\\left(x_2, -\\frac{5}{13}\\right)$ pada sudut $\\beta$ di Kuadran III. Nilai dari $\\sin(180^\\circ - \\alpha) \\cdot \\cos(270^\\circ - \\beta) + \\cos(180^\\circ + \\alpha) \\cdot \\sin(270^\\circ - \\beta)$ adalah ....",
    "options": {
      "A": "$\\frac{56}{65}$",
      "B": "$-\\frac{56}{65}$",
      "C": "$\\frac{16}{65}$",
      "D": "$-\\frac{16}{65}$",
      "E": "$\\frac{33}{65}$"
    },
    "answer": "A",
    "explanation": "1. Tentukan nilai sinus dan kosinus masing-masing sudut pada lingkaran satuan ($x^2 + y^2 = 1$):\n- Titik $P$ di Kuadran II ($y_1 > 0$): $\\cos\\alpha = -\\frac{3}{5}$ dan $\\sin\\alpha = y_1 = \\sqrt{1 - \\frac{9}{25}} = \\frac{4}{5}$.\n- Titik $Q$ di Kuadran III ($x_2 < 0$): $\\sin\\beta = -\\frac{5}{13}$ dan $\\cos\\beta = x_2 = -\\sqrt{1 - \\frac{25}{169}} = -\\frac{12}{13}$.\n2. Sederhanakan bentuk ekspresi dengan rumus sudut berelasi:\n- $\\sin(180^\\circ - \\alpha) = \\sin\\alpha = \\frac{4}{5}$\n- $\\cos(270^\\circ - \\beta) = -\\sin\\beta = -\\left(-\\frac{5}{13}\\right) = \\frac{5}{13}$\n- $\\cos(180^\\circ + \\alpha) = -\\cos\\alpha = -\\left(-\\frac{3}{5}\\right) = \\frac{3}{5}$\n- $\\sin(270^\\circ - \\beta) = -\\cos\\beta = -\\left(-\\frac{12}{13}\\right) = \\frac{12}{13}$\n3. Hitung nilai akhir:\n$$\\left(\\frac{4}{5}\\right)\\left(\\frac{5}{13}\\right) + \\left(\\frac{3}{5}\\right)\\left(\\frac{12}{13}\\right) = \\frac{20}{65} + \\frac{36}{65} = \\frac{56}{65}$$\nJadi, jawaban yang benar adalah A.",
    "hasDiagram": true,
    "diagram": {
      "type": "unit-circle",
      "caption": "Sudut α (Kuadran II) dan sudut β (Kuadran III) pada lingkaran satuan",
      "radiusLabel": "r = 1",
      "showQuadrants": true,
      "angles": [
        {
          "deg": 127,
          "label": "α",
          "pointLabel": "P(−3/5, y₁)",
          "color": "indigo",
          "showProjections": true,
          "xProjLabel": "−3/5",
          "yProjLabel": "y₁",
          "showRightTriangle": true
        },
        {
          "deg": 203,
          "label": "β",
          "pointLabel": "Q(x₂, −5/13)",
          "color": "rose",
          "showProjections": true,
          "xProjLabel": "x₂",
          "yProjLabel": "−5/13",
          "showRightTriangle": true
        }
      ]
    }
  },
  {
    "id": 55,
    "code": "TRG-055",
    "level": "L3",
    "cognitiveTag": "C5 (Mengevaluasi)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Evaluasi Pernyataan Kuadran dan Sudut Berelasi Parametrik",
    "grade": "Kelas 10",
    "indicator": "Mengevaluasi kebenaran beberapa pernyataan mengenai kuadran dan sudut berelasi dari fungsi trigonometri parametrik.",
    "question": "Diketahui sudut $\\theta$ memenuhi $\\sin\\theta = -\\frac{a}{\\sqrt{a^2 + b^2}}$ dan $\\tan\\theta = \\frac{a}{b}$ dengan $a > 0$ dan $b > 0$. Perhatikan empat pernyataan berikut:\n(1) Sudut $\\theta$ terletak di Kuadran III.\n(2) $\\cos\\theta = -\\frac{b}{\\sqrt{a^2 + b^2}}$.\n(3) $\\cos(90^\\circ + \\theta) = -\\frac{a}{\\sqrt{a^2 + b^2}}$.\n(4) $\\sec(180^\\circ - \\theta) = \\frac{\\sqrt{a^2 + b^2}}{b}$.\nPernyataan yang benar adalah ....",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1), (2), dan (3)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (4)",
      "E": "(1), (2), (3), dan (4)"
    },
    "answer": "D",
    "explanation": "Karena $a > 0$ dan $b > 0$, diperoleh $\\sin\\theta < 0$ dan $\\tan\\theta > 0$.\n- Pernyataan (1): Sudut dengan sinus negatif dan tangen positif berada di Kuadran III (BENAR).\n- Pernyataan (2): $\\cos\\theta = \\frac{\\sin\\theta}{\\tan\\theta} = \\frac{-a/\\sqrt{a^2 + b^2}}{a/b} = -\\frac{b}{\\sqrt{a^2 + b^2}}$ (BENAR).\n- Pernyataan (3): $\\cos(90^\\circ + \\theta) = -\\sin\\theta = -\\left(-\\frac{a}{\\sqrt{a^2 + b^2}}\\right) = \\frac{a}{\\sqrt{a^2 + b^2}}$, bukan negatif (SALAH).\n- Pernyataan (4): $\\cos(180^\\circ - \\theta) = -\\cos\\theta = \\frac{b}{\\sqrt{a^2 + b^2}}$, sehingga $\\sec(180^\\circ - \\theta) = \\frac{\\sqrt{a^2 + b^2}}{b}$ (BENAR).\nJadi, pernyataan yang benar adalah (1), (2), dan (4), yaitu jawaban D.",
    "hasDiagram": false
  },
  {
    "id": 56,
    "code": "TRG-056",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Pola Periodik dan Sudut Koterminal pada Barisan",
    "grade": "Kelas 10",
    "indicator": "Menganalisis sifat periodik sudut koterminal untuk menentukan nilai suku berindeks besar pada barisan trigonometri.",
    "question": "Suatu barisan bilangan didefinisikan dengan rumus $u_n = \\sin(60^\\circ \\cdot n) + \\cos(90^\\circ \\cdot n)$ untuk setiap bilangan asli $n$. Nilai dari $u_{2026} + u_{2027}$ adalah ....",
    "options": {
      "A": "$-1$",
      "B": "$-1 - \\sqrt{3}$",
      "C": "$1 - \\sqrt{3}$",
      "D": "$-1 + \\sqrt{3}$",
      "E": "$-1 - \\frac{1}{2}\\sqrt{3}$"
    },
    "answer": "B",
    "explanation": "Perhatikan periode masing-masing suku terhadap $360^\\circ$:\n- $\\sin(60^\\circ \\cdot n)$ berulang setiap $6$ suku (karena $60^\\circ \\times 6 = 360^\\circ$).\n- $\\cos(90^\\circ \\cdot n)$ berulang setiap $4$ suku (karena $90^\\circ \\times 4 = 360^\\circ$).\n1. Untuk $n = 2026$: $2026 = 6 \\times 337 + 4$ dan $2026 = 4 \\times 506 + 2$.\n$$u_{2026} = \\sin(60^\\circ \\times 4) + \\cos(90^\\circ \\times 2) = \\sin 240^\\circ + \\cos 180^\\circ = -\\frac{1}{2}\\sqrt{3} - 1$$\n2. Untuk $n = 2027$: $2027 = 6 \\times 337 + 5$ dan $2027 = 4 \\times 506 + 3$.\n$$u_{2027} = \\sin(60^\\circ \\times 5) + \\cos(90^\\circ \\times 3) = \\sin 300^\\circ + \\cos 270^\\circ = -\\frac{1}{2}\\sqrt{3} + 0 = -\\frac{1}{2}\\sqrt{3}$$\n3. Jumlahkan keduanya:\n$$u_{2026} + u_{2027} = \\left(-\\frac{1}{2}\\sqrt{3} - 1\\right) + \\left(-\\frac{1}{2}\\sqrt{3}\\right) = -1 - \\sqrt{3}$$\nJadi, jawaban yang benar adalah B.",
    "hasDiagram": false
  },
  {
    "id": 57,
    "code": "TRG-057",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Ekspresi Aljabar Sudut Berelasi Lintas Kuadran",
    "grade": "Kelas 10",
    "indicator": "Menyatakan nilai pecahan yang memuat sinus, tangen, dan kosinus sudut di Kuadran II, III, dan IV dalam parameter kosinus sudut lancip.",
    "question": "Diketahui $\\cos 22^\\circ = p$ dengan $0 < p < 1$. Nilai dari $\\frac{\\sin 248^\\circ \\cdot \\tan 112^\\circ}{\\cos 338^\\circ}$ yang dinyatakan dalam $p$ adalah ....",
    "options": {
      "A": "$-\\frac{p}{\\sqrt{1 - p^2}}$",
      "B": "$-\\frac{\\sqrt{1 - p^2}}{p}$",
      "C": "$\\frac{\\sqrt{1 - p^2}}{p}$",
      "D": "$\\frac{p}{\\sqrt{1 - p^2}}$",
      "E": "$\\frac{p^2}{\\sqrt{1 - p^2}}$"
    },
    "answer": "D",
    "explanation": "Dari $\\cos 22^\\circ = p$ (Kuadran I), diperoleh $\\sin 22^\\circ = \\sqrt{1 - p^2}$ dan $\\cot 22^\\circ = \\frac{\\cos 22^\\circ}{\\sin 22^\\circ} = \\frac{p}{\\sqrt{1 - p^2}}$.\nUbah setiap faktor dengan rumus sudut berelasi terhadap $22^\\circ$:\n- $\\sin 248^\\circ = \\sin(270^\\circ - 22^\\circ) = -\\cos 22^\\circ = -p$ (Kuadran III)\n- $\\tan 112^\\circ = \\tan(90^\\circ + 22^\\circ) = -\\cot 22^\\circ = -\\frac{p}{\\sqrt{1 - p^2}}$ (Kuadran II)\n- $\\cos 338^\\circ = \\cos(360^\\circ - 22^\\circ) = \\cos 22^\\circ = p$ (Kuadran IV)\nSubstitusikan ke ekspresi pecahan:\n$$\\frac{(-p)\\left(-\\frac{p}{\\sqrt{1 - p^2}}\\right)}{p} = \\frac{\\frac{p^2}{\\sqrt{1 - p^2}}}{p} = \\frac{p}{\\sqrt{1 - p^2}}$$\nJadi, jawaban yang benar adalah D.",
    "hasDiagram": false
  },
  {
    "id": 58,
    "code": "TRG-058",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Pemodelan Rotasi Sudut Negatif dan Koordinat Kutub",
    "grade": "Kelas 10",
    "indicator": "Menganalisis rotasi searah jarum jam dan koordinat titik pada lingkaran untuk menentukan jarak lurus perpindahan posisi.",
    "question": "Perhatikan diagram lintasan melingkar ujung lengan derek (crane) berjari-jari $r = 12\\text{ m}$ dengan pusat di $O(0, 0)$ berikut. Ujung lengan mula-mula berada di titik $A$ pada sudut $30^\\circ$, lalu berputar searah jarum jam sebesar $150^\\circ$ hingga berhenti di titik $B$. Jarak lurus dari titik $A$ ke titik $B$ adalah ....",
    "options": {
      "A": "$12\\sqrt{2}\\text{ m}$",
      "B": "$12\\sqrt{3}\\text{ m}$",
      "C": "$6(\\sqrt{6} - \\sqrt{2})\\text{ m}$",
      "D": "$12(\\sqrt{3} + 1)\\text{ m}$",
      "E": "$6(\\sqrt{2} + \\sqrt{6})\\text{ m}$"
    },
    "answer": "E",
    "explanation": "1. Tentukan koordinat Kartesius titik awal $A(12,\\ 30^\\circ)$:\n$$x_A = 12\\cos 30^\\circ = 6\\sqrt{3}, \\qquad y_A = 12\\sin 30^\\circ = 6$$\n2. Rotasi searah jarum jam berarti sudut berkurang: $\\theta_B = 30^\\circ - 150^\\circ = -120^\\circ$ (koterminal dengan $240^\\circ$ di Kuadran III). Koordinat titik $B$ adalah:\n$$x_B = 12\\cos(-120^\\circ) = 12\\left(-\\frac{1}{2}\\right) = -6, \\qquad y_B = 12\\sin(-120^\\circ) = 12\\left(-\\frac{1}{2}\\sqrt{3}\\right) = -6\\sqrt{3}$$\n3. Hitung selisih koordinat:\n$$x_B - x_A = -6 - 6\\sqrt{3} = -6(1 + \\sqrt{3}), \\qquad y_B - y_A = -6\\sqrt{3} - 6 = -6(1 + \\sqrt{3})$$\n4. Jarak lurus $AB$ adalah:\n$$AB = \\sqrt{[-6(1 + \\sqrt{3})]^2 + [-6(1 + \\sqrt{3})]^2} = \\sqrt{2 \\cdot 36(1 + \\sqrt{3})^2} = 6\\sqrt{2}(1 + \\sqrt{3}) = 6(\\sqrt{2} + \\sqrt{6})\\text{ m}$$\nJadi, jawaban yang benar adalah E.",
    "hasDiagram": true,
    "diagram": {
      "type": "unit-circle",
      "caption": "Lintasan melingkar lengan derek (r = 12 m) dari posisi A(30°) berputar searah jarum jam 150° ke B",
      "radiusLabel": "r = 12 m",
      "showQuadrants": true,
      "angles": [
        {
          "deg": 30,
          "label": "30°",
          "pointLabel": "A",
          "color": "indigo",
          "showProjections": true,
          "showRightTriangle": false
        },
        {
          "deg": 240,
          "label": "θ",
          "pointLabel": "B",
          "color": "rose",
          "showProjections": true,
          "showRightTriangle": false
        }
      ]
    }
  },
  {
    "id": 59,
    "code": "TRG-059",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Sudut Berelasi pada Segitiga Tumpul",
    "grade": "Kelas 10",
    "indicator": "Menganalisis sifat jumlah sudut segitiga dan tanda fungsi sudut tumpul untuk menghitung nilai ekspresi trigonometri.",
    "question": "Pada segitiga $ABC$, berlaku $A + B + C = 180^\\circ$. Jika diketahui $\\sin A = \\frac{12}{13}$ dengan $A$ adalah sudut tumpul dan $\\cos C = \\frac{4}{5}$, maka nilai dari $\\cos(A + B) - \\sin(B + C) + \\tan(180^\\circ - A)$ adalah ....",
    "options": {
      "A": "$-\\frac{268}{65}$",
      "B": "$-\\frac{44}{65}$",
      "C": "$\\frac{44}{65}$",
      "D": "$\\frac{164}{65}$",
      "E": "$\\frac{268}{65}$"
    },
    "answer": "C",
    "explanation": "1. Karena $A$ sudut tumpul (Kuadran II) dengan $\\sin A = \\frac{12}{13}$, maka $\\cos A = -\\frac{5}{13}$ dan $\\tan A = \\frac{12/13}{-5/13} = -\\frac{12}{5}$.\n2. Gunakan sifat $A + B + C = 180^\\circ$, sehingga $A + B = 180^\\circ - C$ dan $B + C = 180^\\circ - A$:\n- $\\cos(A + B) = \\cos(180^\\circ - C) = -\\cos C = -\\frac{4}{5}$\n- $\\sin(B + C) = \\sin(180^\\circ - A) = \\sin A = \\frac{12}{13}$\n- $\\tan(180^\\circ - A) = -\\tan A = -\\left(-\\frac{12}{5}\\right) = \\frac{12}{5}$\n3. Substitusikan ke ekspresi yang ditanyakan:\n$$-\\frac{4}{5} - \\frac{12}{13} + \\frac{12}{5} = \\frac{8}{5} - \\frac{12}{13} = \\frac{104 - 60}{65} = \\frac{44}{65}$$\nJadi, jawaban yang benar adalah C.",
    "hasDiagram": false
  },
  {
    "id": 60,
    "code": "TRG-060",
    "level": "L3",
    "cognitiveTag": "C6 (Mencipta)",
    "topicId": 2,
    "topic": "Sudut Istimewa & Sudut Berelasi di Empat Kuadran",
    "subtopic": "Sintesis Aljabar Trigonometri dan Sudut Berelasi Kuadran II",
    "grade": "Kelas 10",
    "indicator": "Menyintesis persamaan jumlah sinus-kosinus di Kuadran II dan rumus sudut berelasi untuk menentukan nilai ekspresi tangen dan sekan.",
    "question": "Diketahui $\\alpha$ adalah sudut di Kuadran II yang memenuhi persamaan $\\sin\\alpha + \\cos\\alpha = \\frac{1}{5}$. Nilai dari $\\tan(180^\\circ - \\alpha) + \\sec(360^\\circ - \\alpha)$ adalah ....",
    "options": {
      "A": "$-\\frac{1}{3}$",
      "B": "$\\frac{1}{3}$",
      "C": "$-\\frac{1}{2}$",
      "D": "$-3$",
      "E": "$3$"
    },
    "answer": "A",
    "explanation": "1. Kuadratkan kedua ruas $\\sin\\alpha + \\cos\\alpha = \\frac{1}{5}$:\n$$\\sin^2\\alpha + 2\\sin\\alpha\\cos\\alpha + \\cos^2\\alpha = \\frac{1}{25} \\implies 1 + 2\\sin\\alpha\\cos\\alpha = \\frac{1}{25} \\implies 2\\sin\\alpha\\cos\\alpha = -\\frac{24}{25}$$\n2. Hitung $(\\sin\\alpha - \\cos\\alpha)^2$:\n$$(\\sin\\alpha - \\cos\\alpha)^2 = 1 - 2\\sin\\alpha\\cos\\alpha = 1 - \\left(-\\frac{24}{25}\\right) = \\frac{49}{25}$$\nKarena $\\alpha$ di Kuadran II ($\\sin\\alpha > 0$ dan $\\cos\\alpha < 0$), maka $\\sin\\alpha - \\cos\\alpha > 0$, sehingga $\\sin\\alpha - \\cos\\alpha = \\frac{7}{5}$.\n3. Selesaikan sistem $\\sin\\alpha + \\cos\\alpha = \\frac{1}{5}$ dan $\\sin\\alpha - \\cos\\alpha = \\frac{7}{5}$:\nDiperoleh $\\sin\\alpha = \\frac{4}{5}$ dan $\\cos\\alpha = -\\frac{3}{5}$, sehingga $\\tan\\alpha = -\\frac{4}{3}$ dan $\\sec\\alpha = -\\frac{5}{3}$.\n4. Gunakan rumus sudut berelasi (berlaku untuk semua sudut $\\alpha$):\n$$\\tan(180^\\circ - \\alpha) + \\sec(360^\\circ - \\alpha) = -\\tan\\alpha + \\sec\\alpha = -\\left(-\\frac{4}{3}\\right) + \\left(-\\frac{5}{3}\\right) = \\frac{4}{3} - \\frac{5}{3} = -\\frac{1}{3}$$\nJadi, jawaban yang benar adalah A.",
    "hasDiagram": false
  }
];
