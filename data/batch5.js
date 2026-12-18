window.TRIG_BANK_BATCHES = window.TRIG_BANK_BATCHES || {};
window.TRIG_BANK_BATCHES.batch5 = [
  {
    "id": 241,
    "code": "TRG-241",
    "level": "L1",
    "cognitiveTag": "C1 (Mengingat)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Rumus Sudut Rangkap Kosinus",
    "grade": "Kelas 11",
    "indicator": "Mengidentifikasi bentuk-bentuk identitas sudut rangkap kosinus yang ekuivalen.",
    "question": "Manakah di antara bentuk trigonometri berikut yang **tidak** ekuivalen dengan $\\cos 2\\alpha$ untuk setiap sudut $\\alpha$ yang terdefinisi?",
    "options": {
      "A": "$\\cos^2 \\alpha - \\sin^2 \\alpha$",
      "B": "$2\\sin^2 \\alpha - 1$",
      "C": "$2\\cos^2 \\alpha - 1$",
      "D": "$1 - 2\\sin^2 \\alpha$",
      "E": "$\\frac{1 - \\tan^2 \\alpha}{1 + \\tan^2 \\alpha}$"
    },
    "answer": "B",
    "explanation": "Rumus sudut rangkap kosinus memiliki tiga bentuk dasar:\n1. $\\cos 2\\alpha = \\cos^2 \\alpha - \\sin^2 \\alpha$ (opsi A benar).\n2. Dengan substitusi $\\sin^2 \\alpha = 1 - \\cos^2 \\alpha$, diperoleh $\\cos 2\\alpha = 2\\cos^2 \\alpha - 1$ (opsi C benar).\n3. Dengan substitusi $\\cos^2 \\alpha = 1 - \\sin^2 \\alpha$, diperoleh $\\cos 2\\alpha = 1 - 2\\sin^2 \\alpha$ (opsi D benar).\n4. Selain itu, $\\frac{1 - \\tan^2 \\alpha}{1 + \\tan^2 \\alpha} = \\frac{1 - \\frac{\\sin^2 \\alpha}{\\cos^2 \\alpha}}{\\frac{1}{\\cos^2 \\alpha}} = \\cos^2 \\alpha - \\sin^2 \\alpha = \\cos 2\\alpha$ (opsi E benar).\nSementara itu, $2\\sin^2 \\alpha - 1 = -(1 - 2\\sin^2 \\alpha) = -\\cos 2\\alpha$, sehingga tidak ekuivalen dengan $\\cos 2\\alpha$.\nJadi, jawaban yang tepat adalah B.",
    "hasDiagram": false
  },
  {
    "id": 242,
    "code": "TRG-242",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Rumus Sudut Rangkap Sinus",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai eksak ekspresi trigonometri menggunakan rumus sudut rangkap sinus.",
    "question": "Nilai eksak dari $4\\sin 22{,}5^\\circ \\cos 22{,}5^\\circ$ adalah ....",
    "options": {
      "A": "$\\frac{1}{2}\\sqrt{2}$",
      "B": "$1$",
      "C": "$\\frac{1}{2}\\sqrt{3}$",
      "D": "$\\sqrt{2}$",
      "E": "$2\\sqrt{2}$"
    },
    "answer": "D",
    "explanation": "Gunakan rumus sudut rangkap sinus $\\sin 2\\alpha = 2\\sin \\alpha \\cos \\alpha$:\n$$4\\sin 22{,}5^\\circ \\cos 22{,}5^\\circ = 2\\left(2\\sin 22{,}5^\\circ \\cos 22{,}5^\\circ\\right)$$\n$$= 2\\sin\\left(2 \\times 22{,}5^\\circ\\right) = 2\\sin 45^\\circ$$\n$$= 2 \\cdot \\frac{1}{2}\\sqrt{2} = \\sqrt{2}$$\nJadi, jawaban yang tepat adalah D.",
    "hasDiagram": false
  },
  {
    "id": 243,
    "code": "TRG-243",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Rumus Sudut Rangkap Tangen",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai $\\tan 2\\alpha$ jika nilai $\\tan \\alpha$ diketahui.",
    "question": "Jika $\\tan \\alpha = \\frac{1}{3}$, maka nilai dari $\\tan 2\\alpha$ adalah ....",
    "options": {
      "A": "$\\frac{3}{4}$",
      "B": "$\\frac{2}{3}$",
      "C": "$\\frac{3}{5}$",
      "D": "$\\frac{4}{3}$",
      "E": "$\\frac{3}{2}$"
    },
    "answer": "A",
    "explanation": "Gunakan rumus sudut rangkap tangen $\\tan 2\\alpha = \\frac{2\\tan \\alpha}{1 - \\tan^2 \\alpha}$:\n$$\\tan 2\\alpha = \\frac{2\\left(\\frac{1}{3}\\right)}{1 - \\left(\\frac{1}{3}\\right)^2} = \\frac{\\frac{2}{3}}{1 - \\frac{1}{9}} = \\frac{\\frac{2}{3}}{\\frac{8}{9}}$$\n$$\\tan 2\\alpha = \\frac{2}{3} \\times \\frac{9}{8} = \\frac{18}{24} = \\frac{3}{4}$$\nJadi, jawaban yang tepat adalah A.",
    "hasDiagram": false
  },
  {
    "id": 244,
    "code": "TRG-244",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Rumus Sudut Pertengahan",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai kosinus sudut pertengahan dari sudut lancip menggunakan rumus setengah sudut.",
    "question": "Diketahui $\\cos \\alpha = \\frac{7}{25}$ dengan $\\alpha$ merupakan sudut lancip ($0^\\circ < \\alpha < 90^\\circ$). Nilai dari $\\cos \\frac{\\alpha}{2}$ adalah ....",
    "options": {
      "A": "$\\frac{3}{5}$",
      "B": "$\\frac{7}{10}$",
      "C": "$\\frac{12}{25}$",
      "D": "$\\frac{16}{25}$",
      "E": "$\\frac{4}{5}$"
    },
    "answer": "E",
    "explanation": "Karena $0^\\circ < \\alpha < 90^\\circ$, maka $0^\\circ < \\frac{\\alpha}{2} < 45^\\circ$ (kuadran I), sehingga $\\cos \\frac{\\alpha}{2} > 0$.\nGunakan rumus sudut pertengahan kosinus:\n$$\\cos \\frac{\\alpha}{2} = \\sqrt{\\frac{1 + \\cos \\alpha}{2}} = \\sqrt{\\frac{1 + \\frac{7}{25}}{2}}$$\n$$= \\sqrt{\\frac{\\frac{32}{25}}{2}} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$$\nJadi, jawaban yang tepat adalah E.",
    "hasDiagram": false
  },
  {
    "id": 245,
    "code": "TRG-245",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Rumus Perkalian ke Penjumlahan",
    "grade": "Kelas 11",
    "indicator": "Mengubah bentuk perkalian sinus dan kosinus menjadi bentuk penjumlahan.",
    "question": "Bentuk penjumlahan yang ekuivalen dengan $2\\sin 5x \\cos 2x$ adalah ....",
    "options": {
      "A": "$\\sin 7x - \\sin 3x$",
      "B": "$\\cos 7x + \\cos 3x$",
      "C": "$\\sin 7x + \\sin 3x$",
      "D": "$\\cos 7x - \\cos 3x$",
      "E": "$2\\sin 7x + 2\\sin 3x$"
    },
    "answer": "C",
    "explanation": "Gunakan rumus perkalian ke penjumlahan:\n$$2\\sin A \\cos B = \\sin(A + B) + \\sin(A - B)$$\nDengan $A = 5x$ dan $B = 2x$, diperoleh:\n$$2\\sin 5x \\cos 2x = \\sin(5x + 2x) + \\sin(5x - 2x) = \\sin 7x + \\sin 3x$$\nJadi, jawaban yang tepat adalah C.",
    "hasDiagram": false
  },
  {
    "id": 246,
    "code": "TRG-246",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Aplikasi Sudut Rangkap pada Segitiga Sama Kaki",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai $\\sin 2\\theta$ dari unsur-unsur segitiga sama kaki yang disajikan pada gambar.",
    "question": "Perhatikan gambar segitiga sama kaki $ABC$ berikut dengan $AC = BC = 10\\text{ cm}$, alas $AB = 12\\text{ cm}$, dan garis tinggi $CD = 8\\text{ cm}$. Jika besar sudut puncak $\\angle ACB = 2\\theta$, maka nilai $\\sin 2\\theta$ adalah ....",
    "options": {
      "A": "$\\frac{24}{25}$",
      "B": "$\\frac{12}{25}$",
      "C": "$\\frac{7}{25}$",
      "D": "$\\frac{6}{5}$",
      "E": "$\\frac{8}{5}$"
    },
    "answer": "A",
    "explanation": "Pada segitiga sama kaki $ABC$, garis tinggi $CD$ membagi alas $AB$ dan sudut puncak $\\angle ACB = 2\\theta$ sama besar, sehingga $AD = \\frac{1}{2}AB = 6\\text{ cm}$ dan $\\angle ACD = \\theta$.\nDari segitiga siku-siku $ADC$:\n$$\\sin \\theta = \\frac{AD}{AC} = \\frac{6}{10} = \\frac{3}{5}, \\quad \\cos \\theta = \\frac{CD}{AC} = \\frac{8}{10} = \\frac{4}{5}$$\nDengan rumus sudut rangkap sinus:\n$$\\sin 2\\theta = 2\\sin \\theta \\cos \\theta = 2\\left(\\frac{3}{5}\\right)\\left(\\frac{4}{5}\\right) = \\frac{24}{25}$$\nJadi, jawaban yang tepat adalah A.",
    "hasDiagram": true,
    "diagram": {
      "type": "general-triangle",
      "caption": "Segitiga sama kaki ABC dengan garis tinggi CD",
      "vertices": ["A", "B", "C"],
      "sidesRatio": [12, 10, 10],
      "sideLabels": {
        "AB": "12 cm",
        "BC": "10 cm",
        "AC": "10 cm"
      },
      "angleLabels": {
        "C": "2θ"
      },
      "altitudeFromC": {
        "footLabel": "D",
        "lengthLabel": "8 cm",
        "showRightAngle": true
      },
      "fill": true
    }
  },
  {
    "id": 247,
    "code": "TRG-247",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Rumus Sudut Rangkap di Kuadran II",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai $\\sin 2\\alpha$ dengan memperhatikan tanda perbandingan trigonometri di kuadran II.",
    "question": "Diketahui $\\sin \\alpha = \\frac{5}{13}$ dengan $\\alpha$ berada di kuadran II ($90^\\circ < \\alpha < 180^\\circ$). Nilai dari $\\sin 2\\alpha$ adalah ....",
    "options": {
      "A": "$\\frac{120}{169}$",
      "B": "$\\frac{119}{169}$",
      "C": "$-\\frac{120}{169}$",
      "D": "$-\\frac{119}{169}$",
      "E": "$-\\frac{60}{169}$"
    },
    "answer": "C",
    "explanation": "Karena $\\alpha$ berada di kuadran II, maka $\\cos \\alpha < 0$.\nDengan identitas Pythagoras:\n$$\\cos \\alpha = -\\sqrt{1 - \\sin^2 \\alpha} = -\\sqrt{1 - \\left(\\frac{5}{13}\\right)^2} = -\\sqrt{\\frac{144}{169}} = -\\frac{12}{13}$$\nSubstitusikan ke rumus sudut rangkap sinus:\n$$\\sin 2\\alpha = 2\\sin \\alpha \\cos \\alpha = 2\\left(\\frac{5}{13}\\right)\\left(-\\frac{12}{13}\\right) = -\\frac{120}{169}$$\nJadi, jawaban yang tepat adalah C.",
    "hasDiagram": false
  },
  {
    "id": 248,
    "code": "TRG-248",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Rumus Sudut Rangkap Tiga",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai $\\cos 3\\alpha$ menggunakan rumus sudut rangkap tiga.",
    "question": "Jika $\\cos \\alpha = \\frac{1}{3}$, maka nilai dari $\\cos 3\\alpha$ adalah ....",
    "options": {
      "A": "$\\frac{23}{27}$",
      "B": "$-\\frac{7}{9}$",
      "C": "$\\frac{1}{27}$",
      "D": "$-\\frac{11}{27}$",
      "E": "$-\\frac{23}{27}$"
    },
    "answer": "E",
    "explanation": "Gunakan rumus sudut rangkap tiga kosinus:\n$$\\cos 3\\alpha = 4\\cos^3 \\alpha - 3\\cos \\alpha$$\nSubstitusikan $\\cos \\alpha = \\frac{1}{3}$:\n$$\\cos 3\\alpha = 4\\left(\\frac{1}{3}\\right)^3 - 3\\left(\\frac{1}{3}\\right) = 4\\left(\\frac{1}{27}\\right) - 1 = \\frac{4}{27} - \\frac{27}{27} = -\\frac{23}{27}$$\nJadi, jawaban yang tepat adalah E.",
    "hasDiagram": false
  },
  {
    "id": 249,
    "code": "TRG-249",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Nilai Eksak Sudut Pertengahan",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai eksak kosinus sudut $112{,}5^\\circ$ menggunakan rumus setengah sudut dan tanda kuadran.",
    "question": "Dengan memanfaatkan rumus sudut pertengahan, nilai eksak dari $\\cos 112{,}5^\\circ$ adalah ....",
    "options": {
      "A": "$\\frac{1}{2}\\sqrt{2 - \\sqrt{2}}$",
      "B": "$-\\frac{1}{2}\\sqrt{2 - \\sqrt{2}}$",
      "C": "$-\\frac{1}{2}\\sqrt{2 + \\sqrt{2}}$",
      "D": "$\\frac{1}{2}\\sqrt{2 + \\sqrt{2}}$",
      "E": "$1 - \\frac{1}{2}\\sqrt{2}$"
    },
    "answer": "B",
    "explanation": "Perhatikan bahwa $112{,}5^\\circ = \\frac{225^\\circ}{2}$ berada di kuadran II, sehingga $\\cos 112{,}5^\\circ < 0$.\nDiketahui $\\cos 225^\\circ = -\\cos 45^\\circ = -\\frac{\\sqrt{2}}{2}$.\nDengan rumus setengah sudut kosinus:\n$$\\cos 112{,}5^\\circ = -\\sqrt{\\frac{1 + \\cos 225^\\circ}{2}} = -\\sqrt{\\frac{1 - \\frac{\\sqrt{2}}{2}}{2}} = -\\sqrt{\\frac{2 - \\sqrt{2}}{4}} = -\\frac{1}{2}\\sqrt{2 - \\sqrt{2}}$$\nJadi, jawaban yang tepat adalah B.",
    "hasDiagram": false
  },
  {
    "id": 250,
    "code": "TRG-250",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Sudut Pertengahan dan Penentuan Kuadran",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai $\\tan \\frac{\\alpha}{2}$ dari suatu sudut di kuadran III.",
    "question": "Diketahui $\\sin \\alpha = -\\frac{4}{5}$ untuk $180^\\circ < \\alpha < 270^\\circ$. Nilai dari $\\tan \\frac{\\alpha}{2}$ adalah ....",
    "options": {
      "A": "$2$",
      "B": "$\\frac{1}{2}$",
      "C": "$-\\frac{1}{2}$",
      "D": "$-2$",
      "E": "$-4$"
    },
    "answer": "D",
    "explanation": "Karena $180^\\circ < \\alpha < 270^\\circ$ (kuadran III), maka $\\cos \\alpha < 0$:\n$$\\cos \\alpha = -\\sqrt{1 - \\left(-\\frac{4}{5}\\right)^2} = -\\frac{3}{5}$$\nSelain itu, $90^\\circ < \\frac{\\alpha}{2} < 135^\\circ$ (kuadran II), sehingga $\\tan \\frac{\\alpha}{2} < 0$.\nGunakan rumus tangen sudut pertengahan $\\tan \\frac{\\alpha}{2} = \\frac{1 - \\cos \\alpha}{\\sin \\alpha}$:\n$$\\tan \\frac{\\alpha}{2} = \\frac{1 - \\left(-\\frac{3}{5}\\right)}{-\\frac{4}{5}} = \\frac{\\frac{8}{5}}{-\\frac{4}{5}} = -2$$\nJadi, jawaban yang tepat adalah D.",
    "hasDiagram": false
  },
  {
    "id": 251,
    "code": "TRG-251",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Konversi Penjumlahan ke Perkalian",
    "grade": "Kelas 11",
    "indicator": "Menyederhanakan bentuk pecahan trigonometri menggunakan rumus penjumlahan ke perkalian.",
    "question": "Bentuk sederhana dari $\\frac{\\sin 7x + \\sin 3x}{\\cos 7x + \\cos 3x}$ untuk $\\cos 5x \\neq 0$ dan $\\cos 2x \\neq 0$ adalah ....",
    "options": {
      "A": "$\\tan 5x$",
      "B": "$\\cot 5x$",
      "C": "$\\tan 2x$",
      "D": "$\\tan 10x$",
      "E": "$-\\tan 5x$"
    },
    "answer": "A",
    "explanation": "Ubah pembilang dan penyebut menggunakan rumus penjumlahan ke perkalian:\n- Pembilang: $\\sin 7x + \\sin 3x = 2\\sin\\left(\\frac{7x + 3x}{2}\\right)\\cos\\left(\\frac{7x - 3x}{2}\\right) = 2\\sin 5x \\cos 2x$\n- Penyebut: $\\cos 7x + \\cos 3x = 2\\cos\\left(\\frac{7x + 3x}{2}\\right)\\cos\\left(\\frac{7x - 3x}{2}\\right) = 2\\cos 5x \\cos 2x$\nSehingga diperoleh:\n$$\\frac{\\sin 7x + \\sin 3x}{\\cos 7x + \\cos 3x} = \\frac{2\\sin 5x \\cos 2x}{2\\cos 5x \\cos 2x} = \\frac{\\sin 5x}{\\cos 5x} = \\tan 5x$$\nJadi, jawaban yang tepat adalah A.",
    "hasDiagram": false
  },
  {
    "id": 252,
    "code": "TRG-252",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Konversi Perkalian ke Penjumlahan",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai eksak hasil kali dua fungsi trigonometri sudut non-istimewa menggunakan rumus perkalian ke penjumlahan.",
    "question": "Nilai eksak dari $4\\sin 52{,}5^\\circ \\cos 7{,}5^\\circ$ adalah ....",
    "options": {
      "A": "$\\frac{1}{2}(\\sqrt{3} + \\sqrt{2})$",
      "B": "$\\sqrt{3} - \\sqrt{2}$",
      "C": "$\\frac{1}{2}(\\sqrt{6} + \\sqrt{2})$",
      "D": "$\\sqrt{6} + \\sqrt{2}$",
      "E": "$\\sqrt{3} + \\sqrt{2}$"
    },
    "answer": "E",
    "explanation": "Gunakan rumus $2\\sin A \\cos B = \\sin(A + B) + \\sin(A - B)$:\n$$4\\sin 52{,}5^\\circ \\cos 7{,}5^\\circ = 2\\left(2\\sin 52{,}5^\\circ \\cos 7{,}5^\\circ\\right)$$\n$$= 2\\left[\\sin(52{,}5^\\circ + 7{,}5^\\circ) + \\sin(52{,}5^\\circ - 7{,}5^\\circ)\\right]$$\n$$= 2(\\sin 60^\\circ + \\sin 45^\\circ) = 2\\left(\\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{2}}{2}\\right) = \\sqrt{3} + \\sqrt{2}$$\nJadi, jawaban yang tepat adalah E.",
    "hasDiagram": false
  },
  {
    "id": 253,
    "code": "TRG-253",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Aplikasi Sudut Rangkap pada Geometri Lingkaran",
    "grade": "Kelas 11",
    "indicator": "Menentukan luas segitiga pusat lingkaran dengan mengaitkan sudut keliling, sudut pusat, dan rumus sudut rangkap sinus.",
    "question": "Perhatikan gambar lingkaran berpusat di $O$ dengan jari-jari $OA = OB = 13\\text{ cm}$ berikut. Titik $A$, $B$, dan $C$ terletak pada lingkaran sehingga sudut keliling $\\angle ACB = \\theta$ dan sudut pusat $\\angle AOB = 2\\theta$. Jika $\\theta$ adalah sudut lancip dengan $\\tan \\theta = \\frac{5}{12}$, maka luas segitiga $OAB$ adalah ....",
    "options": {
      "A": "$30\\text{ cm}^2$",
      "B": "$45\\text{ cm}^2$",
      "C": "$60\\text{ cm}^2$",
      "D": "$65\\text{ cm}^2$",
      "E": "$120\\text{ cm}^2$"
    },
    "answer": "C",
    "explanation": "Karena $\\theta$ sudut lancip dan $\\tan \\theta = \\frac{5}{12}$, dengan tripel Pythagoras $(5, 12, 13)$ diperoleh:\n$$\\sin \\theta = \\frac{5}{13}, \\quad \\cos \\theta = \\frac{12}{13}$$\nSudut pusat $\\angle AOB = 2\\theta$, sehingga:\n$$\\sin 2\\theta = 2\\sin \\theta \\cos \\theta = 2\\left(\\frac{5}{13}\\right)\\left(\\frac{12}{13}\\right) = \\frac{120}{169}$$\nLuas segitiga $OAB$ adalah:\n$$L_{\\triangle OAB} = \\frac{1}{2} \\cdot OA \\cdot OB \\cdot \\sin 2\\theta = \\frac{1}{2}(13)(13)\\left(\\frac{120}{169}\\right) = 60\\text{ cm}^2$$\nJadi, jawaban yang tepat adalah C.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Lingkaran berpusat di O dengan sudut keliling θ dan sudut pusat 2θ",
      "points": [
        { "id": "O", "x": 0, "y": 0, "label": "O", "labelOffset": [0.35, 0.25], "dot": true },
        { "id": "A", "x": -2, "y": -3.46, "label": "A", "labelOffset": [-0.45, -0.3], "dot": true },
        { "id": "B", "x": 2, "y": -3.46, "label": "B", "labelOffset": [0.45, -0.3], "dot": true },
        { "id": "C", "x": -1.04, "y": 3.86, "label": "C", "labelOffset": [-0.4, 0.35], "dot": true }
      ],
      "polygons": [
        { "points": ["O", "A", "B"], "fill": "rgba(79,70,229,0.14)", "stroke": "#4f46e5", "strokeWidth": 1.8 }
      ],
      "segments": [
        { "from": "O", "to": "A", "label": "13 cm", "labelOffset": [-0.75, 0.15], "color": "indigo" },
        { "from": "O", "to": "B", "label": "13 cm", "labelOffset": [0.75, 0.15], "color": "indigo" },
        { "from": "A", "to": "B", "color": "indigo" },
        { "from": "C", "to": "A", "dashed": true, "color": "slate" },
        { "from": "C", "to": "B", "dashed": true, "color": "slate" }
      ],
      "circles": [
        { "center": "O", "radius": 4, "stroke": "#334155" }
      ],
      "angles": [
        { "vertex": "O", "from": "A", "to": "B", "label": "2θ", "radius": 0.9, "color": "rose" },
        { "vertex": "C", "from": "A", "to": "B", "label": "θ", "radius": 1.0, "color": "teal" }
      ]
    }
  },
  {
    "id": 254,
    "code": "TRG-254",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Konversi Selisih ke Perkalian",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai eksak perbandingan selisih kosinus dan selisih sinus menggunakan rumus selisih ke perkalian.",
    "question": "Nilai dari $\\frac{\\cos 75^\\circ - \\cos 15^\\circ}{\\sin 75^\\circ - \\sin 15^\\circ}$ adalah ....",
    "options": {
      "A": "$-\\sqrt{3}$",
      "B": "$-1$",
      "C": "$-\\frac{1}{3}\\sqrt{3}$",
      "D": "$1$",
      "E": "$\\sqrt{3}$"
    },
    "answer": "B",
    "explanation": "Gunakan rumus selisih ke perkalian pada pembilang dan penyebut:\n- Pembilang: $\\cos 75^\\circ - \\cos 15^\\circ = -2\\sin\\left(\\frac{75^\\circ + 15^\\circ}{2}\\right)\\sin\\left(\\frac{75^\\circ - 15^\\circ}{2}\\right) = -2\\sin 45^\\circ \\sin 30^\\circ$\n- Penyebut: $\\sin 75^\\circ - \\sin 15^\\circ = 2\\cos\\left(\\frac{75^\\circ + 15^\\circ}{2}\\right)\\sin\\left(\\frac{75^\\circ - 15^\\circ}{2}\\right) = 2\\cos 45^\\circ \\sin 30^\\circ$\nMaka:\n$$\\frac{\\cos 75^\\circ - \\cos 15^\\circ}{\\sin 75^\\circ - \\sin 15^\\circ} = \\frac{-2\\sin 45^\\circ \\sin 30^\\circ}{2\\cos 45^\\circ \\sin 30^\\circ} = -\\tan 45^\\circ = -1$$\nJadi, jawaban yang tepat adalah B.",
    "hasDiagram": false
  },
  {
    "id": 255,
    "code": "TRG-255",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Persamaan Trigonometri dengan Sudut Rangkap",
    "grade": "Kelas 11",
    "indicator": "Menyelesaikan persamaan trigonometri menggunakan substitusi rumus sudut rangkap kosinus.",
    "question": "Himpunan penyelesaian dari persamaan $\\cos 2x + 3\\sin x - 2 = 0$ untuk $0^\\circ \\le x \\le 360^\\circ$ adalah ....",
    "options": {
      "A": "$\\{30^\\circ, 150^\\circ\\}$",
      "B": "$\\{30^\\circ, 90^\\circ\\}$",
      "C": "$\\{60^\\circ, 90^\\circ, 120^\\circ\\}$",
      "D": "$\\{30^\\circ, 90^\\circ, 150^\\circ\\}$",
      "E": "$\\{30^\\circ, 150^\\circ, 270^\\circ\\}$"
    },
    "answer": "D",
    "explanation": "Substitusikan $\\cos 2x = 1 - 2\\sin^2 x$ ke dalam persamaan:\n$$(1 - 2\\sin^2 x) + 3\\sin x - 2 = 0$$\n$$-2\\sin^2 x + 3\\sin x - 1 = 0$$\n$$2\\sin^2 x - 3\\sin x + 1 = 0$$\n$$(2\\sin x - 1)(\\sin x - 1) = 0$$\nDiperoleh dua kasus:\n1. $\\sin x = \\frac{1}{2} \\Rightarrow x = 30^\\circ$ atau $x = 150^\\circ$.\n2. $\\sin x = 1 \\Rightarrow x = 90^\\circ$.\nJadi, himpunan penyelesaiannya adalah $\\{30^\\circ, 90^\\circ, 150^\\circ\\}$. Jawaban yang tepat adalah D.",
    "hasDiagram": false
  },
  {
    "id": 256,
    "code": "TRG-256",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Nilai Eksak Sudut Pertengahan Tangen",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai eksak selisih tangen sudut $67{,}5^\\circ$ dan $22{,}5^\\circ$ menggunakan rumus sudut pertengahan.",
    "question": "Nilai eksak dari $\\tan 67{,}5^\\circ - \\tan 22{,}5^\\circ$ adalah ....",
    "options": {
      "A": "$2$",
      "B": "$2\\sqrt{2}$",
      "C": "$\\sqrt{2}$",
      "D": "$1$",
      "E": "$4$"
    },
    "answer": "A",
    "explanation": "Gunakan rumus tangen sudut pertengahan $\\tan \\frac{\\alpha}{2} = \\frac{1 - \\cos \\alpha}{\\sin \\alpha}$ untuk $\\alpha = 45^\\circ$:\n$$\\tan 22{,}5^\\circ = \\frac{1 - \\cos 45^\\circ}{\\sin 45^\\circ} = \\frac{1 - \\frac{\\sqrt{2}}{2}}{\\frac{\\sqrt{2}}{2}} = \\frac{2 - \\sqrt{2}}{\\sqrt{2}} = \\sqrt{2} - 1$$\nKarena $67{,}5^\\circ = 90^\\circ - 22{,}5^\\circ$, maka:\n$$\\tan 67{,}5^\\circ = \\cot 22{,}5^\\circ = \\frac{1}{\\sqrt{2} - 1} = \\frac{\\sqrt{2} + 1}{2 - 1} = \\sqrt{2} + 1$$\nSehingga:\n$$\\tan 67{,}5^\\circ - \\tan 22{,}5^\\circ = (\\sqrt{2} + 1) - (\\sqrt{2} - 1) = 2$$\nJadi, jawaban yang tepat adalah A.",
    "hasDiagram": false
  },
  {
    "id": 257,
    "code": "TRG-257",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Persamaan Trigonometri dengan Penjumlahan ke Perkalian",
    "grade": "Kelas 11",
    "indicator": "Menentukan banyaknya penyelesaian persamaan trigonometri menggunakan rumus penjumlahan ke perkalian.",
    "question": "Banyaknya penyelesaian dari persamaan $\\sin 5x + \\sin x = 0$ pada interval $0^\\circ \\le x \\le 180^\\circ$ adalah ....",
    "options": {
      "A": "$4$",
      "B": "$5$",
      "C": "$6$",
      "D": "$7$",
      "E": "$8$"
    },
    "answer": "C",
    "explanation": "Ubah ruas kiri dengan rumus $\\sin A + \\sin B = 2\\sin\\left(\\frac{A + B}{2}\\right)\\cos\\left(\\frac{A - B}{2}\\right)$:\n$$2\\sin 3x \\cos 2x = 0$$\nDiperoleh dua kemungkinan:\n1. $\\sin 3x = 0 \\Rightarrow 3x = k \\cdot 180^\\circ \\Rightarrow x = k \\cdot 60^\\circ$.\n   Untuk $0^\\circ \\le x \\le 180^\\circ$, diperoleh $x \\in \\{0^\\circ, 60^\\circ, 120^\\circ, 180^\\circ\\}$ (4 penyelesaian).\n2. $\\cos 2x = 0 \\Rightarrow 2x = 90^\\circ + k \\cdot 180^\\circ \\Rightarrow x = 45^\\circ + k \\cdot 90^\\circ$.\n   Untuk $0^\\circ \\le x \\le 180^\\circ$, diperoleh $x \\in \\{45^\\circ, 135^\\circ\\}$ (2 penyelesaian).\nKarena tidak ada nilai $x$ yang beririsan di antara kedua himpunan, total penyelesaiannya adalah $4 + 2 = 6$.\nJadi, jawaban yang tepat adalah C.",
    "hasDiagram": false
  },
  {
    "id": 258,
    "code": "TRG-258",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Penerapan Berulang Rumus Sudut Rangkap",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai $\\cos 4\\alpha$ dari persamaan selisih sinus dan kosinus melalui penerapan berulang rumus sudut rangkap.",
    "question": "Jika $\\sin \\alpha - \\cos \\alpha = \\frac{1}{2}$, maka nilai dari $\\cos 4\\alpha$ adalah ....",
    "options": {
      "A": "$\\frac{3}{4}$",
      "B": "$\\frac{1}{8}$",
      "C": "$-\\frac{3}{4}$",
      "D": "$-\\frac{7}{8}$",
      "E": "$-\\frac{1}{8}$"
    },
    "answer": "E",
    "explanation": "Kuadratkan kedua ruas persamaan $\\sin \\alpha - \\cos \\alpha = \\frac{1}{2}$:\n$$(\\sin \\alpha - \\cos \\alpha)^2 = \\frac{1}{4}$$\n$$\\sin^2 \\alpha - 2\\sin \\alpha \\cos \\alpha + \\cos^2 \\alpha = \\frac{1}{4}$$\n$$1 - \\sin 2\\alpha = \\frac{1}{4} \\Rightarrow \\sin 2\\alpha = \\frac{3}{4}$$\nGunakan rumus sudut rangkap $\\cos 4\\alpha = 1 - 2\\sin^2 2\\alpha$:\n$$\\cos 4\\alpha = 1 - 2\\left(\\frac{3}{4}\\right)^2 = 1 - 2\\left(\\frac{9}{16}\\right) = 1 - \\frac{9}{8} = -\\frac{1}{8}$$\nJadi, jawaban yang tepat adalah E.",
    "hasDiagram": false
  },
  {
    "id": 259,
    "code": "TRG-259",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Aplikasi Sudut Rangkap pada Geometri Lipatan Kertas",
    "grade": "Kelas 11",
    "indicator": "Menentukan panjang ruas garis pada kertas persegi panjang yang dilipat menggunakan rumus sudut rangkap.",
    "question": "Perhatikan gambar selembar kertas persegi panjang $ABCD$ dengan lebar $AB = 32\\text{ cm}$ berikut. Sudut $B$ dilipat sehingga tepat menempel pada sisi $AD$ di titik $B'$, menghasilkan garis lipatan $EF$ dengan $E$ pada sisi $AB$ dan $F$ pada sisi $BC$. Jika $\\angle BEF = \\theta$ merupakan sudut lancip dengan $\\cos \\theta = \\frac{3}{5}$, maka panjang $AB'$ adalah ....",
    "options": {
      "A": "$18\\text{ cm}$",
      "B": "$24\\text{ cm}$",
      "C": "$25\\text{ cm}$",
      "D": "$21\\text{ cm}$",
      "E": "$16\\text{ cm}$"
    },
    "answer": "B",
    "explanation": "Karena $\\triangle EB'F$ merupakan hasil pencerminan $\\triangle EBF$ terhadap garis lipatan $EF$, maka $EB' = EB$ dan $\\angle B'EF = \\angle BEF = \\theta$, sehingga $\\angle BEB' = 2\\theta$ dan $\\angle AEB' = 180^\\circ - 2\\theta$.\nDengan rumus sudut rangkap kosinus:\n$$\\cos 2\\theta = 2\\cos^2 \\theta - 1 = 2\\left(\\frac{3}{5}\\right)^2 - 1 = \\frac{18}{25} - 1 = -\\frac{7}{25}$$\nMaka $\\cos(\\angle AEB') = \\cos(180^\\circ - 2\\theta) = -\\cos 2\\theta = \\frac{7}{25}$.\nPada segitiga siku-siku $AEB'$, diperoleh $\\frac{AE}{EB'} = \\frac{7}{25}$. Misalkan $AE = 7k$ dan $EB' = EB = 25k$.\nKarena $AE + EB = AB = 32\\text{ cm}$, maka $7k + 25k = 32 \\Rightarrow k = 1$, sehingga $AE = 7\\text{ cm}$ dan $EB' = 25\\text{ cm}$.\nKarena $\\sin \\theta = \\frac{4}{5}$, maka $\\sin 2\\theta = 2\\left(\\frac{4}{5}\\right)\\left(\\frac{3}{5}\\right) = \\frac{24}{25}$, dan:\n$$AB' = EB' \\sin(180^\\circ - 2\\theta) = 25 \\sin 2\\theta = 25\\left(\\frac{24}{25}\\right) = 24\\text{ cm}$$\nJadi, jawaban yang tepat adalah B.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Lipatan sudut B pada persegi panjang ABCD ke titik B' pada sisi AD",
      "points": [
        { "id": "A", "x": 0, "y": 0, "label": "A", "labelOffset": [-0.45, -0.35], "dot": true },
        { "id": "B", "x": 8, "y": 0, "label": "B", "labelOffset": [0.45, -0.35], "dot": true },
        { "id": "C", "x": 8, "y": 9.5, "label": "C", "labelOffset": [0.45, 0.3], "dot": true },
        { "id": "D", "x": 0, "y": 9.5, "label": "D", "labelOffset": [-0.45, 0.3], "dot": true },
        { "id": "E", "x": 1.75, "y": 0, "label": "E", "labelOffset": [0, -0.45], "dot": true },
        { "id": "F", "x": 8, "y": 8.33, "label": "F", "labelOffset": [0.45, 0], "dot": true },
        { "id": "Bp", "x": 0, "y": 6, "label": "B'", "labelOffset": [-0.5, 0.1], "dot": true }
      ],
      "polygons": [
        { "points": ["A", "E", "Bp"], "fill": "rgba(13,148,136,0.14)", "stroke": "#0d9488", "strokeWidth": 1.5 },
        { "points": ["E", "Bp", "F"], "fill": "rgba(79,70,229,0.14)", "stroke": "#4f46e5", "strokeWidth": 1.8 }
      ],
      "segments": [
        { "from": "A", "to": "E", "color": "slate" },
        { "from": "E", "to": "B", "dashed": true, "color": "slate" },
        { "from": "B", "to": "F", "dashed": true, "color": "slate" },
        { "from": "F", "to": "C", "color": "slate" },
        { "from": "C", "to": "D", "color": "slate" },
        { "from": "D", "to": "Bp", "color": "slate" },
        { "from": "Bp", "to": "A", "color": "teal" },
        { "from": "E", "to": "F", "color": "rose" },
        { "from": "E", "to": "Bp", "color": "indigo" },
        { "from": "Bp", "to": "F", "color": "indigo" }
      ],
      "angles": [
        { "vertex": "E", "from": "B", "to": "F", "label": "θ", "radius": 1.05, "color": "rose" },
        { "vertex": "E", "from": "F", "to": "Bp", "label": "θ", "radius": 1.35, "color": "rose" },
        { "vertex": "A", "from": "E", "to": "Bp", "rightAngle": true, "radius": 0.45 }
      ],
      "texts": [
        { "x": 4, "y": -0.85, "text": "AB = 32 cm", "color": "slate", "size": 12, "bold": true }
      ]
    }
  },
  {
    "id": 260,
    "code": "TRG-260",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Hasil Kali Beruntun Kosinus",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai eksak hasil kali beruntun fungsi kosinus dengan teknik perkalian berantai sudut rangkap.",
    "question": "Nilai eksak dari $\\cos 20^\\circ \\cos 40^\\circ \\cos 80^\\circ$ adalah ....",
    "options": {
      "A": "$\\frac{1}{2}$",
      "B": "$\\frac{1}{4}$",
      "C": "$\\frac{1}{16}$",
      "D": "$\\frac{1}{8}$",
      "E": "$\\frac{1}{8}\\sqrt{3}$"
    },
    "answer": "D",
    "explanation": "Misalkan $P = \\cos 20^\\circ \\cos 40^\\circ \\cos 80^\\circ$. Kalikan dan bagi dengan $2\\sin 20^\\circ$:\n$$P = \\frac{(2\\sin 20^\\circ \\cos 20^\\circ)\\cos 40^\\circ \\cos 80^\\circ}{2\\sin 20^\\circ} = \\frac{\\sin 40^\\circ \\cos 40^\\circ \\cos 80^\\circ}{2\\sin 20^\\circ}$$\nTerapkan kembali rumus sudut rangkap sinus berturut-turut:\n$$P = \\frac{2\\sin 40^\\circ \\cos 40^\\circ \\cos 80^\\circ}{4\\sin 20^\\circ} = \\frac{\\sin 80^\\circ \\cos 80^\\circ}{4\\sin 20^\\circ} = \\frac{2\\sin 80^\\circ \\cos 80^\\circ}{8\\sin 20^\\circ} = \\frac{\\sin 160^\\circ}{8\\sin 20^\\circ}$$\nKarena $\\sin 160^\\circ = \\sin(180^\\circ - 20^\\circ) = \\sin 20^\\circ$, maka:\n$$P = \\frac{\\sin 20^\\circ}{8\\sin 20^\\circ} = \\frac{1}{8}$$\nJadi, jawaban yang tepat adalah D.",
    "hasDiagram": false
  },
  {
    "id": 261,
    "code": "TRG-261",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Penyederhanaan Pecahan Trigonometri Tiga Suku",
    "grade": "Kelas 11",
    "indicator": "Menyederhanakan pecahan penjumlahan tiga suku sinus dan kosinus menggunakan pengelompokan dan rumus penjumlahan ke perkalian.",
    "question": "Untuk setiap nilai $x$ sehingga bentuk pecahan terdefinisi, bentuk sederhana dari $\\frac{\\sin x + \\sin 2x + \\sin 3x}{\\cos x + \\cos 2x + \\cos 3x}$ adalah ....",
    "options": {
      "A": "$\\tan 2x$",
      "B": "$\\tan 3x$",
      "C": "$\\cot 2x$",
      "D": "$\\tan 6x$",
      "E": "$2\\tan x$"
    },
    "answer": "A",
    "explanation": "Kelompokkan suku pertama dan ketiga pada pembilang dan penyebut, lalu terapkan rumus penjumlahan ke perkalian:\n- Pembilang: $(\\sin 3x + \\sin x) + \\sin 2x = 2\\sin 2x \\cos x + \\sin 2x = \\sin 2x (2\\cos x + 1)$\n- Penyebut: $(\\cos 3x + \\cos x) + \\cos 2x = 2\\cos 2x \\cos x + \\cos 2x = \\cos 2x (2\\cos x + 1)$\nSehingga diperoleh:\n$$\\frac{\\sin x + \\sin 2x + \\sin 3x}{\\cos x + \\cos 2x + \\cos 3x} = \\frac{\\sin 2x (2\\cos x + 1)}{\\cos 2x (2\\cos x + 1)} = \\frac{\\sin 2x}{\\cos 2x} = \\tan 2x$$\nJadi, jawaban yang tepat adalah A.",
    "hasDiagram": false
  },
  {
    "id": 262,
    "code": "TRG-262",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Manipulasi Analitis Sudut Rangkap & Identitas Gabungan",
    "grade": "Kelas 11",
    "indicator": "Menganalisis dan menyederhanakan ekspresi rasional sudut non-istimewa dengan memadukan rumus selisih sudut dan sudut rangkap.",
    "question": "Nilai eksak dari $\\frac{1}{\\sin 10^\\circ} - \\frac{\\sqrt{3}}{\\cos 10^\\circ}$ adalah ....",
    "options": {
      "A": "$1$",
      "B": "$2$",
      "C": "$4$",
      "D": "$2\\sqrt{3}$",
      "E": "$4\\sqrt{3}$"
    },
    "answer": "C",
    "explanation": "Samakan penyebut kedua pecahan:\n$$\\frac{1}{\\sin 10^\\circ} - \\frac{\\sqrt{3}}{\\cos 10^\\circ} = \\frac{\\cos 10^\\circ - \\sqrt{3}\\sin 10^\\circ}{\\sin 10^\\circ \\cos 10^\\circ}$$\nUbah pembilang dengan memfaktorkan $2$ dan mengubah penyebut dengan rumus sudut rangkap:\n- Pembilang: $2\\left(\\frac{1}{2}\\cos 10^\\circ - \\frac{\\sqrt{3}}{2}\\sin 10^\\circ\\right) = 2(\\sin 30^\\circ \\cos 10^\\circ - \\cos 30^\\circ \\sin 10^\\circ) = 2\\sin(30^\\circ - 10^\\circ) = 2\\sin 20^\\circ$\n- Penyebut: $\\sin 10^\\circ \\cos 10^\\circ = \\frac{1}{2}(2\\sin 10^\\circ \\cos 10^\\circ) = \\frac{1}{2}\\sin 20^\\circ$\nMaka:\n$$\\frac{2\\sin 20^\\circ}{\\frac{1}{2}\\sin 20^\\circ} = 4$$\nJadi, jawaban yang tepat adalah C.",
    "hasDiagram": false
  },
  {
    "id": 263,
    "code": "TRG-263",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Analisis Nilai Sudut $36^\\circ$ dan $72^\\circ$",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai eksak kombinasi aljabar kosinus sudut $36^\\circ$ dan $72^\\circ$ dengan menggunakan rumus sudut rangkap dan selisih ke perkalian.",
    "question": "Nilai eksak dari $\\cos 36^\\circ - \\cos 72^\\circ + 4\\cos 36^\\circ \\cos 72^\\circ$ adalah ....",
    "options": {
      "A": "$\\frac{1}{2}$",
      "B": "$1$",
      "C": "$\\frac{5}{4}$",
      "D": "$2$",
      "E": "$\\frac{3}{2}$"
    },
    "answer": "E",
    "explanation": "Hitung masing-masing bagian secara terpisah:\n1. Untuk $P = \\cos 36^\\circ \\cos 72^\\circ$, kalikan dan bagi dengan $2\\sin 36^\\circ$:\n   $$P = \\frac{2\\sin 36^\\circ \\cos 36^\\circ \\cos 72^\\circ}{2\\sin 36^\\circ} = \\frac{\\sin 72^\\circ \\cos 72^\\circ}{2\\sin 36^\\circ} = \\frac{\\sin 144^\\circ}{4\\sin 36^\\circ} = \\frac{\\sin 36^\\circ}{4\\sin 36^\\circ} = \\frac{1}{4}$$\n2. Untuk $Q = \\cos 36^\\circ - \\cos 72^\\circ$, gunakan rumus selisih ke perkalian:\n   $$Q = -2\\sin 54^\\circ \\sin(-18^\\circ) = 2\\cos 36^\\circ \\sin 18^\\circ$$\n   Kalikan dan bagi dengan $\\cos 18^\\circ$:\n   $$Q = \\frac{(2\\sin 18^\\circ \\cos 18^\\circ)\\cos 36^\\circ}{\\cos 18^\\circ} = \\frac{\\sin 36^\\circ \\cos 36^\\circ}{\\cos 18^\\circ} = \\frac{\\sin 72^\\circ}{2\\cos 18^\\circ} = \\frac{\\cos 18^\\circ}{2\\cos 18^\\circ} = \\frac{1}{2}$$\nSubstitusikan kembali:\n$$Q + 4P = \\frac{1}{2} + 4\\left(\\frac{1}{4}\\right) = \\frac{1}{2} + 1 = \\frac{3}{2}$$\nJadi, jawaban yang tepat adalah E.",
    "hasDiagram": false
  },
  {
    "id": 264,
    "code": "TRG-264",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Identitas Sudut Rangkap dalam Segitiga",
    "grade": "Kelas 11",
    "indicator": "Menganalisis identitas trigonometri pada sudut-sudut segitiga untuk menentukan nilai ekspresi majemuk.",
    "question": "Pada suatu segitiga lancip $ABC$, diketahui $\\sin A = \\frac{4}{5}$ dan $\\sin B = \\frac{12}{13}$. Nilai dari $\\frac{\\sin 2A + \\sin 2B + \\sin 2C}{\\sin C}$ adalah ....",
    "options": {
      "A": "$\\frac{48}{65}$",
      "B": "$\\frac{192}{65}$",
      "C": "$\\frac{96}{65}$",
      "D": "$\\frac{112}{65}$",
      "E": "$\\frac{224}{65}$"
    },
    "answer": "B",
    "explanation": "Karena $A + B + C = 180^\\circ$, maka $A + B = 180^\\circ - C$, sehingga $\\sin(A + B) = \\sin C$ dan $\\cos C = -\\cos(A + B)$.\nSederhanakan pembilang menggunakan rumus penjumlahan ke perkalian dan sudut rangkap:\n$$\\sin 2A + \\sin 2B + \\sin 2C = 2\\sin(A + B)\\cos(A - B) + 2\\sin C \\cos C$$\n$$= 2\\sin C \\cos(A - B) - 2\\sin C \\cos(A + B)$$\n$$= 2\\sin C \\left[\\cos(A - B) - \\cos(A + B)\\right]$$\n$$= 2\\sin C (2\\sin A \\sin B) = 4\\sin A \\sin B \\sin C$$\nDengan demikian:\n$$\\frac{\\sin 2A + \\sin 2B + \\sin 2C}{\\sin C} = 4\\sin A \\sin B = 4\\left(\\frac{4}{5}\\right)\\left(\\frac{12}{13}\\right) = \\frac{192}{65}$$\nJadi, jawaban yang tepat adalah B.",
    "hasDiagram": false
  },
  {
    "id": 265,
    "code": "TRG-265",
    "level": "L3",
    "cognitiveTag": "C5 (Mengevaluasi)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Analisis Sifat Fungsi Pangkat Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Mengevaluasi kebenaran beberapa pernyataan mengenai bentuk ekuivalen, nilai ekstrem, dan periode fungsi $f(x) = \\sin^4 x + \\cos^4 x$.",
    "question": "Diberikan fungsi $f(x) = \\sin^4 x + \\cos^4 x$ untuk $x \\in \\mathbb{R}$. Perhatikan pernyataan-pernyataan berikut:\n(1) $f(x) = 1 - \\frac{1}{2}\\sin^2 2x$\n(2) $f(x) = \\frac{3 + \\cos 4x}{4}$\n(3) Nilai minimum fungsi $f(x)$ adalah $\\frac{1}{4}$\n(4) Periode fundamental fungsi $f(x)$ adalah $\\frac{\\pi}{2}$\nPernyataan yang **benar** adalah ....",
    "options": {
      "A": "(1) dan (2) saja",
      "B": "(1), (2), dan (3)",
      "C": "(2) dan (4) saja",
      "D": "(1), (2), dan (4)",
      "E": "(1), (2), (3), dan (4)"
    },
    "answer": "D",
    "explanation": "Evaluasi setiap pernyataan:\n- Pernyataan (1): $f(x) = (\\sin^2 x + \\cos^2 x)^2 - 2\\sin^2 x \\cos^2 x = 1 - \\frac{1}{2}(2\\sin x \\cos x)^2 = 1 - \\frac{1}{2}\\sin^2 2x$ (**Benar**).\n- Pernyataan (2): Substitusikan $\\sin^2 2x = \\frac{1 - \\cos 4x}{2}$, diperoleh $f(x) = 1 - \\frac{1 - \\cos 4x}{4} = \\frac{3 + \\cos 4x}{4}$ (**Benar**).\n- Pernyataan (3): Karena $-1 \\le \\cos 4x \\le 1$, nilai minimum $f(x)$ adalah $\\frac{3 + (-1)}{4} = \\frac{1}{2}$, bukan $\\frac{1}{4}$ (**Salah**).\n- Pernyataan (4): Dari $f(x) = \\frac{3}{4} + \\frac{1}{4}\\cos 4x$, periode fundamentalnya adalah $T = \\frac{2\\pi}{4} = \\frac{\\pi}{2}$ (**Benar**).\nJadi, pernyataan yang benar adalah (1), (2), dan (4). Jawaban yang tepat adalah D.",
    "hasDiagram": false
  },
  {
    "id": 266,
    "code": "TRG-266",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Sintesis Reduksi Pangkat dan Penjumlahan–Perkalian",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai eksak bentuk kuadrat kosinus sudut non-istimewa dengan mensintesiskan rumus reduksi pangkat, perkalian ke penjumlahan, dan penjumlahan ke perkalian.",
    "question": "Nilai eksak dari $\\cos^2 10^\\circ + \\cos^2 50^\\circ - \\cos 10^\\circ \\cos 50^\\circ$ adalah ....",
    "options": {
      "A": "$\\frac{3}{4}$",
      "B": "$\\frac{1}{2}$",
      "C": "$\\frac{1}{4}$",
      "D": "$\\frac{3}{2}$",
      "E": "$1$"
    },
    "answer": "A",
    "explanation": "Gunakan rumus reduksi pangkat $\\cos^2 \\alpha = \\frac{1 + \\cos 2\\alpha}{2}$ dan rumus perkalian ke penjumlahan $2\\cos A \\cos B = \\cos(A + B) + \\cos(A - B)$:\n$$\\cos^2 10^\\circ + \\cos^2 50^\\circ - \\cos 10^\\circ \\cos 50^\\circ$$\n$$= \\frac{1 + \\cos 20^\\circ}{2} + \\frac{1 + \\cos 100^\\circ}{2} - \\frac{1}{2}(\\cos 60^\\circ + \\cos 40^\\circ)$$\n$$= 1 + \\frac{1}{2}(\\cos 100^\\circ + \\cos 20^\\circ) - \\frac{1}{2}\\left(\\frac{1}{2} + \\cos 40^\\circ\\right)$$\nUbah $\\cos 100^\\circ + \\cos 20^\\circ = 2\\cos 60^\\circ \\cos 40^\\circ = 2\\left(\\frac{1}{2}\\right)\\cos 40^\\circ = \\cos 40^\\circ$, sehingga:\n$$= 1 + \\frac{1}{2}\\cos 40^\\circ - \\frac{1}{4} - \\frac{1}{2}\\cos 40^\\circ = \\frac{3}{4}$$\nJadi, jawaban yang tepat adalah A.",
    "hasDiagram": false
  },
  {
    "id": 267,
    "code": "TRG-267",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Optimasi Geometri Setengah Lingkaran dengan Sudut Rangkap & Pertengahan",
    "grade": "Kelas 11",
    "indicator": "Menentukan panjang tali busur pada setengah lingkaran saat luas segitiga proyeksi mencapai maksimum dengan memadukan sudut rangkap dan sudut pertengahan.",
    "question": "Perhatikan gambar setengah lingkaran berpusat di $O$ dengan jari-jari $R = 10\\text{ cm}$ dan diameter $AB$ berikut. Titik $P$ terletak pada busur setengah lingkaran sehingga $\\angle PAB = \\theta$ dan $Q$ adalah proyeksi tegak lurus titik $P$ pada diameter $AB$ yang berada di antara $O$ dan $B$. Jika luas segitiga $OPQ$ mencapai nilai maksimum, maka panjang ruas garis $AP$ adalah ....",
    "options": {
      "A": "$10\\sqrt{2 - \\sqrt{2}}\\text{ cm}$",
      "B": "$5\\sqrt{2 + \\sqrt{2}}\\text{ cm}$",
      "C": "$10\\sqrt{2 + \\sqrt{2}}\\text{ cm}$",
      "D": "$10\\sqrt{2}\\text{ cm}$",
      "E": "$20\\sqrt{2 - \\sqrt{2}}\\text{ cm}$"
    },
    "answer": "C",
    "explanation": "Karena $OA = OP = R$, segitiga $OAP$ sama kaki sehingga $\\angle OPA = \\angle OAP = \\theta$ dan sudut luar $\\angle POB = 2\\theta$. Karena $Q$ terletak di antara $O$ dan $B$, maka $0^\\circ < 2\\theta < 90^\\circ$ ($0^\\circ < \\theta < 45^\\circ$).\nPada segitiga siku-siku $OQP$, diperoleh $OQ = R\\cos 2\\theta$ dan $PQ = R\\sin 2\\theta$, sehingga luas $\\triangle OPQ$ adalah:\n$$L = \\frac{1}{2} \\cdot OQ \\cdot PQ = \\frac{1}{2}R^2 \\sin 2\\theta \\cos 2\\theta = \\frac{1}{4}R^2 \\sin 4\\theta$$\nLuas mencapai maksimum ketika $\\sin 4\\theta = 1$, yaitu $4\\theta = 90^\\circ \\Rightarrow \\theta = 22{,}5^\\circ$.\nKarena $AB$ diameter, $\\angle APB = 90^\\circ$, sehingga:\n$$AP = AB \\cos \\theta = 2R \\cos 22{,}5^\\circ = 20 \\sqrt{\\frac{1 + \\cos 45^\\circ}{2}} = 20 \\cdot \\frac{1}{2}\\sqrt{2 + \\sqrt{2}} = 10\\sqrt{2 + \\sqrt{2}}\\text{ cm}$$\nJadi, jawaban yang tepat adalah C.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Setengah lingkaran berdiameter AB dengan segitiga proyeksi OPQ",
      "points": [
        { "id": "A", "x": -4, "y": 0, "label": "A", "labelOffset": [-0.4, -0.35], "dot": true },
        { "id": "O", "x": 0, "y": 0, "label": "O", "labelOffset": [0, -0.45], "dot": true },
        { "id": "B", "x": 4, "y": 0, "label": "B", "labelOffset": [0.4, -0.35], "dot": true },
        { "id": "P", "x": 2.57, "y": 3.06, "label": "P", "labelOffset": [0.35, 0.35], "dot": true },
        { "id": "Q", "x": 2.57, "y": 0, "label": "Q", "labelOffset": [0, -0.45], "dot": true }
      ],
      "polygons": [
        { "points": ["O", "Q", "P"], "fill": "rgba(79,70,229,0.16)", "stroke": "#4f46e5", "strokeWidth": 1.8 }
      ],
      "segments": [
        { "from": "A", "to": "B", "color": "slate" },
        { "from": "O", "to": "P", "label": "10 cm", "labelOffset": [-0.55, 0.3], "color": "indigo" },
        { "from": "A", "to": "P", "color": "teal" },
        { "from": "P", "to": "Q", "color": "rose" },
        { "from": "P", "to": "B", "dashed": true, "color": "slate" }
      ],
      "arcs": [
        { "center": "O", "radius": 4, "startDeg": 0, "endDeg": 180, "stroke": "#334155" }
      ],
      "angles": [
        { "vertex": "A", "from": "B", "to": "P", "label": "θ", "radius": 1.15, "color": "teal" },
        { "vertex": "O", "from": "B", "to": "P", "label": "2θ", "radius": 0.85, "color": "rose" },
        { "vertex": "Q", "from": "O", "to": "P", "rightAngle": true, "radius": 0.4 }
      ]
    }
  },
  {
    "id": 268,
    "code": "TRG-268",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Optimasi Nilai Ekstrem Dua Variabel",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai minimum jumlah kuadrat kosinus dua variabel yang terikat syarat selisih sudut.",
    "question": "Diketahui $x$ dan $y$ adalah bilangan real yang memenuhi $x - y = \\frac{\\pi}{3}$. Nilai minimum dari $\\cos^2 x + \\cos^2 y$ adalah ....",
    "options": {
      "A": "$0$",
      "B": "$\\frac{1}{4}$",
      "C": "$\\frac{3}{4}$",
      "D": "$1$",
      "E": "$\\frac{1}{2}$"
    },
    "answer": "E",
    "explanation": "Gunakan rumus reduksi pangkat $\\cos^2 \\alpha = \\frac{1 + \\cos 2\\alpha}{2}$:\n$$\\cos^2 x + \\cos^2 y = \\frac{1 + \\cos 2x}{2} + \\frac{1 + \\cos 2y}{2} = 1 + \\frac{1}{2}(\\cos 2x + \\cos 2y)$$\nUbah $\\cos 2x + \\cos 2y$ dengan rumus penjumlahan ke perkalian:\n$$\\cos 2x + \\cos 2y = 2\\cos(x + y)\\cos(x - y) = 2\\cos(x + y)\\cos\\frac{\\pi}{3} = 2\\cos(x + y)\\left(\\frac{1}{2}\\right) = \\cos(x + y)$$\nSehingga diperoleh:\n$$\\cos^2 x + \\cos^2 y = 1 + \\frac{1}{2}\\cos(x + y)$$\nKarena $\\cos(x + y) \\ge -1$ (dan tercapai misalnya saat $x = \\frac{2\\pi}{3}, y = \\frac{\\pi}{3}$), maka nilai minimumnya adalah $1 + \\frac{1}{2}(-1) = \\frac{1}{2}$.\nJadi, jawaban yang tepat adalah E.",
    "hasDiagram": false
  },
  {
    "id": 269,
    "code": "TRG-269",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Substitusi Tangen Sudut Pertengahan pada Persamaan",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai $\\tan \\frac{x}{2}$ dari persamaan linear sinus-kosinus dengan memperhatikan syarat domain sudut lancip.",
    "question": "Diketahui $x$ adalah sudut lancip ($0^\\circ < x < 90^\\circ$) yang memenuhi persamaan $7\\sin x + \\cos x = 5$. Nilai dari $\\tan \\frac{x}{2}$ adalah ....",
    "options": {
      "A": "$\\frac{1}{2}$",
      "B": "$\\frac{1}{3}$",
      "C": "$\\frac{2}{3}$",
      "D": "$\\frac{3}{4}$",
      "E": "$2$"
    },
    "answer": "B",
    "explanation": "Misalkan $t = \\tan \\frac{x}{2}$. Karena $0^\\circ < x < 90^\\circ$, maka $0^\\circ < \\frac{x}{2} < 45^\\circ$, sehingga harus dipenuhi $0 < t < 1$.\nSubstitusikan identitas sudut pertengahan $\\sin x = \\frac{2t}{1 + t^2}$ dan $\\cos x = \\frac{1 - t^2}{1 + t^2}$:\n$$7\\left(\\frac{2t}{1 + t^2}\\right) + \\frac{1 - t^2}{1 + t^2} = 5$$\n$$14t + 1 - t^2 = 5 + 5t^2$$\n$$6t^2 - 14t + 4 = 0 \\Rightarrow 3t^2 - 7t + 2 = 0$$\n$$(3t - 1)(t - 2) = 0 \\Rightarrow t = \\frac{1}{3} \\text{ atau } t = 2$$\nKarena syarat $0 < t < 1$, nilai $t = 2$ tidak memenuhi (menghasilkan sudut tumpul). Jadi, $\\tan \\frac{x}{2} = \\frac{1}{3}$.\nJawaban yang tepat adalah B.",
    "hasDiagram": false
  },
  {
    "id": 270,
    "code": "TRG-270",
    "level": "L3",
    "cognitiveTag": "C5 (Mengevaluasi)",
    "topicId": 9,
    "topic": "Rumus Sudut Rangkap, Pertengahan, & Perkalian–Penjumlahan",
    "subtopic": "Deret Teleskopik Kosinus dengan Perkalian ke Penjumlahan",
    "grade": "Kelas 11",
    "indicator": "Menghitung jumlah deret kosinus sudut kelipatan $\\frac{\\pi}{7}$ menggunakan teknik teleskopik rumus perkalian ke selisih.",
    "question": "Nilai eksak dari $\\cos\\frac{\\pi}{7} + \\cos\\frac{3\\pi}{7} + \\cos\\frac{5\\pi}{7}$ adalah ....",
    "options": {
      "A": "$-\\frac{1}{2}$",
      "B": "$0$",
      "C": "$\\frac{1}{4}$",
      "D": "$\\frac{1}{2}$",
      "E": "$1$"
    },
    "answer": "D",
    "explanation": "Misalkan $S = \\cos\\frac{\\pi}{7} + \\cos\\frac{3\\pi}{7} + \\cos\\frac{5\\pi}{7}$. Kalikan kedua ruas dengan $2\\sin\\frac{\\pi}{7}$ dan terapkan rumus $2\\cos B \\sin A = \\sin(B + A) - \\sin(B - A)$:\n- $2\\cos\\frac{\\pi}{7}\\sin\\frac{\\pi}{7} = \\sin\\frac{2\\pi}{7} - \\sin 0$\n- $2\\cos\\frac{3\\pi}{7}\\sin\\frac{\\pi}{7} = \\sin\\frac{4\\pi}{7} - \\sin\\frac{2\\pi}{7}$\n- $2\\cos\\frac{5\\pi}{7}\\sin\\frac{\\pi}{7} = \\sin\\frac{6\\pi}{7} - \\sin\\frac{4\\pi}{7}$\nJumlahkan ketiga persamaan (saling meniadakan secara teleskopik):\n$$2\\sin\\frac{\\pi}{7} \\cdot S = \\sin\\frac{6\\pi}{7} - 0 = \\sin\\left(\\pi - \\frac{\\pi}{7}\\right) = \\sin\\frac{\\pi}{7}$$\nKarena $\\sin\\frac{\\pi}{7} \\neq 0$, maka $S = \\frac{1}{2}$.\nJadi, jawaban yang tepat adalah D.",
    "hasDiagram": false
  },
  {
    "id": 271,
    "code": "TRG-271",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Sudut Kemiringan Garis Lurus",
    "grade": "Kelas 11",
    "indicator": "Menentukan besar sudut inklinasi suatu garis lurus terhadap sumbu-$X$ positif berdasarkan gradiennya.",
    "question": "Sebuah garis lurus pada bidang Kartesius memiliki persamaan $y = \\sqrt{3}\\,x - 5$. Besar sudut inklinasi (sudut yang dibentuk garis terhadap sumbu-$X$ positif) adalah ....",
    "options": {
      "A": "$30^\\circ$",
      "B": "$60^\\circ$",
      "C": "$45^\\circ$",
      "D": "$120^\\circ$",
      "E": "$150^\\circ$"
    },
    "answer": "B",
    "explanation": "Dari persamaan $y = \\sqrt{3}\\,x - 5$, gradien garis adalah $m = \\sqrt{3}$.\nHubungan gradien dengan sudut inklinasi $\\theta$ ($0^\\circ \\le \\theta < 180^\\circ$) adalah $m = \\tan \\theta$, sehingga:\n$$\\tan \\theta = \\sqrt{3} \\Rightarrow \\theta = 60^\\circ$$\nJadi, jawaban yang tepat adalah B.",
    "hasDiagram": false
  },
  {
    "id": 272,
    "code": "TRG-272",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Nilai Maksimum Bentuk $a\\cos x + b\\sin x$",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai maksimum fungsi berbentuk $a\\cos x + b\\sin x + c$.",
    "question": "Nilai maksimum dari fungsi $f(x) = 3\\cos x - 4\\sin x + 2$ untuk $x \\in \\mathbb{R}$ adalah ....",
    "options": {
      "A": "$5$",
      "B": "$6$",
      "C": "$9$",
      "D": "$7$",
      "E": "$1$"
    },
    "answer": "D",
    "explanation": "Bentuk $a\\cos x + b\\sin x$ memiliki amplitudo $R = \\sqrt{a^2 + b^2}$.\nUntuk $a = 3$ dan $b = -4$, diperoleh:\n$$R = \\sqrt{3^2 + (-4)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$$\nNilai maksimum dari $3\\cos x - 4\\sin x$ adalah $5$, sehingga nilai maksimum $f(x)$ adalah:\n$$f_{\\text{maks}} = 5 + 2 = 7$$\nJadi, jawaban yang tepat adalah D.",
    "hasDiagram": false
  },
  {
    "id": 273,
    "code": "TRG-273",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Luas Tembereng Lingkaran",
    "grade": "Kelas 11",
    "indicator": "Menghitung luas tembereng lingkaran menggunakan rumus $\\frac{1}{2}r^2(\\theta - \\sin \\theta)$.",
    "question": "Sebuah lingkaran berjari-jari $6\\text{ cm}$ memiliki juring dengan sudut pusat $\\frac{\\pi}{2}\\text{ rad}$ ($90^\\circ$). Luas tembereng yang bersesuaian dengan juring tersebut adalah ....",
    "options": {
      "A": "$(9\\pi - 18)\\text{ cm}^2$",
      "B": "$(9\\pi - 9)\\text{ cm}^2$",
      "C": "$(18\\pi - 18)\\text{ cm}^2$",
      "D": "$(6\\pi - 18)\\text{ cm}^2$",
      "E": "$(18\\pi - 36)\\text{ cm}^2$"
    },
    "answer": "A",
    "explanation": "Luas tembereng lingkaran dengan jari-jari $r$ dan sudut pusat $\\theta$ (dalam radian) dirumuskan sebagai:\n$$L_{\\text{tembereng}} = \\frac{1}{2}r^2(\\theta - \\sin \\theta)$$\nSubstitusikan $r = 6\\text{ cm}$ dan $\\theta = \\frac{\\pi}{2}$:\n$$L_{\\text{tembereng}} = \\frac{1}{2}(6)^2\\left(\\frac{\\pi}{2} - \\sin\\frac{\\pi}{2}\\right) = 18\\left(\\frac{\\pi}{2} - 1\\right) = (9\\pi - 18)\\text{ cm}^2$$\nJadi, jawaban yang tepat adalah A.",
    "hasDiagram": false
  },
  {
    "id": 274,
    "code": "TRG-274",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Luas Segi Banyak Beraturan",
    "grade": "Kelas 11",
    "indicator": "Menghitung luas segi delapan beraturan yang titik sudutnya terletak pada lingkaran menggunakan trigonometri.",
    "question": "Sebuah segi delapan beraturan (oktagon beraturan) berada di dalam lingkaran berjari-jari $4\\text{ cm}$ dengan seluruh titik sudutnya terletak pada lingkaran. Luas segi delapan beraturan tersebut adalah ....",
    "options": {
      "A": "$16\\sqrt{2}\\text{ cm}^2$",
      "B": "$16\\sqrt{3}\\text{ cm}^2$",
      "C": "$32\\text{ cm}^2$",
      "D": "$64\\sqrt{2}\\text{ cm}^2$",
      "E": "$32\\sqrt{2}\\text{ cm}^2$"
    },
    "answer": "E",
    "explanation": "Segi delapan beraturan di dalam lingkaran dapat dibagi menjadi $8$ segitiga sama kaki kongruen dengan kaki sepanjang $r = 4\\text{ cm}$ dan sudut pusat $\\frac{360^\\circ}{8} = 45^\\circ$.\nLuas segi delapan beraturan adalah:\n$$L = 8 \\times \\frac{1}{2}r^2 \\sin 45^\\circ = 4(4)^2\\left(\\frac{\\sqrt{2}}{2}\\right) = 64 \\cdot \\frac{\\sqrt{2}}{2} = 32\\sqrt{2}\\text{ cm}^2$$\nJadi, jawaban yang tepat adalah E.",
    "hasDiagram": false
  },
  {
    "id": 275,
    "code": "TRG-275",
    "level": "L1",
    "cognitiveTag": "C2 (Memahami)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Sudut Diagonal Ruang pada Kubus",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai tangen sudut antara diagonal ruang kubus dan bidang alasnya berdasarkan gambar kubus.",
    "question": "Perhatikan gambar kubus $ABCD.EFGH$ berpanjang rusuk $a$ berikut. Sudut $\\alpha$ menyatakan sudut antara diagonal ruang $AG$ dan bidang alas $ABCD$ (yakni $\\angle GAC$). Nilai dari $\\tan \\alpha$ adalah ....",
    "options": {
      "A": "$\\frac{1}{3}\\sqrt{3}$",
      "B": "$\\frac{1}{3}\\sqrt{6}$",
      "C": "$\\frac{1}{2}\\sqrt{2}$",
      "D": "$\\sqrt{2}$",
      "E": "$1$"
    },
    "answer": "C",
    "explanation": "Pada kubus berpanjang rusuk $a$, panjang diagonal bidang alas $AC = a\\sqrt{2}$ dan panjang rusuk tegak $CG = a$.\nKarena $CG$ tegak lurus terhadap bidang alas $ABCD$, segitiga $ACG$ siku-siku di $C$, sehingga:\n$$\\tan \\alpha = \\frac{CG}{AC} = \\frac{a}{a\\sqrt{2}} = \\frac{1}{\\sqrt{2}} = \\frac{1}{2}\\sqrt{2}$$\nJadi, jawaban yang tepat adalah C.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Kubus ABCD.EFGH dengan sudut α antara diagonal ruang AG dan alas ABCD",
      "points": [
        { "id": "A", "x": 0, "y": 0, "label": "A", "labelOffset": [-0.4, -0.35], "dot": true },
        { "id": "B", "x": 4, "y": 0, "label": "B", "labelOffset": [0.35, -0.35], "dot": true },
        { "id": "C", "x": 5.8, "y": 1.2, "label": "C", "labelOffset": [0.45, -0.15], "dot": true },
        { "id": "D", "x": 1.8, "y": 1.2, "label": "D", "labelOffset": [-0.4, 0.15], "dot": true },
        { "id": "E", "x": 0, "y": 4, "label": "E", "labelOffset": [-0.4, 0.2], "dot": true },
        { "id": "F", "x": 4, "y": 4, "label": "F", "labelOffset": [0.35, -0.15], "dot": true },
        { "id": "G", "x": 5.8, "y": 5.2, "label": "G", "labelOffset": [0.4, 0.25], "dot": true },
        { "id": "H", "x": 1.8, "y": 5.2, "label": "H", "labelOffset": [-0.35, 0.3], "dot": true }
      ],
      "polygons": [
        { "points": ["A", "C", "G"], "fill": "rgba(79,70,229,0.14)", "stroke": "#4f46e5", "strokeWidth": 1.5 }
      ],
      "segments": [
        { "from": "A", "to": "B", "label": "a", "labelOffset": [0, -0.45], "color": "slate" },
        { "from": "B", "to": "C", "color": "slate" },
        { "from": "C", "to": "D", "dashed": true, "color": "slate" },
        { "from": "D", "to": "A", "dashed": true, "color": "slate" },
        { "from": "E", "to": "F", "color": "slate" },
        { "from": "F", "to": "G", "color": "slate" },
        { "from": "G", "to": "H", "color": "slate" },
        { "from": "H", "to": "E", "color": "slate" },
        { "from": "A", "to": "E", "color": "slate" },
        { "from": "B", "to": "F", "color": "slate" },
        { "from": "C", "to": "G", "label": "a", "labelOffset": [0.4, 0], "color": "indigo" },
        { "from": "D", "to": "H", "dashed": true, "color": "slate" },
        { "from": "A", "to": "C", "dashed": true, "color": "teal" },
        { "from": "A", "to": "G", "color": "rose" }
      ],
      "angles": [
        { "vertex": "A", "from": "C", "to": "G", "label": "α", "radius": 1.35, "color": "rose" }
      ]
    }
  },
  {
    "id": 276,
    "code": "TRG-276",
    "level": "L1",
    "cognitiveTag": "C1 (Mengingat)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Resultan Vektor Gaya dengan Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Menghitung besar resultan dua vektor gaya yang membentuk sudut tertentu menggunakan rumus kosinus.",
    "question": "Dua buah gaya $F_1 = 6\\text{ N}$ dan $F_2 = 10\\text{ N}$ bekerja pada satu titik tangkap dan saling membentuk sudut $60^\\circ$. Besar resultan kedua gaya tersebut adalah ....",
    "options": {
      "A": "$14\\text{ N}$",
      "B": "$2\\sqrt{19}\\text{ N}$",
      "C": "$2\\sqrt{34}\\text{ N}$",
      "D": "$16\\text{ N}$",
      "E": "$8\\sqrt{3}\\text{ N}$"
    },
    "answer": "A",
    "explanation": "Besar resultan dua gaya $F_1$ dan $F_2$ yang mengapit sudut $\\theta$ adalah:\n$$R = \\sqrt{F_1^2 + F_2^2 + 2F_1 F_2 \\cos \\theta}$$\nSubstitusikan $F_1 = 6$, $F_2 = 10$, dan $\\theta = 60^\\circ$:\n$$R = \\sqrt{6^2 + 10^2 + 2(6)(10)\\cos 60^\\circ} = \\sqrt{36 + 100 + 120\\left(\\frac{1}{2}\\right)} = \\sqrt{196} = 14\\text{ N}$$\nJadi, jawaban yang tepat adalah A.",
    "hasDiagram": false
  },
  {
    "id": 277,
    "code": "TRG-277",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Sudut antara Dua Garis Lurus",
    "grade": "Kelas 11",
    "indicator": "Menentukan besar sudut lancip yang dibentuk oleh dua garis lurus berdasarkan gradien keduanya.",
    "question": "Besar sudut lancip yang dibentuk oleh garis $g_1: y = 3x - 2$ dan garis $g_2: y = \\frac{1}{2}x + 4$ adalah ....",
    "options": {
      "A": "$15^\\circ$",
      "B": "$30^\\circ$",
      "C": "$60^\\circ$",
      "D": "$75^\\circ$",
      "E": "$45^\\circ$"
    },
    "answer": "E",
    "explanation": "Dari persamaan kedua garis, diperoleh gradien $m_1 = 3$ dan $m_2 = \\frac{1}{2}$.\nBesar sudut lancip $\\theta$ antara dua garis memenuhi:\n$$\\tan \\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right| = \\left|\\frac{3 - \\frac{1}{2}}{1 + 3\\left(\\frac{1}{2}\\right)}\\right| = \\left|\\frac{\\frac{5}{2}}{\\frac{5}{2}}\\right| = 1$$\nKarena $\\theta$ merupakan sudut lancip, maka $\\theta = 45^\\circ$.\nJadi, jawaban yang tepat adalah E.",
    "hasDiagram": false
  },
  {
    "id": 278,
    "code": "TRG-278",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Sudut Bidang pada Limas Segi Empat Beraturan",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai kosinus sudut antara bidang sisi tegak dan bidang alas pada limas segi empat beraturan.",
    "question": "Perhatikan gambar limas segi empat beraturan $T.ABCD$ berikut dengan panjang rusuk alas $AB = BC = 12\\text{ cm}$ dan panjang rusuk tegak $TA = TB = TC = TD = 10\\text{ cm}$. Jika titik $O$ adalah pusat alas, $M$ adalah titik tengah rusuk $BC$, dan $\\theta = \\angle TMO$ adalah sudut antara bidang $TBC$ dan bidang alas $ABCD$, maka nilai $\\cos \\theta$ adalah ....",
    "options": {
      "A": "$\\frac{3}{5}$",
      "B": "$\\frac{3}{4}$",
      "C": "$\\frac{4}{5}$",
      "D": "$\\frac{1}{4}\\sqrt{7}$",
      "E": "$\\frac{1}{3}\\sqrt{7}$"
    },
    "answer": "B",
    "explanation": "Karena alas $ABCD$ berbentuk persegi berpanjang rusuk $12\\text{ cm}$ dan $M$ titik tengah $BC$, maka:\n- $OM = \\frac{1}{2}AB = 6\\text{ cm}$\n- $BM = \\frac{1}{2}BC = 6\\text{ cm}$\nPada segitiga siku-siku $TMB$ (siku-siku di $M$), panjang apotema sisi tegak $TM$ adalah:\n$$TM = \\sqrt{TB^2 - BM^2} = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8\\text{ cm}$$\nPada segitiga siku-siku $TOM$ (siku-siku di $O$):\n$$\\cos \\theta = \\frac{OM}{TM} = \\frac{6}{8} = \\frac{3}{4}$$\nJadi, jawaban yang tepat adalah B.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Limas segi empat beraturan T.ABCD dengan sudut bidang θ = ∠TMO",
      "points": [
        { "id": "A", "x": 0, "y": 0, "label": "A", "labelOffset": [-0.4, -0.35], "dot": true },
        { "id": "B", "x": 5, "y": 0, "label": "B", "labelOffset": [0.35, -0.35], "dot": true },
        { "id": "C", "x": 6.8, "y": 1.8, "label": "C", "labelOffset": [0.45, 0], "dot": true },
        { "id": "D", "x": 1.8, "y": 1.8, "label": "D", "labelOffset": [-0.4, 0.2], "dot": true },
        { "id": "O", "x": 3.4, "y": 0.9, "label": "O", "labelOffset": [-0.4, -0.25], "dot": true },
        { "id": "M", "x": 5.9, "y": 0.9, "label": "M", "labelOffset": [0.45, -0.2], "dot": true },
        { "id": "T", "x": 3.4, "y": 6.2, "label": "T", "labelOffset": [0, 0.45], "dot": true }
      ],
      "polygons": [
        { "points": ["T", "O", "M"], "fill": "rgba(79,70,229,0.15)", "stroke": "#4f46e5", "strokeWidth": 1.5 }
      ],
      "segments": [
        { "from": "A", "to": "B", "label": "12 cm", "labelOffset": [0, -0.45], "color": "slate" },
        { "from": "B", "to": "C", "color": "slate" },
        { "from": "C", "to": "D", "dashed": true, "color": "slate" },
        { "from": "D", "to": "A", "dashed": true, "color": "slate" },
        { "from": "T", "to": "A", "color": "slate" },
        { "from": "T", "to": "B", "label": "10 cm", "labelOffset": [-0.65, -0.15], "color": "slate" },
        { "from": "T", "to": "C", "color": "slate" },
        { "from": "T", "to": "D", "dashed": true, "color": "slate" },
        { "from": "T", "to": "O", "dashed": true, "color": "indigo" },
        { "from": "O", "to": "M", "dashed": true, "color": "indigo" },
        { "from": "T", "to": "M", "color": "rose" }
      ],
      "angles": [
        { "vertex": "M", "from": "O", "to": "T", "label": "θ", "radius": 0.95, "color": "rose" },
        { "vertex": "O", "from": "M", "to": "T", "rightAngle": true, "radius": 0.4 }
      ]
    }
  },
  {
    "id": 279,
    "code": "TRG-279",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Aplikasi Trigonometri pada Gerak Parabola",
    "grade": "Kelas 11",
    "indicator": "Menentukan sudut-sudut elevasi yang menghasilkan jangkauan mendatar tertentu pada gerak parabola.",
    "question": "Sebuah peluru ditembakkan dari permukaan tanah datar dengan kecepatan awal $v_0 = 40\\text{ m/s}$ dan sudut elevasi $\\theta$ ($0^\\circ < \\theta < 90^\\circ$). Jangkauan mendatar peluru dirumuskan sebagai $R = \\frac{v_0^2 \\sin 2\\theta}{g}$ dengan $g = 10\\text{ m/s}^2$. Jika peluru jatuh pada jarak $80\\sqrt{3}\\text{ m}$ dari titik penembakan, maka pasangan sudut elevasi $\\theta$ yang mungkin adalah ....",
    "options": {
      "A": "$15^\\circ$ atau $75^\\circ$",
      "B": "$30^\\circ$ atau $45^\\circ$",
      "C": "$45^\\circ$ atau $60^\\circ$",
      "D": "$30^\\circ$ atau $60^\\circ$",
      "E": "$15^\\circ$ atau $60^\\circ$"
    },
    "answer": "D",
    "explanation": "Substitusikan $v_0 = 40$, $g = 10$, dan $R = 80\\sqrt{3}$ ke rumus jangkauan:\n$$80\\sqrt{3} = \\frac{40^2 \\sin 2\\theta}{10} = 160\\sin 2\\theta$$\n$$\\sin 2\\theta = \\frac{80\\sqrt{3}}{160} = \\frac{1}{2}\\sqrt{3}$$\nKarena $0^\\circ < \\theta < 90^\\circ$, maka $0^\\circ < 2\\theta < 180^\\circ$, sehingga:\n$$2\\theta = 60^\\circ \\Rightarrow \\theta = 30^\\circ \\quad \\text{atau} \\quad 2\\theta = 120^\\circ \\Rightarrow \\theta = 60^\\circ$$\nJadi, jawaban yang tepat adalah D.",
    "hasDiagram": false
  },
  {
    "id": 280,
    "code": "TRG-280",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Deret Geometri Tak Hingga Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Menghitung jumlah deret geometri tak hingga yang rasionya berbentuk kuadrat fungsi trigonometri.",
    "question": "Diketahui $\\tan \\theta = \\frac{3}{4}$ dengan $\\theta$ merupakan sudut lancip. Jumlah deret geometri tak hingga $1 + \\cos^2 \\theta + \\cos^4 \\theta + \\cos^6 \\theta + \\dots$ adalah ....",
    "options": {
      "A": "$\\frac{25}{16}$",
      "B": "$\\frac{16}{9}$",
      "C": "$\\frac{25}{9}$",
      "D": "$\\frac{5}{3}$",
      "E": "$5$"
    },
    "answer": "C",
    "explanation": "Karena $\\theta$ lancip dan $\\tan \\theta = \\frac{3}{4}$, maka $\\sin \\theta = \\frac{3}{5}$ dan $\\cos \\theta = \\frac{4}{5}$.\nDeret tersebut adalah deret geometri tak hingga dengan suku pertama $a = 1$ dan rasio $r = \\cos^2 \\theta = \\frac{16}{25}$ (karena $|r| < 1$, deret konvergen).\nJumlah deret tak hingga adalah:\n$$S_\\infty = \\frac{a}{1 - r} = \\frac{1}{1 - \\cos^2 \\theta} = \\frac{1}{\\sin^2 \\theta} = \\frac{1}{\\left(\\frac{3}{5}\\right)^2} = \\frac{25}{9}$$\nJadi, jawaban yang tepat adalah C.",
    "hasDiagram": false
  },
  {
    "id": 281,
    "code": "TRG-281",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Aplikasi Trigonometri pada Trapesium Sama Kaki",
    "grade": "Kelas 11",
    "indicator": "Menghitung luas trapesium sama kaki dari panjang sisi atas, kaki, dan sudut alas yang disajikan pada gambar.",
    "question": "Perhatikan gambar trapesium sama kaki $ABCD$ dengan $AB \\parallel DC$ berikut. Diketahui panjang sisi atas $DC = 8\\text{ cm}$, panjang kaki $AD = BC = 10\\text{ cm}$, dan $\\angle DAB = \\angle CBA = 60^\\circ$. Luas trapesium $ABCD$ adalah ....",
    "options": {
      "A": "$65\\sqrt{3}\\text{ cm}^2$",
      "B": "$40\\sqrt{3}\\text{ cm}^2$",
      "C": "$90\\sqrt{3}\\text{ cm}^2$",
      "D": "$65\\text{ cm}^2$",
      "E": "$130\\sqrt{3}\\text{ cm}^2$"
    },
    "answer": "A",
    "explanation": "Tarik garis tinggi $DE \\perp AB$ dan $CF \\perp AB$. Dari segitiga siku-siku $ADE$:\n- Tinggi trapesium: $DE = AD \\sin 60^\\circ = 10 \\cdot \\frac{\\sqrt{3}}{2} = 5\\sqrt{3}\\text{ cm}$\n- Alas segitiga: $AE = AD \\cos 60^\\circ = 10 \\cdot \\frac{1}{2} = 5\\text{ cm}$\nKarena simetris, $BF = AE = 5\\text{ cm}$ dan $EF = DC = 8\\text{ cm}$, sehingga:\n$$AB = AE + EF + BF = 5 + 8 + 5 = 18\\text{ cm}$$\nLuas trapesium $ABCD$ adalah:\n$$L = \\frac{1}{2}(AB + DC) \\cdot DE = \\frac{1}{2}(18 + 8)(5\\sqrt{3}) = 13 \\cdot 5\\sqrt{3} = 65\\sqrt{3}\\text{ cm}^2$$\nJadi, jawaban yang tepat adalah A.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Trapesium sama kaki ABCD dengan sudut alas 60°",
      "points": [
        { "id": "A", "x": 0, "y": 0, "label": "A", "labelOffset": [-0.4, -0.35], "dot": true },
        { "id": "E", "x": 2.5, "y": 0, "label": "E", "labelOffset": [0, -0.45], "dot": true },
        { "id": "F", "x": 6.5, "y": 0, "label": "F", "labelOffset": [0, -0.45], "dot": true },
        { "id": "B", "x": 9, "y": 0, "label": "B", "labelOffset": [0.4, -0.35], "dot": true },
        { "id": "C", "x": 6.5, "y": 4.33, "label": "C", "labelOffset": [0.35, 0.3], "dot": true },
        { "id": "D", "x": 2.5, "y": 4.33, "label": "D", "labelOffset": [-0.35, 0.3], "dot": true }
      ],
      "polygons": [
        { "points": ["A", "B", "C", "D"], "fill": "rgba(13,148,136,0.13)", "stroke": "#0d9488", "strokeWidth": 1.8 }
      ],
      "segments": [
        { "from": "A", "to": "B", "color": "teal" },
        { "from": "B", "to": "C", "label": "10 cm", "labelOffset": [0.65, 0.2], "color": "teal" },
        { "from": "C", "to": "D", "label": "8 cm", "labelOffset": [0, 0.4], "color": "teal" },
        { "from": "D", "to": "A", "label": "10 cm", "labelOffset": [-0.65, 0.2], "color": "teal" },
        { "from": "D", "to": "E", "dashed": true, "color": "indigo" },
        { "from": "C", "to": "F", "dashed": true, "color": "indigo" }
      ],
      "angles": [
        { "vertex": "A", "from": "B", "to": "D", "label": "60°", "radius": 0.95, "color": "rose" },
        { "vertex": "B", "from": "C", "to": "A", "label": "60°", "radius": 0.95, "color": "rose" },
        { "vertex": "E", "from": "A", "to": "D", "rightAngle": true, "radius": 0.4 }
      ]
    }
  },
  {
    "id": 282,
    "code": "TRG-282",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Sistem Persamaan Trigonometri Dua Variabel",
    "grade": "Kelas 11",
    "indicator": "Menyelesaikan sistem persamaan linear dalam fungsi trigonometri dua sudut lancip.",
    "question": "Diketahui $x$ dan $y$ adalah sudut-sudut lancip ($0^\\circ < x, y < 90^\\circ$) yang memenuhi sistem persamaan:\n$$\\begin{cases} 4\\sin x + 2\\cos y = 3 \\\\ 2\\sin x - 4\\cos y = -1 \\end{cases}$$\nNilai dari $\\tan x + \\tan y$ adalah ....",
    "options": {
      "A": "$\\frac{2}{3}\\sqrt{3}$",
      "B": "$\\sqrt{3}$",
      "C": "$\\frac{4}{3}$",
      "D": "$2\\sqrt{3}$",
      "E": "$\\frac{4}{3}\\sqrt{3}$"
    },
    "answer": "E",
    "explanation": "Eliminasi $\\cos y$ dengan mengalikan persamaan pertama dengan $2$:\n$$8\\sin x + 4\\cos y = 6$$\nJumlahkan dengan persamaan kedua $2\\sin x - 4\\cos y = -1$:\n$$10\\sin x = 5 \\Rightarrow \\sin x = \\frac{1}{2}$$\nKarena $x$ lancip, maka $x = 30^\\circ$.\nSubstitusikan $\\sin x = \\frac{1}{2}$ ke persamaan pertama:\n$$4\\left(\\frac{1}{2}\\right) + 2\\cos y = 3 \\Rightarrow 2 + 2\\cos y = 3 \\Rightarrow \\cos y = \\frac{1}{2}$$\nKarena $y$ lancip, maka $y = 60^\\circ$.\nDengan demikian:\n$$\\tan x + \\tan y = \\tan 30^\\circ + \\tan 60^\\circ = \\frac{1}{3}\\sqrt{3} + \\sqrt{3} = \\frac{4}{3}\\sqrt{3}$$\nJadi, jawaban yang tepat adalah E.",
    "hasDiagram": false
  },
  {
    "id": 283,
    "code": "TRG-283",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Sudut Garis dan Bidang pada Balok",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai kosinus sudut antara diagonal ruang balok dan bidang alasnya.",
    "question": "Diketahui balok $ABCD.EFGH$ dengan panjang $AB = 3\\text{ cm}$, lebar $BC = 4\\text{ cm}$, dan tinggi $CG = 12\\text{ cm}$. Jika $\\beta$ adalah sudut antara diagonal ruang $AG$ dan bidang alas $ABCD$, maka nilai dari $\\cos \\beta$ adalah ....",
    "options": {
      "A": "$\\frac{12}{13}$",
      "B": "$\\frac{5}{13}$",
      "C": "$\\frac{5}{12}$",
      "D": "$\\frac{3}{13}$",
      "E": "$\\frac{4}{13}$"
    },
    "answer": "B",
    "explanation": "Proyeksi diagonal ruang $AG$ pada bidang alas $ABCD$ adalah diagonal alas $AC$, sehingga $\\beta = \\angle GAC$.\nHitung panjang $AC$ dan $AG$:\n- $AC = \\sqrt{AB^2 + BC^2} = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$\n- $AG = \\sqrt{AC^2 + CG^2} = \\sqrt{5^2 + 12^2} = 13\\text{ cm}$\nPada segitiga siku-siku $ACG$ (siku-siku di $C$):\n$$\\cos \\beta = \\frac{AC}{AG} = \\frac{5}{13}$$\nJadi, jawaban yang tepat adalah B.",
    "hasDiagram": false
  },
  {
    "id": 284,
    "code": "TRG-284",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Aplikasi Trigonometri pada Mekanika Bidang Miring",
    "grade": "Kelas 11",
    "indicator": "Menentukan besar gaya mendatar yang mempertahankan kesetimbangan benda pada bidang miring licin menggunakan penguraian vektor trigonometri.",
    "question": "Sebuah balok bermassa $10\\text{ kg}$ diletakkan di atas bidang miring licin yang membentuk sudut $\\theta = 37^\\circ$ terhadap bidang horizontal (gunakan $\\sin 37^\\circ = \\frac{3}{5}$, $\\cos 37^\\circ = \\frac{4}{5}$, dan $g = 10\\text{ m/s}^2$). Agar balok tetap diam, sebuah gaya mendatar $F$ (sejajar bidang horizontal) mendorong balok ke arah bidang miring. Besar gaya $F$ yang diperlukan adalah ....",
    "options": {
      "A": "$60\\text{ N}$",
      "B": "$80\\text{ N}$",
      "C": "$100\\text{ N}$",
      "D": "$75\\text{ N}$",
      "E": "$125\\text{ N}$"
    },
    "answer": "D",
    "explanation": "Berat balok adalah $W = m \\cdot g = 10 \\times 10 = 100\\text{ N}$.\nUraikan gaya-gaya sepanjang arah sejajar bidang miring licin:\n- Komponen gaya berat menuruni bidang miring: $W \\sin \\theta$\n- Komponen gaya mendatar $F$ yang mendorong naik bidang miring: $F \\cos \\theta$\nSyarat kesetimbangan agar balok tetap diam ($\\sum F_{\\parallel} = 0$):\n$$F \\cos 37^\\circ = W \\sin 37^\\circ \\Rightarrow F = W \\tan 37^\\circ$$\nKarena $\\tan 37^\\circ = \\frac{\\sin 37^\\circ}{\\cos 37^\\circ} = \\frac{3/5}{4/5} = \\frac{3}{4}$, maka:\n$$F = 100 \\times \\frac{3}{4} = 75\\text{ N}$$\nJadi, jawaban yang tepat adalah D.",
    "hasDiagram": false
  },
  {
    "id": 285,
    "code": "TRG-285",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Luas Irisan Dua Lingkaran Kongruen",
    "grade": "Kelas 11",
    "indicator": "Menghitung luas daerah irisan dua lingkaran kongruen yang masing-masing melewati pusat lingkaran lainnya.",
    "question": "Perhatikan gambar dua lingkaran kongruen berjari-jari $6\\text{ cm}$ yang berpusat di $P$ dan $Q$ berikut. Setiap lingkaran tepat melalui pusat lingkaran lainnya sehingga $PQ = 6\\text{ cm}$. Luas daerah irisan (yang diarsir) kedua lingkaran tersebut adalah ....",
    "options": {
      "A": "$(12\\pi - 9\\sqrt{3})\\text{ cm}^2$",
      "B": "$(24\\pi - 9\\sqrt{3})\\text{ cm}^2$",
      "C": "$(24\\pi - 18\\sqrt{3})\\text{ cm}^2$",
      "D": "$(18\\pi - 18\\sqrt{3})\\text{ cm}^2$",
      "E": "$(24\\pi - 36\\sqrt{3})\\text{ cm}^2$"
    },
    "answer": "C",
    "explanation": "Misalkan kedua lingkaran berpotongan di titik $A$ dan $B$. Karena $PA = QA = PQ = 6\\text{ cm}$, segitiga $PAQ$ sama sisi sehingga $\\angle APQ = 60^\\circ$. Demikian pula $\\angle BPQ = 60^\\circ$, sehingga sudut pusat $\\angle APB = 120^\\circ = \\frac{2\\pi}{3}\\text{ rad}$.\nDaerah irisan tersusun atas dua tembereng kongruen yang masing-masing berjari-jari $r = 6\\text{ cm}$ dengan sudut pusat $\\frac{2\\pi}{3}\\text{ rad}$.\nLuas satu tembereng:\n$$L_1 = \\frac{1}{2}r^2\\left(\\frac{2\\pi}{3} - \\sin 120^\\circ\\right) = \\frac{1}{2}(36)\\left(\\frac{2\\pi}{3} - \\frac{\\sqrt{3}}{2}\\right) = 12\\pi - 9\\sqrt{3}$$\nLuas seluruh irisan adalah:\n$$L_{\\text{irisan}} = 2L_1 = 2(12\\pi - 9\\sqrt{3}) = (24\\pi - 18\\sqrt{3})\\text{ cm}^2$$\nJadi, jawaban yang tepat adalah C.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Irisan dua lingkaran kongruen berpusat di P dan Q dengan PQ = r = 6 cm",
      "points": [
        { "id": "P", "x": -1.5, "y": 0, "label": "P", "labelOffset": [-0.45, -0.3], "dot": true },
        { "id": "Q", "x": 1.5, "y": 0, "label": "Q", "labelOffset": [0.45, -0.3], "dot": true },
        { "id": "A", "x": 0, "y": 2.6, "label": "A", "labelOffset": [0, 0.45], "dot": true },
        { "id": "B", "x": 0, "y": -2.6, "label": "B", "labelOffset": [0, -0.45], "dot": true }
      ],
      "segments": [
        { "from": "P", "to": "Q", "label": "6 cm", "labelOffset": [0, -0.4], "color": "slate" },
        { "from": "P", "to": "A", "label": "6 cm", "labelOffset": [-0.6, 0.25], "dashed": true, "color": "indigo" },
        { "from": "P", "to": "B", "dashed": true, "color": "indigo" },
        { "from": "Q", "to": "A", "dashed": true, "color": "teal" },
        { "from": "Q", "to": "B", "dashed": true, "color": "teal" },
        { "from": "A", "to": "B", "dashed": true, "color": "rose" }
      ],
      "circles": [
        { "center": "P", "radius": 3, "stroke": "#4f46e5" },
        { "center": "Q", "radius": 3, "stroke": "#0d9488" }
      ],
      "arcs": [
        { "center": "P", "radius": 3, "startDeg": -60, "endDeg": 60, "fill": "rgba(79,70,229,0.16)", "stroke": "#4f46e5", "sector": false },
        { "center": "Q", "radius": 3, "startDeg": 120, "endDeg": 240, "fill": "rgba(79,70,229,0.16)", "stroke": "#0d9488", "sector": false }
      ],
      "angles": [
        { "vertex": "P", "from": "B", "to": "A", "label": "120°", "radius": 0.7, "color": "rose" }
      ]
    }
  },
  {
    "id": 286,
    "code": "TRG-286",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Sudut Garis dan Bidang pada Kubus",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai sinus sudut antara garis miring dalam kubus dan bidang alasnya.",
    "question": "Pada kubus $ABCD.EFGH$ berpanjang rusuk $6\\text{ cm}$, titik $P$ merupakan titik tengah rusuk $CG$. Jika $\\theta$ adalah sudut antara garis $AP$ dan bidang alas $ABCD$, maka nilai dari $\\sin \\theta$ adalah ....",
    "options": {
      "A": "$\\frac{1}{3}$",
      "B": "$\\frac{2}{3}$",
      "C": "$\\frac{1}{2}\\sqrt{2}$",
      "D": "$\\frac{2}{3}\\sqrt{2}$",
      "E": "$\\frac{1}{4}\\sqrt{2}$"
    },
    "answer": "A",
    "explanation": "Proyeksi ruas garis $AP$ pada bidang alas $ABCD$ adalah diagonal alas $AC$, sehingga $\\theta = \\angle PAC$.\nHitung unsur-unsur segitiga siku-siku $ACP$ (siku-siku di $C$):\n- $AC = 6\\sqrt{2}\\text{ cm}$\n- $CP = \\frac{1}{2}CG = 3\\text{ cm}$\n- $AP = \\sqrt{AC^2 + CP^2} = \\sqrt{(6\\sqrt{2})^2 + 3^2} = \\sqrt{72 + 9} = \\sqrt{81} = 9\\text{ cm}$\nDengan demikian:\n$$\\sin \\theta = \\frac{CP}{AP} = \\frac{3}{9} = \\frac{1}{3}$$\nJadi, jawaban yang tepat adalah A.",
    "hasDiagram": false
  },
  {
    "id": 287,
    "code": "TRG-287",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Aplikasi Trigonometri pada Layang-Layang",
    "grade": "Kelas 11",
    "indicator": "Menghitung luas layang-layang menggunakan perbandingan trigonometri dan teorema Pythagoras pada diagonalnya.",
    "question": "Sebuah layang-layang $ABCD$ memiliki sepasang sisi pendek $AB = AD = 6\\text{ cm}$ dan sepasang sisi panjang $BC = DC = 14\\text{ cm}$. Jika besar sudut $\\angle BAD = 120^\\circ$, maka luas layang-layang $ABCD$ adalah ....",
    "options": {
      "A": "$39\\sqrt{3}\\text{ cm}^2$",
      "B": "$42\\sqrt{3}\\text{ cm}^2$",
      "C": "$96\\sqrt{3}\\text{ cm}^2$",
      "D": "$48\\sqrt{3}\\text{ cm}^2$",
      "E": "$48\\text{ cm}^2$"
    },
    "answer": "D",
    "explanation": "Misalkan kedua diagonal $AC$ dan $BD$ berpotongan tegak lurus di titik $M$. Karena sumbu simetri $AC$ membagi $\\angle BAD$ sama besar, maka $\\angle BAM = 60^\\circ$.\nPada segitiga siku-siku $AMB$:\n- $AM = AB \\cos 60^\\circ = 6 \\cdot \\frac{1}{2} = 3\\text{ cm}$\n- $BM = AB \\sin 60^\\circ = 6 \\cdot \\frac{\\sqrt{3}}{2} = 3\\sqrt{3}\\text{ cm}$, sehingga $BD = 2BM = 6\\sqrt{3}\\text{ cm}$\nPada segitiga siku-siku $CMB$:\n$$CM = \\sqrt{BC^2 - BM^2} = \\sqrt{14^2 - (3\\sqrt{3})^2} = \\sqrt{196 - 27} = \\sqrt{169} = 13\\text{ cm}$$\nMaka $AC = AM + CM = 3 + 13 = 16\\text{ cm}$, sehingga luas layang-layang adalah:\n$$L = \\frac{1}{2} \\cdot AC \\cdot BD = \\frac{1}{2}(16)(6\\sqrt{3}) = 48\\sqrt{3}\\text{ cm}^2$$\nJadi, jawaban yang tepat adalah D.",
    "hasDiagram": false
  },
  {
    "id": 288,
    "code": "TRG-288",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Panjang Kombinasi Linear Vektor dengan Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Menghitung panjang selisih dua vektor yang diketahui besar dan sudut apitnya menggunakan perkalian titik kosinus.",
    "question": "Diketahui dua vektor $\\vec{u}$ dan $\\vec{v}$ pada bidang dengan panjang $|\\vec{u}| = 5$ dan $|\\vec{v}| = 4$. Jika besar sudut yang dibentuk oleh $\\vec{u}$ dan $\\vec{v}$ adalah $60^\\circ$, maka nilai dari $|\\vec{u} - 2\\vec{v}|$ adalah ....",
    "options": {
      "A": "$3$",
      "B": "$7$",
      "C": "$\\sqrt{89}$",
      "D": "$\\sqrt{129}$",
      "E": "$13$"
    },
    "answer": "B",
    "explanation": "Gunakan sifat kuadrat panjang vektor $|\\vec{u} - 2\\vec{v}|^2 = |\\vec{u}|^2 - 4(\\vec{u} \\cdot \\vec{v}) + 4|\\vec{v}|^2$.\nHitung hasil kali titik $\\vec{u} \\cdot \\vec{v} = |\\vec{u}||\\vec{v}|\\cos 60^\\circ = 5 \\cdot 4 \\cdot \\frac{1}{2} = 10$.\nSubstitusikan ke rumus kuadrat panjang:\n$$|\\vec{u} - 2\\vec{v}|^2 = 5^2 - 4(10) + 4(4^2) = 25 - 40 + 64 = 49$$\nSehingga $|\\vec{u} - 2\\vec{v}| = \\sqrt{49} = 7$.\nJadi, jawaban yang tepat adalah B.",
    "hasDiagram": false
  },
  {
    "id": 289,
    "code": "TRG-289",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Integrasi Grafik Trigonometri dan Geometri Analitik",
    "grade": "Kelas 11",
    "indicator": "Menghitung luas segitiga yang dibentuk oleh titik-titik potong dan titik minimum grafik fungsi kosinus pada interval $[0, 2\\pi]$.",
    "question": "Perhatikan grafik fungsi $f(x) = 2\\cos x$ dan garis mendatar $y = 1$ pada interval $0 \\le x \\le 2\\pi$ berikut. Titik $A$ dan $B$ merupakan titik potong kedua grafik, sedangkan titik $C$ merupakan titik minimum grafik $f(x)$ pada interval tersebut. Luas segitiga $ABC$ adalah ....",
    "options": {
      "A": "$\\pi$ satuan luas",
      "B": "$\\frac{4}{3}\\pi$ satuan luas",
      "C": "$\\frac{3}{2}\\pi$ satuan luas",
      "D": "$4\\pi$ satuan luas",
      "E": "$2\\pi$ satuan luas"
    },
    "answer": "E",
    "explanation": "Tentukan koordinat titik $A$, $B$, dan $C$ pada interval $0 \\le x \\le 2\\pi$:\n- Titik potong $2\\cos x = 1 \\Rightarrow \\cos x = \\frac{1}{2}$, diperoleh $x = \\frac{\\pi}{3}$ dan $x = \\frac{5\\pi}{3}$. Maka $A\\left(\\frac{\\pi}{3}, 1\\right)$ dan $B\\left(\\frac{5\\pi}{3}, 1\\right)$.\n- Titik minimum $f(x) = 2\\cos x$ terjadi saat $\\cos x = -1$, yaitu $x = \\pi$, sehingga $C(\\pi, -2)$.\nPanjang alas mendatar $AB = \\frac{5\\pi}{3} - \\frac{\\pi}{3} = \\frac{4\\pi}{3}$, dan tinggi segitiga dari $C$ ke garis $y = 1$ adalah $t = 1 - (-2) = 3$.\nLuas segitiga $ABC$ adalah:\n$$L = \\frac{1}{2} \\cdot AB \\cdot t = \\frac{1}{2}\\left(\\frac{4\\pi}{3}\\right)(3) = 2\\pi \\text{ satuan luas}$$\nJadi, jawaban yang tepat adalah E.",
    "hasDiagram": true,
    "diagram": {
      "type": "trig-graph",
      "caption": "Grafik f(x) = 2 cos x dan garis y = 1 pada [0, 2π] dengan titik A, B, dan C",
      "xMin": 0,
      "xMax": 360,
      "xStep": 60,
      "xUnit": "rad",
      "yMin": -3,
      "yMax": 3,
      "yStep": 1,
      "xAxisLabel": "x (rad)",
      "yAxisLabel": "y",
      "curves": [
        { "fn": "cos", "a": 2, "b": 1, "c": 0, "d": 0, "label": "y = 2 cos x", "color": "indigo" },
        { "fn": "line", "a": 0, "b": 1, "c": 0, "d": 1, "label": "y = 1", "color": "rose", "dashed": true }
      ],
      "highlights": [
        { "xDeg": 60, "y": 1, "label": "A", "labelPos": "top-right" },
        { "xDeg": 300, "y": 1, "label": "B", "labelPos": "top-left" },
        { "xDeg": 180, "y": -2, "label": "C", "labelPos": "bottom" }
      ]
    }
  },
  {
    "id": 290,
    "code": "TRG-290",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Penjumlahan Deret Kuadrat Sinus Berhingga",
    "grade": "Kelas 11",
    "indicator": "Menghitung jumlah deret berhingga kuadrat sinus sudut-sudut kelipatan $5^\\circ$ dengan memanfaatkan sifat sudut berpenyiku.",
    "question": "Nilai dari $\\sin^2 5^\\circ + \\sin^2 10^\\circ + \\sin^2 15^\\circ + \\dots + \\sin^2 85^\\circ$ adalah ....",
    "options": {
      "A": "$8$",
      "B": "$9$",
      "C": "$8{,}5$",
      "D": "$9{,}5$",
      "E": "$17$"
    },
    "answer": "C",
    "explanation": "Banyaknya suku dari $5^\\circ$ hingga $85^\\circ$ dengan beda $5^\\circ$ adalah $\\frac{85}{5} = 17$ suku.\nGunakan sifat sudut berpenyiku $\\sin(90^\\circ - \\alpha) = \\cos \\alpha$, sehingga $\\sin^2 \\alpha + \\sin^2(90^\\circ - \\alpha) = \\sin^2 \\alpha + \\cos^2 \\alpha = 1$.\nPasangkan suku-suku secara simetris:\n- $(\\sin^2 5^\\circ + \\sin^2 85^\\circ) + (\\sin^2 10^\\circ + \\sin^2 80^\\circ) + \\dots + (\\sin^2 40^\\circ + \\sin^2 50^\\circ)$ terdiri atas $8$ pasang yang masing-masing bernilai $1$ (jumlah $= 8$).\n- Suku tengah yang tersisa adalah $\\sin^2 45^\\circ = \\left(\\frac{\\sqrt{2}}{2}\\right)^2 = 0{,}5$.\nTotal jumlahnya adalah $8 + 0{,}5 = 8{,}5$.\nJadi, jawaban yang tepat adalah C.",
    "hasDiagram": false
  },
  {
    "id": 291,
    "code": "TRG-291",
    "level": "L2",
    "cognitiveTag": "C3 (Menerapkan)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Aturan Kosinus pada Geometri Ruang Kubus",
    "grade": "Kelas 11",
    "indicator": "Menentukan nilai kosinus sudut pada segitiga ruang di dalam kubus menggunakan teorema Pythagoras dan aturan kosinus.",
    "question": "Pada kubus $ABCD.EFGH$ berpanjang rusuk $a$, titik $P$ adalah titik tengah rusuk $EF$ dan titik $Q$ adalah titik tengah rusuk $FG$. Nilai dari $\\cos(\\angle BPQ)$ adalah ....",
    "options": {
      "A": "$\\frac{1}{10}\\sqrt{10}$",
      "B": "$\\frac{3}{10}\\sqrt{10}$",
      "C": "$\\frac{1}{5}\\sqrt{5}$",
      "D": "$\\frac{4}{5}$",
      "E": "$\\frac{1}{2}\\sqrt{2}$"
    },
    "answer": "A",
    "explanation": "Tanpa mengurangi keumuman, misalkan panjang rusuk kubus $a = 2$ satuan.\nHitung panjang ketiga sisi segitiga $BPQ$:\n- Pada $\\triangle BFP$ siku-siku di $F$: $BF = 2$, $FP = 1$, sehingga $PB = \\sqrt{2^2 + 1^2} = \\sqrt{5}$.\n- Pada $\\triangle BFQ$ siku-siku di $F$: $BF = 2$, $FQ = 1$, sehingga $QB = \\sqrt{2^2 + 1^2} = \\sqrt{5}$.\n- Pada $\\triangle PFQ$ siku-siku di $F$: $FP = 1$, $FQ = 1$, sehingga $PQ = \\sqrt{1^2 + 1^2} = \\sqrt{2}$.\nDengan aturan kosinus pada $\\triangle BPQ$:\n$$\\cos(\\angle BPQ) = \\frac{PB^2 + PQ^2 - QB^2}{2 \\cdot PB \\cdot PQ} = \\frac{5 + 2 - 5}{2\\sqrt{5}\\sqrt{2}} = \\frac{2}{2\\sqrt{10}} = \\frac{1}{\\sqrt{10}} = \\frac{1}{10}\\sqrt{10}$$\nJadi, jawaban yang tepat adalah A.",
    "hasDiagram": false
  },
  {
    "id": 292,
    "code": "TRG-292",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Nilai Ekstrem Fungsi Rasional Kuadrat Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Menganalisis selisih nilai maksimum dan minimum fungsi pecahan berbentuk kuadrat trigonometri dengan mereduksinya ke bentuk $a\\cos 2x + b\\sin 2x + c$.",
    "question": "Diketahui fungsi $f(x) = \\frac{6}{2\\sin^2 x + 4\\sin x \\cos x + 5\\cos^2 x}$ untuk semua $x \\in \\mathbb{R}$. Selisih antara nilai maksimum dan nilai minimum fungsi $f(x)$ adalah ....",
    "options": {
      "A": "$3$",
      "B": "$4$",
      "C": "$6$",
      "D": "$5$",
      "E": "$7$"
    },
    "answer": "D",
    "explanation": "Misalkan penyebut $h(x) = 2\\sin^2 x + 4\\sin x \\cos x + 5\\cos^2 x$. Sederhanakan menggunakan identitas $\\sin^2 x + \\cos^2 x = 1$, $\\cos^2 x = \\frac{1 + \\cos 2x}{2}$, dan $2\\sin x \\cos x = \\sin 2x$:\n$$h(x) = 2(\\sin^2 x + \\cos^2 x) + 3\\cos^2 x + 2\\sin 2x$$\n$$= 2 + \\frac{3(1 + \\cos 2x)}{2} + 2\\sin 2x = \\frac{7}{2} + \\frac{3}{2}\\cos 2x + 2\\sin 2x$$\nAmplitudo dari $\\frac{3}{2}\\cos 2x + 2\\sin 2x$ adalah $R = \\sqrt{\\left(\\frac{3}{2}\\right)^2 + 2^2} = \\sqrt{\\frac{9}{4} + 4} = \\frac{5}{2}$.\nMaka rentang nilai penyebut adalah $h_{\\min} = \\frac{7}{2} - \\frac{5}{2} = 1$ dan $h_{\\text{maks}} = \\frac{7}{2} + \\frac{5}{2} = 6$.\nKarena $h(x) > 0$, diperoleh:\n- $f_{\\text{maks}} = \\frac{6}{h_{\\min}} = \\frac{6}{1} = 6$\n- $f_{\\min} = \\frac{6}{h_{\\text{maks}}} = \\frac{6}{6} = 1$\nSelisih nilai maksimum dan minimumnya adalah $6 - 1 = 5$.\nJadi, jawaban yang tepat adalah D.",
    "hasDiagram": false
  },
  {
    "id": 293,
    "code": "TRG-293",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Optimasi Persegi Panjang dalam Setengah Lingkaran",
    "grade": "Kelas 11",
    "indicator": "Menentukan keliling persegi panjang di dalam setengah lingkaran pada kondisi luas persegi panjang mencapai nilai maksimum.",
    "question": "Perhatikan gambar persegi panjang $PQRS$ di dalam setengah lingkaran berpusat di $O$ dengan jari-jari $8\\text{ cm}$ berikut. Sisi $PQ$ terletak pada diameter $AB$, sedangkan titik $R$ dan $S$ terletak pada busur setengah lingkaran dengan $\\angle ROB = \\theta$ ($0^\\circ < \\theta < 90^\\circ$). Keliling persegi panjang $PQRS$ tepat pada saat luasnya mencapai nilai maksimum adalah ....",
    "options": {
      "A": "$16\\sqrt{2}\\text{ cm}$",
      "B": "$24\\sqrt{2}\\text{ cm}$",
      "C": "$16\\sqrt{5}\\text{ cm}$",
      "D": "$32\\text{ cm}$",
      "E": "$12\\sqrt{2}\\text{ cm}$"
    },
    "answer": "B",
    "explanation": "Dari segitiga siku-siku $OQR$ dengan $OR = 8\\text{ cm}$ dan $\\angle ROQ = \\theta$, diperoleh $OQ = 8\\cos \\theta$ dan $QR = 8\\sin \\theta$.\nOleh kesimetrian, panjang $PQ = 2OQ = 16\\cos \\theta$.\nLuas persegi panjang $PQRS$ adalah:\n$$L(\\theta) = PQ \\times QR = (16\\cos \\theta)(8\\sin \\theta) = 64(2\\sin \\theta \\cos \\theta) = 64\\sin 2\\theta$$\nLuas mencapai maksimum ketika $\\sin 2\\theta = 1$, yaitu $2\\theta = 90^\\circ \\Rightarrow \\theta = 45^\\circ$.\nPada saat $\\theta = 45^\\circ$:\n- $PQ = 16\\cos 45^\\circ = 8\\sqrt{2}\\text{ cm}$\n- $QR = 8\\sin 45^\\circ = 4\\sqrt{2}\\text{ cm}$\nKeliling persegi panjang $PQRS$ pada kondisi tersebut adalah:\n$$K = 2(PQ + QR) = 2(8\\sqrt{2} + 4\\sqrt{2}) = 24\\sqrt{2}\\text{ cm}$$\nJadi, jawaban yang tepat adalah B.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Persegi panjang PQRS di dalam setengah lingkaran berjari-jari 8 cm",
      "points": [
        { "id": "A", "x": -4, "y": 0, "label": "A", "labelOffset": [-0.4, -0.35], "dot": true },
        { "id": "O", "x": 0, "y": 0, "label": "O", "labelOffset": [0, -0.45], "dot": true },
        { "id": "B", "x": 4, "y": 0, "label": "B", "labelOffset": [0.4, -0.35], "dot": true },
        { "id": "P", "x": -3.15, "y": 0, "label": "P", "labelOffset": [0, -0.45], "dot": true },
        { "id": "Q", "x": 3.15, "y": 0, "label": "Q", "labelOffset": [0, -0.45], "dot": true },
        { "id": "R", "x": 3.15, "y": 2.46, "label": "R", "labelOffset": [0.35, 0.3], "dot": true },
        { "id": "S", "x": -3.15, "y": 2.46, "label": "S", "labelOffset": [-0.35, 0.3], "dot": true }
      ],
      "polygons": [
        { "points": ["P", "Q", "R", "S"], "fill": "rgba(79,70,229,0.15)", "stroke": "#4f46e5", "strokeWidth": 1.8 }
      ],
      "segments": [
        { "from": "A", "to": "B", "color": "slate" },
        { "from": "P", "to": "Q", "color": "indigo" },
        { "from": "Q", "to": "R", "color": "indigo" },
        { "from": "R", "to": "S", "color": "indigo" },
        { "from": "S", "to": "P", "color": "indigo" },
        { "from": "O", "to": "R", "label": "8 cm", "labelOffset": [-0.45, 0.35], "color": "rose" }
      ],
      "arcs": [
        { "center": "O", "radius": 4, "startDeg": 0, "endDeg": 180, "stroke": "#334155" }
      ],
      "angles": [
        { "vertex": "O", "from": "B", "to": "R", "label": "θ", "radius": 0.95, "color": "rose" },
        { "vertex": "Q", "from": "O", "to": "R", "rightAngle": true, "radius": 0.35 }
      ]
    }
  },
  {
    "id": 294,
    "code": "TRG-294",
    "level": "L3",
    "cognitiveTag": "C5 (Mengevaluasi)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Kecukupan Data Trigonometri Segitiga (Model UTBK-SNBT)",
    "grade": "Kelas 11",
    "indicator": "Mengevaluasi kecukupan informasi dua pernyataan untuk menentukan jari-jari lingkaran luar segitiga lancip.",
    "question": "Diketahui $\\triangle ABC$ adalah segitiga lancip dengan panjang sisi di hadapan sudut $A, B, C$ berturut-turut $a, b, c$. Berapakah panjang jari-jari lingkaran luar $R$ dari segitiga $ABC$?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Panjang sisi $a = 12\\text{ cm}$.\n(2) Luas segitiga $ABC$ adalah $60\\text{ cm}^2$ dan $b \\cdot c = 150\\text{ cm}^2$.",
    "options": {
      "A": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
      "B": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
      "C": "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
      "D": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
      "E": "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
    },
    "answer": "C",
    "explanation": "Hubungan jari-jari lingkaran luar $R$, panjang sisi, dan luas segitiga $L$ adalah $2R = \\frac{a}{\\sin A}$ dan $L = \\frac{1}{2}bc\\sin A = \\frac{abc}{4R}$.\n- **Evaluasi (1) saja:** Hanya mengetahui $a = 12\\text{ cm}$ tanpa informasi sudut $A$ atau sisi lain tidak cukup menentukan $R$.\n- **Evaluasi (2) saja:** Dari $L = \\frac{1}{2}bc\\sin A$, diperoleh $60 = \\frac{1}{2}(150)\\sin A \\Rightarrow \\sin A = \\frac{4}{5}$. Namun panjang sisi $a$ masih bergantung pada nilai $b$ dan $c$ secara terpisah (misalnya $b = 15, c = 10$ dan $b = 12, c = 12{,}5$ keduanya membentuk segitiga lancip valid dengan $bc = 150$ dan $L = 60$, tetapi menghasilkan panjang $a$ dan $R$ berbeda). Jadi (2) saja tidak cukup.\n- **Evaluasi (1) dan (2) bersama-sama:** Diperoleh $a = 12$ dan $\\sin A = \\frac{4}{5}$ (atau langsung $R = \\frac{abc}{4L} = \\frac{12 \\times 150}{4 \\times 60} = 7{,}5\\text{ cm}$), dan segitiga lancipnya eksis karena $b^2 + c^2 = a^2 + 2bc\\cos A = 144 + 180 = 324 > 2bc = 300$. Jadi keduanya bersama-sama cukup.\nJawaban yang tepat adalah C.",
    "hasDiagram": false
  },
  {
    "id": 295,
    "code": "TRG-295",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Aplikasi Hukum Snellius dan Sudut Brewster",
    "grade": "Kelas 11",
    "indicator": "Menganalisis hubungan sudut datang dan sudut bias cahaya pada kondisi sudut Brewster menggunakan Hukum Snellius dan rumus sudut rangkap.",
    "question": "Seberkas sinar laser merambat dari udara menuju sebuah kristal optik berindeks bias $n = 2$ dengan sudut datang $\\theta_1$ ($0^\\circ < \\theta_1 < 90^\\circ$) dan sudut bias $\\theta_2$ memenuhi Hukum Snellius $\\sin \\theta_1 = n\\sin \\theta_2$. Sinar datang diatur tepat pada kondisi sudut Brewster sehingga sinar pantul dan sinar bias saling tegak lurus ($\\theta_1 + \\theta_2 = 90^\\circ$). Nilai dari $\\cos 2\\theta_1 + \\sin 2\\theta_2$ adalah ....",
    "options": {
      "A": "$-\\frac{7}{5}$",
      "B": "$-\\frac{1}{5}$",
      "C": "$\\frac{3}{5}$",
      "D": "$\\frac{7}{5}$",
      "E": "$\\frac{1}{5}$"
    },
    "answer": "E",
    "explanation": "Karena $\\theta_1 + \\theta_2 = 90^\\circ$, maka $\\theta_2 = 90^\\circ - \\theta_1$, sehingga $\\sin \\theta_2 = \\cos \\theta_1$.\nSubstitusikan ke Hukum Snellius $\\sin \\theta_1 = 2\\sin \\theta_2$:\n$$\\sin \\theta_1 = 2\\cos \\theta_1 \\Rightarrow \\tan \\theta_1 = 2$$\nUntuk sudut lancip $\\theta_1$ dengan $\\tan \\theta_1 = 2$, diperoleh $\\sin \\theta_1 = \\frac{2}{\\sqrt{5}}$ dan $\\cos \\theta_1 = \\frac{1}{\\sqrt{5}}$.\nHitung masing-masing suku:\n- $\\cos 2\\theta_1 = \\cos^2 \\theta_1 - \\sin^2 \\theta_1 = \\frac{1}{5} - \\frac{4}{5} = -\\frac{3}{5}$\n- $\\sin 2\\theta_2 = \\sin(180^\\circ - 2\\theta_1) = \\sin 2\\theta_1 = 2\\sin \\theta_1 \\cos \\theta_1 = 2\\left(\\frac{2}{\\sqrt{5}}\\right)\\left(\\frac{1}{\\sqrt{5}}\\right) = \\frac{4}{5}$\nMaka $\\cos 2\\theta_1 + \\sin 2\\theta_2 = -\\frac{3}{5} + \\frac{4}{5} = \\frac{1}{5}$.\nJadi, jawaban yang tepat adalah E.",
    "hasDiagram": false
  },
  {
    "id": 296,
    "code": "TRG-296",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Optimasi Sudut Lipatan Penampang Talang Air",
    "grade": "Kelas 11",
    "indicator": "Menentukan sudut lipatan optimal dan luas maksimum penampang melintang talang air berbentuk trapesium sama kaki.",
    "question": "Perhatikan gambar penampang melintang sebuah talang air berbentuk trapesium sama kaki tanpa tutup berikut yang dibuat dari pelat logam selebar $30\\text{ cm}$. Pelat dilipat menjadi tiga bagian sama panjang ($AB = AD = BC = 10\\text{ cm}$) dengan sudut kemiringan sisi miring terhadap perpanjangan alas datar sebesar $\\theta$ ($0^\\circ < \\theta \\le 90^\\circ$). Besar sudut $\\theta$ agar luas penampang talang maksimum serta nilai luas maksimumnya berturut-turut adalah ....",
    "options": {
      "A": "$\\theta = 60^\\circ$ dan $L_{\\text{maks}} = 75\\sqrt{3}\\text{ cm}^2$",
      "B": "$\\theta = 90^\\circ$ dan $L_{\\text{maks}} = 100\\text{ cm}^2$",
      "C": "$\\theta = 45^\\circ$ dan $L_{\\text{maks}} = (50 + 50\\sqrt{2})\\text{ cm}^2$",
      "D": "$\\theta = 60^\\circ$ dan $L_{\\text{maks}} = 100\\sqrt{3}\\text{ cm}^2$",
      "E": "$\\theta = 30^\\circ$ dan $L_{\\text{maks}} = 75\\sqrt{3}\\text{ cm}^2$"
    },
    "answer": "A",
    "explanation": "Dari geometri trapesium sama kaki:\n- Tinggi penampang: $t = 10\\sin \\theta$\n- Lebar bukaan atas: $CD = 10 + 2(10\\cos \\theta) = 10 + 20\\cos \\theta$\nLuas penampang talang adalah:\n$$L(\\theta) = \\frac{1}{2}(AB + CD) \\cdot t = \\frac{1}{2}(20 + 20\\cos \\theta)(10\\sin \\theta) = 100\\sin \\theta (1 + \\cos \\theta)$$\nKuadratkan untuk menerapkan ketaksamaan AM-GM pada 4 bilangan positif:\n$$[L(\\theta)]^2 = 100^2 \\sin^2 \\theta (1 + \\cos \\theta)^2 = \\frac{100^2}{3} \\cdot [3(1 - \\cos \\theta)](1 + \\cos \\theta)(1 + \\cos \\theta)(1 + \\cos \\theta)$$\nKarena jumlah keempat faktor konstan, yakni $3(1 - \\cos \\theta) + 3(1 + \\cos \\theta) = 6$, hasil kalinya mencapai maksimum saat keempat faktor sama besar:\n$$3(1 - \\cos \\theta) = 1 + \\cos \\theta \\Rightarrow 4\\cos \\theta = 2 \\Rightarrow \\cos \\theta = \\frac{1}{2} \\Rightarrow \\theta = 60^\\circ$$\nLuas maksimumnya adalah $L(60^\\circ) = 100\\left(\\frac{\\sqrt{3}}{2}\\right)\\left(1 + \\frac{1}{2}\\right) = 75\\sqrt{3}\\text{ cm}^2$.\nJadi, jawaban yang tepat adalah A.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Penampang melintang talang air trapesium sama kaki dengan sudut lipatan θ",
      "points": [
        { "id": "E", "x": -2.4, "y": 0, "dot": false },
        { "id": "A", "x": 0, "y": 0, "label": "A", "labelOffset": [0.15, -0.4], "dot": true },
        { "id": "B", "x": 3.5, "y": 0, "label": "B", "labelOffset": [-0.15, -0.4], "dot": true },
        { "id": "F", "x": 5.9, "y": 0, "dot": false },
        { "id": "C", "x": 5.51, "y": 2.87, "label": "C", "labelOffset": [0.35, 0.25], "dot": true },
        { "id": "D", "x": -2.01, "y": 2.87, "label": "D", "labelOffset": [-0.35, 0.25], "dot": true }
      ],
      "polygons": [
        { "points": ["A", "B", "C", "D"], "fill": "rgba(13,148,136,0.14)", "stroke": "#0d9488", "strokeWidth": 1.4 }
      ],
      "segments": [
        { "from": "A", "to": "B", "label": "10 cm", "labelOffset": [0, -0.45], "color": "indigo" },
        { "from": "A", "to": "D", "label": "10 cm", "labelOffset": [-0.65, 0.2], "color": "indigo" },
        { "from": "B", "to": "C", "label": "10 cm", "labelOffset": [0.65, 0.2], "color": "indigo" },
        { "from": "D", "to": "C", "dashed": true, "color": "teal" },
        { "from": "A", "to": "E", "dashed": true, "color": "slate" },
        { "from": "B", "to": "F", "dashed": true, "color": "slate" }
      ],
      "angles": [
        { "vertex": "A", "from": "D", "to": "E", "label": "θ", "radius": 0.9, "color": "rose" },
        { "vertex": "B", "from": "F", "to": "C", "label": "θ", "radius": 0.9, "color": "rose" }
      ]
    }
  },
  {
    "id": 297,
    "code": "TRG-297",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Deret Teleskopik Pecahan Sinus",
    "grade": "Kelas 11",
    "indicator": "Menghitung nilai eksak deret pecahan trigonometri menggunakan teknik teleskopik selisih kotangen.",
    "question": "Nilai eksak dari $\\sin 15^\\circ \\left(\\frac{1}{\\sin 15^\\circ \\sin 30^\\circ} + \\frac{1}{\\sin 30^\\circ \\sin 45^\\circ} + \\frac{1}{\\sin 45^\\circ \\sin 60^\\circ} + \\frac{1}{\\sin 60^\\circ \\sin 75^\\circ}\\right)$ adalah ....",
    "options": {
      "A": "$\\sqrt{3}$",
      "B": "$2$",
      "C": "$4$",
      "D": "$\\sqrt{6}$",
      "E": "$2\\sqrt{3}$"
    },
    "answer": "E",
    "explanation": "Gunakan identitas teleskopik $\\frac{\\sin(B - A)}{\\sin A \\sin B} = \\frac{\\sin B \\cos A - \\cos B \\sin A}{\\sin A \\sin B} = \\cot A - \\cot B$ untuk setiap suku dengan selisih sudut $B - A = 15^\\circ$:\n- $\\frac{\\sin 15^\\circ}{\\sin 15^\\circ \\sin 30^\\circ} = \\cot 15^\\circ - \\cot 30^\\circ$\n- $\\frac{\\sin 15^\\circ}{\\sin 30^\\circ \\sin 45^\\circ} = \\cot 30^\\circ - \\cot 45^\\circ$\n- $\\frac{\\sin 15^\\circ}{\\sin 45^\\circ \\sin 60^\\circ} = \\cot 45^\\circ - \\cot 60^\\circ$\n- $\\frac{\\sin 15^\\circ}{\\sin 60^\\circ \\sin 75^\\circ} = \\cot 60^\\circ - \\cot 75^\\circ$\nJumlahkan keempat persamaan (saling meniadakan secara teleskopik):\n$$\\text{Nilai} = \\cot 15^\\circ - \\cot 75^\\circ = \\cot 15^\\circ - \\tan 15^\\circ$$\nKarena $\\tan 15^\\circ = 2 - \\sqrt{3}$ dan $\\cot 15^\\circ = 2 + \\sqrt{3}$ (atau gunakan $\\cot \\alpha - \\tan \\alpha = 2\\cot 2\\alpha$):\n$$\\cot 15^\\circ - \\tan 15^\\circ = 2\\cot 30^\\circ = 2\\sqrt{3}$$\nJadi, jawaban yang tepat adalah E.",
    "hasDiagram": false
  },
  {
    "id": 298,
    "code": "TRG-298",
    "level": "L3",
    "cognitiveTag": "C5 (Mengevaluasi)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Analisis Parameter Eksistensi Solusi Persamaan Trigonometri",
    "grade": "Kelas 11",
    "indicator": "Menentukan interval nilai parameter real $k$ agar persamaan kuadrat trigonometri memiliki penyelesaian real dengan menganalisis daerah hasil fungsi sinus.",
    "question": "Himpunan semua nilai bilangan real $k$ agar persamaan $\\cos 2x + k\\sin x = 2k - 7$ memiliki penyelesaian real $x \\in \\mathbb{R}$ adalah ....",
    "options": {
      "A": "$-2 \\le k \\le 6$",
      "B": "$2 \\le k \\le 6$",
      "C": "$k \\le 2 \\text{ atau } k \\ge 6$",
      "D": "$k = 8$",
      "E": "Semua bilangan real $k$"
    },
    "answer": "B",
    "explanation": "Substitusikan $\\cos 2x = 1 - 2\\sin^2 x$ dan misalkan $u = \\sin x$ (dengan syarat $-1 \\le u \\le 1$):\n$$1 - 2u^2 + ku = 2k - 7$$\n$$2u^2 - ku + (2k - 8) = 0$$\nFaktorkan persamaan kuadrat tersebut:\n$$(2u - (k - 4))(u - 2) = 0$$\nDiperoleh akar $u = 2$ atau $u = \\frac{k - 4}{2}$.\nKarena nilai $\\sin x$ tidak pernah sama dengan $2$, agar terdapat $x \\in \\mathbb{R}$ yang memenuhi, akar $u = \\frac{k - 4}{2}$ wajib berada pada selang $[-1, 1]$:\n$$-1 \\le \\frac{k - 4}{2} \\le 1 \\Leftrightarrow -2 \\le k - 4 \\le 2 \\Leftrightarrow 2 \\le k \\le 6$$\nJadi, jawaban yang tepat adalah B.",
    "hasDiagram": false
  },
  {
    "id": 299,
    "code": "TRG-299",
    "level": "L3",
    "cognitiveTag": "C4 (Menganalisis)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Bidang Irisan Kubus dan Aturan Kosinus 3D",
    "grade": "Kelas 11",
    "indicator": "Menganalisis sudut dan luas bidang irisan berbentuk belah ketupat pada kubus dengan memadukan geometri ruang dan aturan kosinus.",
    "question": "Perhatikan gambar kubus $ABCD.EFGH$ berpanjang rusuk $6\\text{ cm}$ berikut. Titik $P$ dan $Q$ berturut-turut adalah titik tengah rusuk $AE$ dan $CG$. Bidang datar yang melalui titik $B$, $P$, $H$, dan $Q$ mengiris kubus membentuk belah ketupat $BPHQ$. Nilai $\\cos(\\angle PBQ)$ dan luas bidang irisan $BPHQ$ berturut-turut adalah ....",
    "options": {
      "A": "$\\frac{1}{5}$ dan $18\\sqrt{3}\\text{ cm}^2$",
      "B": "$\\frac{2}{5}$ dan $18\\sqrt{6}\\text{ cm}^2$",
      "C": "$\\frac{1}{3}$ dan $18\\sqrt{6}\\text{ cm}^2$",
      "D": "$\\frac{1}{5}$ dan $18\\sqrt{6}\\text{ cm}^2$",
      "E": "$\\frac{1}{5}$ dan $36\\sqrt{6}\\text{ cm}^2$"
    },
    "answer": "D",
    "explanation": "Hitung panjang sisi-sisi belah ketupat $BPHQ$ serta diagonal $PQ$:\n- $BP = \\sqrt{AB^2 + AP^2} = \\sqrt{6^2 + 3^2} = \\sqrt{45} = 3\\sqrt{5}\\text{ cm}$\n- $BQ = \\sqrt{BC^2 + CQ^2} = \\sqrt{6^2 + 3^2} = 3\\sqrt{5}\\text{ cm}$\n- Karena $P$ dan $Q$ sama tinggi di tengah $AE$ dan $CG$, maka $PQ = AC = 6\\sqrt{2}\\text{ cm}$.\nGunakan aturan kosinus pada $\\triangle BPQ$:\n$$\\cos(\\angle PBQ) = \\frac{BP^2 + BQ^2 - PQ^2}{2 \\cdot BP \\cdot BQ} = \\frac{45 + 45 - 72}{2(45)} = \\frac{18}{90} = \\frac{1}{5}$$\nMaka $\\sin(\\angle PBQ) = \\sqrt{1 - \\left(\\frac{1}{5}\\right)^2} = \\frac{2\\sqrt{6}}{5}$, sehingga luas belah ketupat $BPHQ$ adalah:\n$$L = BP \\cdot BQ \\cdot \\sin(\\angle PBQ) = (3\\sqrt{5})(3\\sqrt{5})\\left(\\frac{2\\sqrt{6}}{5}\\right) = 45 \\cdot \\frac{2\\sqrt{6}}{5} = 18\\sqrt{6}\\text{ cm}^2$$\n(Dapat pula dicek dengan diagonal: $L = \\frac{1}{2} \\cdot BH \\cdot PQ = \\frac{1}{2}(6\\sqrt{3})(6\\sqrt{2}) = 18\\sqrt{6}\\text{ cm}^2$.)\nJadi, jawaban yang tepat adalah D.",
    "hasDiagram": true,
    "diagram": {
      "type": "geometry",
      "caption": "Kubus ABCD.EFGH dengan bidang irisan belah ketupat BPHQ",
      "points": [
        { "id": "A", "x": 0, "y": 0, "label": "A", "labelOffset": [-0.4, -0.35], "dot": true },
        { "id": "B", "x": 4, "y": 0, "label": "B", "labelOffset": [0.35, -0.35], "dot": true },
        { "id": "C", "x": 5.8, "y": 1.2, "label": "C", "labelOffset": [0.45, -0.15], "dot": true },
        { "id": "D", "x": 1.8, "y": 1.2, "label": "D", "labelOffset": [-0.4, 0.15], "dot": true },
        { "id": "E", "x": 0, "y": 4, "label": "E", "labelOffset": [-0.4, 0.25], "dot": true },
        { "id": "F", "x": 4, "y": 4, "label": "F", "labelOffset": [0.35, -0.15], "dot": true },
        { "id": "G", "x": 5.8, "y": 5.2, "label": "G", "labelOffset": [0.4, 0.25], "dot": true },
        { "id": "H", "x": 1.8, "y": 5.2, "label": "H", "labelOffset": [-0.35, 0.3], "dot": true },
        { "id": "P", "x": 0, "y": 2, "label": "P", "labelOffset": [-0.45, 0], "dot": true },
        { "id": "Q", "x": 5.8, "y": 3.2, "label": "Q", "labelOffset": [0.45, 0], "dot": true }
      ],
      "polygons": [
        { "points": ["B", "Q", "H", "P"], "fill": "rgba(79,70,229,0.18)", "stroke": "#4f46e5", "strokeWidth": 1.8 }
      ],
      "segments": [
        { "from": "A", "to": "B", "label": "6 cm", "labelOffset": [0, -0.45], "color": "slate" },
        { "from": "B", "to": "C", "color": "slate" },
        { "from": "C", "to": "D", "dashed": true, "color": "slate" },
        { "from": "D", "to": "A", "dashed": true, "color": "slate" },
        { "from": "E", "to": "F", "color": "slate" },
        { "from": "F", "to": "G", "color": "slate" },
        { "from": "G", "to": "H", "color": "slate" },
        { "from": "H", "to": "E", "color": "slate" },
        { "from": "A", "to": "E", "color": "slate" },
        { "from": "B", "to": "F", "color": "slate" },
        { "from": "C", "to": "G", "color": "slate" },
        { "from": "D", "to": "H", "dashed": true, "color": "slate" },
        { "from": "B", "to": "P", "color": "indigo" },
        { "from": "B", "to": "Q", "color": "indigo" },
        { "from": "P", "to": "H", "color": "indigo" },
        { "from": "Q", "to": "H", "color": "indigo" },
        { "from": "P", "to": "Q", "dashed": true, "color": "rose" }
      ],
      "angles": [
        { "vertex": "B", "from": "Q", "to": "P", "radius": 0.9, "color": "rose" }
      ]
    }
  },
  {
    "id": 300,
    "code": "TRG-300",
    "level": "L3",
    "cognitiveTag": "C6 (Mencipta)",
    "topicId": 10,
    "topic": "Trigonometri Terpadu, Geometri Bidang/Ruang, & Penalaran HOTS",
    "subtopic": "Pemodelan 3D Sudut Elevasi Maksimum Sepanjang Lintasan",
    "grade": "Kelas 11",
    "indicator": "Merancang model geometri ruang multi-tahap untuk menentukan nilai tangen sudut elevasi terbesar puncak menara sepanjang suatu ruas jalan lurus.",
    "question": "Sebuah menara pengawas berdiri tegak lurus pada tanah datar di titik $O$. Sebuah jalan lurus menghubungkan pos $A$ (yang terletak tepat di sebelah selatan titik $O$) dan pos $B$ (yang terletak tepat di sebelah timur titik $O$). Dari pos $A$, sudut elevasi puncak menara adalah $45^\\circ$, sedangkan dari pos $B$, sudut elevasi puncak menara adalah $30^\\circ$. Jika seorang pengamat berjalan menyusuri jalan lurus dari pos $A$ ke pos $B$, maka nilai tangen sudut elevasi **terbesar** menuju puncak menara yang dapat diamatinya sepanjang perjalanan tersebut adalah ....",
    "options": {
      "A": "$1$",
      "B": "$\\frac{1}{2}\\sqrt{3}$",
      "C": "$\\frac{2}{3}\\sqrt{3}$",
      "D": "$\\sqrt{3}$",
      "E": "$2$"
    },
    "answer": "C",
    "explanation": "Misalkan tinggi menara adalah $OT = h$.\n1. Dari pos $A$ (elevasi $45^\\circ$): $OA = h\\cot 45^\\circ = h$.\n2. Dari pos $B$ (elevasi $30^\\circ$): $OB = h\\cot 30^\\circ = h\\sqrt{3}$.\n3. Karena selatan tegak lurus terhadap timur, $\\triangle AOB$ siku-siku di $O$ dengan panjang jalan:\n   $$AB = \\sqrt{OA^2 + OB^2} = \\sqrt{h^2 + 3h^2} = 2h$$\n4. Untuk sembarang titik $P$ pada ruas jalan $AB$, sudut elevasi $\\theta$ memenuhi $\\tan \\theta = \\frac{h}{OP}$. Nilai $\\theta$ terbesar terjadi saat jarak mendatar $OP$ minimum, yakni ketika $OP \\perp AB$ (karena $\\angle A$ dan $\\angle B$ lancip, kaki garis tinggi $P$ terletak di dalam ruas $AB$).\n5. Dari kesamaan luas $\\triangle AOB$:\n   $$OP = \\frac{OA \\cdot OB}{AB} = \\frac{h \\cdot h\\sqrt{3}}{2h} = \\frac{h\\sqrt{3}}{2}$$\n6. Nilai tangen sudut elevasi terbesarnya adalah:\n   $$\\tan \\theta_{\\text{maks}} = \\frac{h}{OP} = \\frac{h}{\\frac{h\\sqrt{3}}{2}} = \\frac{2}{\\sqrt{3}} = \\frac{2}{3}\\sqrt{3}$$\nJadi, jawaban yang tepat adalah C.",
    "hasDiagram": false
  }
];
