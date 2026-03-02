import { Topic } from '../types';

export const topic6: Topic = {
  id: 6,
  title: "Phân số. Tính chất cơ bản",
  description: "Khái niệm, tính chất và so sánh phân số",
  theory: `
### 1. Khái niệm phân số
- Phân số có dạng $\\frac{a}{b}$ với $a, b \\in \\mathbb{Z}, b \\neq 0$.
- $a$ là tử số, $b$ là mẫu số.
- Mọi số nguyên $n$ đều có thể viết dưới dạng phân số $\\frac{n}{1}$.
- **Phân số âm**: Tử hoặc mẫu là số âm.
- **Hỗn số dương**: Viết dưới dạng $a\\frac{b}{c}$ với $a, b, c > 0$.

### 2. Hai phân số bằng nhau
- Hai phân số $\\frac{a}{b}$ và $\\frac{c}{d}$ gọi là bằng nhau nếu $a \\cdot d = b \\cdot c$.

### 3. Tính chất cơ bản của phân số
- Nếu nhân cả tử và mẫu của một phân số với cùng một số nguyên khác 0 thì ta được một phân số bằng phân số đã cho:
  $$ \\frac{a}{b} = \\frac{a \\cdot m}{b \\cdot m} \\quad (m \\in \\mathbb{Z}, m \\neq 0) $$
- Nếu chia cả tử và mẫu của một phân số cho cùng một ước chung của chúng thì ta được một phân số bằng phân số đã cho:
  $$ \\frac{a}{b} = \\frac{a : n}{b : n} \\quad (n \\in \\text{ƯC}(a, b)) $$

### 4. So sánh phân số
- **Cùng mẫu**: So sánh tử số.
- **Khác mẫu**: Quy đồng mẫu rồi so sánh tử.
`,
  questions: [
    // 1. Trắc nghiệm
    {
      id: "q6-mc-1",
      type: "multiple-choice",
      text: "Trong các cách viết sau, cách viết nào cho ta một phân số?",
      options: ["$\\frac{1.5}{3}$", "$\\frac{3}{0}$", "$\\frac{-2}{5}$", "$\\frac{4}{2.1}$"],
      correctAnswer: "$\\frac{-2}{5}$",
      explanation: "Phân số phải có tử và mẫu là số nguyên, mẫu khác 0."
    },
    {
      id: "q6-mc-2",
      type: "multiple-choice",
      text: "Phân số nào sau đây bằng phân số $\\frac{2}{-3}$?",
      options: ["$\\frac{-2}{-3}$", "$\\frac{-2}{3}$", "$\\frac{2}{3}$", "$\\frac{6}{9}$"],
      correctAnswer: "$\\frac{-2}{3}$",
      explanation: "$\\frac{2}{-3} = \\frac{2 \\cdot (-1)}{-3 \\cdot (-1)} = \\frac{-2}{3}$."
    },
    {
      id: "q6-mc-3",
      type: "multiple-choice",
      text: "Tìm số nguyên $x$ biết $\\frac{x}{5} = \\frac{4}{10}$",
      options: ["x = 1", "x = 2", "x = 5", "x = 20"],
      correctAnswer: "x = 2",
      explanation: "Ta có $x \\cdot 10 = 5 \\cdot 4 \\Rightarrow 10x = 20 \\Rightarrow x = 2$."
    },
    {
      id: "q6-mc-4",
      type: "multiple-choice",
      text: "Phân số tối giản của $\\frac{-12}{18}$ là:",
      options: ["$\\frac{-6}{9}$", "$\\frac{-2}{3}$", "$\\frac{-4}{6}$", "$\\frac{2}{-3}$"],
      correctAnswer: "$\\frac{-2}{3}$",
      explanation: "Chia cả tử và mẫu cho 6: $\\frac{-12:6}{18:6} = \\frac{-2}{3}$."
    },

    // 2. Đúng/Sai
    {
      id: "q6-tf-1",
      type: "true-false",
      text: "Số 0 không phải là phân số.",
      correctAnswer: "Sai",
      explanation: "Số 0 có thể viết là $\\frac{0}{1}, \\frac{0}{2},...$ nên nó là phân số."
    },
    {
      id: "q6-tf-2",
      type: "true-false",
      text: "Mọi số nguyên đều có thể viết dưới dạng phân số.",
      correctAnswer: "Đúng",
      explanation: "$n = \\frac{n}{1}$."
    },
    {
      id: "q6-tf-3",
      type: "true-false",
      text: "Phân số $\\frac{a}{b}$ bằng phân số $\\frac{-a}{-b}$.",
      correctAnswer: "Đúng",
      explanation: "Nhân cả tử và mẫu với -1."
    },
    {
      id: "q6-tf-4",
      type: "true-false",
      text: "Nếu tử số nhỏ hơn mẫu số thì phân số đó nhỏ hơn 1.",
      correctAnswer: "Sai",
      explanation: "Chỉ đúng với phân số dương. Ví dụ $\\frac{-5}{2}$ có $-5 < 2$ nhưng $\\frac{-5}{2} < 1$ (đúng). Tuy nhiên ví dụ $\\frac{5}{-2}$ thì $5 > -2$ nhưng $\\frac{5}{-2} = -2.5 < 1$. Câu phát biểu chưa chặt chẽ về dấu."
    },

    // 3. Trả lời ngắn
    {
      id: "q6-sa-1",
      type: "short-answer",
      text: "Viết phân số $\\frac{3}{-4}$ thành phân số có mẫu dương.",
      correctAnswer: "-3/4",
      explanation: "Nhân cả tử và mẫu với -1."
    },
    {
      id: "q6-sa-2",
      type: "short-answer",
      text: "Tìm ước chung lớn nhất của tử và mẫu phân số $\\frac{24}{36}$.",
      correctAnswer: "12",
      explanation: "ƯCLN(24, 36) = 12."
    },
    {
      id: "q6-sa-3",
      type: "short-answer",
      text: "Điền số thích hợp vào chỗ trống: $\\frac{3}{5} = \\frac{...}{20}$",
      correctAnswer: "12",
      explanation: "$3 \\cdot 4 = 12$."
    },
    {
      id: "q6-sa-4",
      type: "short-answer",
      text: "Có bao nhiêu phân số có mẫu là 5 và lớn hơn $\\frac{1}{5}$ nhưng nhỏ hơn $\\frac{4}{5}$?",
      correctAnswer: "2",
      explanation: "Các phân số đó là $\\frac{2}{5}$ và $\\frac{3}{5}$."
    },

    // 4. Tự luận
    {
      id: "q6-es-1",
      type: "essay",
      text: "Rút gọn các phân số sau về tối giản: $\\frac{15}{25}, \\frac{-18}{27}, \\frac{36}{-48}$.",
      solution: `
- $\\frac{15}{25} = \\frac{15:5}{25:5} = \\frac{3}{5}$
- $\\frac{-18}{27} = \\frac{-18:9}{27:9} = \\frac{-2}{3}$
- $\\frac{36}{-48} = \\frac{36:(-12)}{-48:(-12)} = \\frac{-3}{4}$ (hoặc $\\frac{36:12}{-48:12} = \\frac{3}{-4} = \\frac{-3}{4}$)
      `
    },
    {
      id: "q6-es-2",
      type: "essay",
      text: "Chứng tỏ rằng phân số $\\frac{n}{n+1}$ là phân số tối giản với mọi số tự nhiên $n$.",
      solution: `
Gọi $d$ là ước chung lớn nhất của $n$ và $n+1$.
Ta có:
$n \\vdots d$
$(n+1) \\vdots d$
$\\Rightarrow (n+1) - n \\vdots d$
$\\Rightarrow 1 \\vdots d$
$\\Rightarrow d = 1$
Vậy tử và mẫu chỉ có ước chung lớn nhất là 1, nên phân số là tối giản.
      `
    },
    {
      id: "q6-es-3",
      type: "essay",
      text: "Quy đồng mẫu số các phân số sau: $\\frac{5}{12}$ và $\\frac{7}{30}$.",
      solution: `
1. Tìm BCNN(12, 30):
   $12 = 2^2 \\cdot 3$
   $30 = 2 \\cdot 3 \\cdot 5$
   $\\Rightarrow BCNN(12, 30) = 2^2 \\cdot 3 \\cdot 5 = 60$
2. Tìm thừa số phụ:
   $60 : 12 = 5$
   $60 : 30 = 2$
3. Quy đồng:
   $\\frac{5}{12} = \\frac{5 \\cdot 5}{12 \\cdot 5} = \\frac{25}{60}$
   $\\frac{7}{30} = \\frac{7 \\cdot 2}{30 \\cdot 2} = \\frac{14}{60}$
      `
    },
    {
      id: "q6-es-4",
      type: "essay",
      text: "Tìm $x$ nguyên biết: $\\frac{-3}{x} = \\frac{x}{-27}$.",
      solution: `
Ta có: $\\frac{-3}{x} = \\frac{x}{-27}$
$\\Rightarrow x \\cdot x = (-3) \\cdot (-27)$
$\\Rightarrow x^2 = 81$
$\\Rightarrow x = 9$ hoặc $x = -9$
Vậy $x \\in \\{9, -9\\}$.
      `
    }
  ]
};
