import { Topic } from '../types';

export const topic7: Topic = {
  id: 7,
  title: "Các phép tính với phân số",
  description: "Cộng, trừ, nhân, chia phân số và các bài toán liên quan",
  theory: `
### 1. Phép cộng, trừ phân số
- **Cùng mẫu:** Cộng/trừ tử, giữ nguyên mẫu.
- **Khác mẫu:** Quy đồng mẫu số rồi cộng/trừ.

### 2. Phép nhân, chia phân số
- **Nhân:** Tử nhân tử, mẫu nhân mẫu.
  $$ \\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{a \\cdot c}{b \\cdot d} $$
- **Chia:** Nhân với phân số nghịch đảo.
  $$ \\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c} $$

### 3. Tính chất phép nhân
- Giao hoán, Kết hợp.
- Phân phối đối với phép cộng: $a(b+c) = ab + ac$.

### 4. Bài toán về phân số
- Tìm giá trị phân số của một số cho trước: Muốn tìm $\\frac{m}{n}$ của số $a$, ta tính $a \\cdot \\frac{m}{n}$.
- Tìm một số biết giá trị phân số của nó: Muốn tìm một số biết $\\frac{m}{n}$ của nó bằng $a$, ta tính $a : \\frac{m}{n}$.
`,
  questions: [
    // 1. Trắc nghiệm
    {
      id: "q7-mc-1",
      type: "multiple-choice",
      text: "Kết quả của phép tính $\\frac{1}{2} + \\frac{1}{3}$ là:",
      options: ["2/5", "5/6", "1/6", "1/5"],
      correctAnswer: "5/6",
      explanation: "$\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$."
    },
    {
      id: "q7-mc-2",
      type: "multiple-choice",
      text: "Kết quả của phép nhân $\\frac{-2}{3} \\cdot \\frac{3}{4}$ là:",
      options: ["-1/2", "1/2", "-6/7", "6/12"],
      correctAnswer: "-1/2",
      explanation: "$\\frac{-6}{12} = \\frac{-1}{2}$."
    },
    {
      id: "q7-mc-3",
      type: "multiple-choice",
      text: "Số nghịch đảo của $\\frac{-5}{8}$ là:",
      options: ["5/8", "8/5", "-8/5", "8/-5"],
      correctAnswer: "-8/5",
      explanation: "Nghịch đảo là đảo ngược tử và mẫu."
    },
    {
      id: "q7-mc-4",
      type: "multiple-choice",
      text: "Tìm $\\frac{2}{3}$ của 12:",
      options: ["18", "8", "6", "4"],
      correctAnswer: "8",
      explanation: "$12 \\cdot \\frac{2}{3} = 8$."
    },

    // 2. Đúng/Sai
    {
      id: "q7-tf-1",
      type: "true-false",
      text: "Phép trừ phân số có tính chất giao hoán.",
      correctAnswer: "Sai",
      explanation: "$a - b \\neq b - a$."
    },
    {
      id: "q7-tf-2",
      type: "true-false",
      text: "Muốn chia hai phân số, ta lấy phân số thứ nhất nhân với phân số thứ hai đảo ngược.",
      correctAnswer: "Đúng",
      explanation: "Quy tắc chia phân số."
    },
    {
      id: "q7-tf-3",
      type: "true-false",
      text: "Tích của một phân số với 1 bằng chính nó.",
      correctAnswer: "Đúng",
      explanation: "Tính chất của phép nhân."
    },
    {
      id: "q7-tf-4",
      type: "true-false",
      text: "$\\frac{a}{b} + \\frac{c}{d} = \\frac{a+c}{b+d}$",
      correctAnswer: "Sai",
      explanation: "Phải quy đồng mẫu số."
    },

    // 3. Trả lời ngắn
    {
      id: "q7-sa-1",
      type: "short-answer",
      text: "Tìm nghịch đảo của phân số $\\frac{-3}{7}$.",
      correctAnswer: "-7/3",
      explanation: "Nghịch đảo là $\\frac{7}{-3}$ hay $\\frac{-7}{3}$."
    },
    {
      id: "q7-sa-2",
      type: "short-answer",
      text: "Tính: $\\frac{3}{4} - \\frac{1}{2}$ (Viết kết quả tối giản)",
      correctAnswer: "1/4",
      explanation: "$\\frac{3}{4} - \\frac{2}{4} = \\frac{1}{4}$."
    },
    {
      id: "q7-sa-3",
      type: "short-answer",
      text: "Tìm x biết $\\frac{2}{3} \\cdot x = \\frac{4}{9}$",
      correctAnswer: "2/3",
      explanation: "$x = \\frac{4}{9} : \\frac{2}{3} = \\frac{4}{9} \\cdot \\frac{3}{2} = \\frac{2}{3}$."
    },
    {
      id: "q7-sa-4",
      type: "short-answer",
      text: "Biết $\\frac{2}{5}$ số bi của An là 10 viên. Hỏi An có tất cả bao nhiêu viên bi?",
      correctAnswer: "25",
      explanation: "$10 : \\frac{2}{5} = 10 \\cdot \\frac{5}{2} = 25$."
    },

    // 4. Tự luận
    {
      id: "q7-es-1",
      type: "essay",
      text: "Một lớp học có 40 học sinh. Số học sinh giỏi chiếm $\\frac{1}{4}$ số học sinh cả lớp. Số học sinh khá bằng $\\frac{3}{5}$ số học sinh còn lại. Tính số học sinh trung bình (biết lớp chỉ có 3 loại học lực).",
      solution: `
1. Số học sinh giỏi: $40 \\cdot \\frac{1}{4} = 10$ (học sinh).
2. Số học sinh còn lại: $40 - 10 = 30$ (học sinh).
3. Số học sinh khá: $30 \\cdot \\frac{3}{5} = 18$ (học sinh).
4. Số học sinh trung bình: $30 - 18 = 12$ (học sinh).
      `
    },
    {
      id: "q7-es-2",
      type: "essay",
      text: "Tính nhanh: $A = \\frac{3}{7} \\cdot \\frac{5}{9} + \\frac{3}{7} \\cdot \\frac{4}{9} + \\frac{3}{7}$",
      solution: `
$A = \\frac{3}{7} \\cdot (\\frac{5}{9} + \\frac{4}{9} + 1)$
$A = \\frac{3}{7} \\cdot (\\frac{9}{9} + 1)$
$A = \\frac{3}{7} \\cdot (1 + 1)$
$A = \\frac{3}{7} \\cdot 2 = \\frac{6}{7}$
      `
    },
    {
      id: "q7-es-3",
      type: "essay",
      text: "Tìm x, biết: $\\frac{1}{2}x + \\frac{3}{4} = \\frac{5}{6}$",
      solution: `
$\\frac{1}{2}x = \\frac{5}{6} - \\frac{3}{4}$
$\\frac{1}{2}x = \\frac{10}{12} - \\frac{9}{12}$
$\\frac{1}{2}x = \\frac{1}{12}$
$x = \\frac{1}{12} : \\frac{1}{2}$
$x = \\frac{1}{12} \\cdot 2 = \\frac{1}{6}$
      `
    },
    {
      id: "q7-es-4",
      type: "essay",
      text: "Một quãng đường dài 120km. Giờ đầu ô tô đi được $\\frac{1}{3}$ quãng đường. Giờ thứ hai ô tô đi được $\\frac{2}{5}$ quãng đường còn lại. Hỏi sau hai giờ ô tô đi được bao nhiêu km?",
      solution: `
1. Quãng đường đi giờ đầu: $120 \\cdot \\frac{1}{3} = 40$ (km).
2. Quãng đường còn lại: $120 - 40 = 80$ (km).
3. Quãng đường đi giờ thứ hai: $80 \\cdot \\frac{2}{5} = 32$ (km).
4. Tổng quãng đường đi được: $40 + 32 = 72$ (km).
      `
    }
  ]
};
