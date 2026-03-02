import { Topic } from '../types';

export const topic9: Topic = {
  id: 9,
  title: "Đoạn thẳng. Độ dài đoạn thẳng",
  description: "Đoạn thẳng, độ dài và trung điểm",
  theory: `
### 1. Đoạn thẳng
- Đoạn thẳng AB là hình gồm điểm A, điểm B và tất cả các điểm nằm giữa A và B.

### 2. Độ dài đoạn thẳng
- Mỗi đoạn thẳng có một độ dài xác định lớn hơn 0.
- **Cộng độ dài:** Nếu M nằm giữa A và B thì $AM + MB = AB$.

### 3. Trung điểm của đoạn thẳng
- M là trung điểm của AB nếu M nằm giữa A, B và cách đều A, B.
  $$ MA = MB = \\frac{AB}{2} $$
`,
  questions: [
    // 1. Trắc nghiệm
    {
      id: "q9-mc-1",
      type: "multiple-choice",
      text: "Nếu I là trung điểm của đoạn thẳng MN thì:",
      options: ["IM > IN", "IM < IN", "IM = IN", "IM = 2IN"],
      correctAnswer: "IM = IN",
      explanation: "Trung điểm cách đều hai đầu mút."
    },
    {
      id: "q9-mc-2",
      type: "multiple-choice",
      text: "Cho đoạn thẳng AB = 8cm. Nếu M là trung điểm của AB thì AM bằng:",
      options: ["2cm", "4cm", "8cm", "16cm"],
      correctAnswer: "4cm",
      explanation: "AM = AB / 2 = 4."
    },
    {
      id: "q9-mc-3",
      type: "multiple-choice",
      text: "Điểm M nằm giữa hai điểm A và B khi nào?",
      options: ["AM + MB = AB", "AM = MB", "AB + BM = AM", "AM + AB = MB"],
      correctAnswer: "AM + MB = AB",
      explanation: "Điều kiện cộng đoạn thẳng."
    },
    {
      id: "q9-mc-4",
      type: "multiple-choice",
      text: "Trên tia Ox lấy hai điểm M, N sao cho OM = 3cm, ON = 5cm. Khẳng định nào đúng?",
      options: ["M nằm giữa O và N", "N nằm giữa O và M", "O nằm giữa M và N", "M là trung điểm ON"],
      correctAnswer: "M nằm giữa O và N",
      explanation: "Vì OM < ON (3 < 5) trên cùng tia Ox."
    },

    // 2. Đúng/Sai
    {
      id: "q9-tf-1",
      type: "true-false",
      text: "Nếu AB + BC = AC thì điểm B nằm giữa A và C.",
      correctAnswer: "Đúng",
      explanation: "Đây là điều kiện để điểm nằm giữa."
    },
    {
      id: "q9-tf-2",
      type: "true-false",
      text: "Đoạn thẳng AB là hình gồm hai điểm A và B.",
      correctAnswer: "Sai",
      explanation: "Gồm A, B và tất cả các điểm nằm giữa A và B."
    },
    {
      id: "q9-tf-3",
      type: "true-false",
      text: "Độ dài đoạn thẳng là một số dương.",
      correctAnswer: "Đúng",
      explanation: "Khoảng cách luôn dương."
    },
    {
      id: "q9-tf-4",
      type: "true-false",
      text: "Trung điểm của đoạn thẳng là điểm cách đều hai đầu mút.",
      correctAnswer: "Sai",
      explanation: "Thiếu điều kiện nằm giữa. Ví dụ tam giác cân tại M thì MA=MB nhưng M không là trung điểm AB."
    },

    // 3. Trả lời ngắn
    {
      id: "q9-sa-1",
      type: "short-answer",
      text: "Cho đoạn thẳng AB = 10cm. M là trung điểm của AB. Tính độ dài AM.",
      correctAnswer: "5cm",
      explanation: "AM = AB / 2 = 5."
    },
    {
      id: "q9-sa-2",
      type: "short-answer",
      text: "Cho điểm C nằm giữa A và B. Biết AC = 2cm, AB = 7cm. Tính CB.",
      correctAnswer: "5cm",
      explanation: "CB = AB - AC = 7 - 2 = 5."
    },
    {
      id: "q9-sa-3",
      type: "short-answer",
      text: "Trên tia Ox lấy M sao cho OM = 4cm. Lấy N sao cho ON = 8cm. Tính MN.",
      correctAnswer: "4cm",
      explanation: "MN = ON - OM = 8 - 4 = 4."
    },
    {
      id: "q9-sa-4",
      type: "short-answer",
      text: "Có bao nhiêu trung điểm của một đoạn thẳng?",
      correctAnswer: "1",
      explanation: "Duy nhất 1 trung điểm."
    },

    // 4. Tự luận
    {
      id: "q9-es-1",
      type: "essay",
      text: "Trên tia Ox, lấy hai điểm A và B sao cho OA = 3cm, OB = 6cm. Chứng tỏ A là trung điểm của OB.",
      solution: `
1. Vì OA < OB (3 < 6) nên A nằm giữa O và B.
2. Tính AB: $AB = OB - OA = 6 - 3 = 3$ (cm).
3. Ta có $OA = 3$cm, $AB = 3$cm $\\Rightarrow OA = AB$.
4. Vì A nằm giữa O, B và cách đều O, B nên A là trung điểm của OB.
      `
    },
    {
      id: "q9-es-2",
      type: "essay",
      text: "Cho đoạn thẳng AB dài 8cm. Gọi I là trung điểm của AB. Trên tia đối của tia AB lấy điểm D sao cho AD = 4cm. Tính độ dài đoạn thẳng DI.",
      solution: `
1. Vì I là trung điểm AB nên $IA = IB = AB : 2 = 4$ (cm).
2. Vì D nằm trên tia đối của tia AB nên A nằm giữa D và I.
3. $DI = DA + AI = 4 + 4 = 8$ (cm).
      `
    },
    {
      id: "q9-es-3",
      type: "essay",
      text: "Vẽ đoạn thẳng AB = 6cm. Vẽ trung điểm M của đoạn thẳng AB. Nêu cách vẽ.",
      solution: `
- Cách 1: Dùng thước thẳng đo 3cm từ A trên đoạn AB, chấm điểm M.
- Cách 2: Gấp giấy sao cho điểm A trùng với điểm B, nếp gấp cắt đoạn thẳng tại M.
      `
    },
    {
      id: "q9-es-4",
      type: "essay",
      text: "Cho 3 điểm A, B, C thẳng hàng. Biết AB = 3cm, AC = 7cm, BC = 4cm. Điểm nào nằm giữa hai điểm còn lại? Tại sao?",
      solution: `
Ta thấy $AB + BC = 3 + 4 = 7$ (cm).
Mà $AC = 7$cm.
Nên $AB + BC = AC$.
Vậy điểm B nằm giữa hai điểm A và C.
      `
    }
  ]
};
