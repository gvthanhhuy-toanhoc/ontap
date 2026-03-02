import { Topic } from '../types';

export const topic8: Topic = {
  id: 8,
  title: "Điểm và Đường thẳng",
  description: "Các khái niệm hình học cơ bản",
  theory: `
### 1. Điểm và đường thẳng
- Điểm thuộc đường thẳng ($A \\in d$).
- Điểm không thuộc đường thẳng ($B \\notin d$).
- **Tiên đề:** Có một và chỉ một đường thẳng đi qua hai điểm phân biệt.

### 2. Quan hệ giữa hai đường thẳng
- **Cắt nhau:** Có đúng 1 điểm chung.
- **Song song:** Không có điểm chung nào.
- **Trùng nhau:** Có vô số điểm chung.

### 3. Ba điểm thẳng hàng
- Ba điểm cùng thuộc một đường thẳng.
- **Điểm nằm giữa:** Trong 3 điểm thẳng hàng, có một và chỉ một điểm nằm giữa hai điểm còn lại.
`,
  questions: [
    // 1. Trắc nghiệm
    {
      id: "q8-mc-1",
      type: "multiple-choice",
      text: "Qua 3 điểm không thẳng hàng, ta vẽ được bao nhiêu đường thẳng đi qua các cặp điểm?",
      options: ["1", "2", "3", "4"],
      correctAnswer: "3",
      explanation: "Qua AB, BC, CA."
    },
    {
      id: "q8-mc-2",
      type: "multiple-choice",
      text: "Cho 3 điểm A, B, C thẳng hàng. Biết B nằm giữa A và C. Khẳng định nào đúng?",
      options: ["AB + BC = AC", "AB + AC = BC", "AC + BC = AB", "AB = BC"],
      correctAnswer: "AB + BC = AC",
      explanation: "Tính chất điểm nằm giữa."
    },
    {
      id: "q8-mc-3",
      type: "multiple-choice",
      text: "Hai đường thẳng phân biệt có thể có bao nhiêu điểm chung?",
      options: ["0 hoặc 1", "1 hoặc 2", "Vô số", "Luôn là 1"],
      correctAnswer: "0 hoặc 1",
      explanation: "Song song (0 điểm) hoặc cắt nhau (1 điểm)."
    },
    {
      id: "q8-mc-4",
      type: "multiple-choice",
      text: "Hình gồm hai điểm A, B và tất cả các điểm nằm giữa A và B là:",
      options: ["Đường thẳng AB", "Tia AB", "Đoạn thẳng AB", "Tia BA"],
      correctAnswer: "Đoạn thẳng AB",
      explanation: "Định nghĩa đoạn thẳng."
    },

    // 2. Đúng/Sai
    {
      id: "q8-tf-1",
      type: "true-false",
      text: "Hai đường thẳng phân biệt thì hoặc cắt nhau hoặc song song.",
      correctAnswer: "Đúng",
      explanation: "Nếu không trùng nhau thì chỉ còn 2 trường hợp này."
    },
    {
      id: "q8-tf-2",
      type: "true-false",
      text: "Qua 2 điểm phân biệt có vô số đường thẳng.",
      correctAnswer: "Sai",
      explanation: "Chỉ có duy nhất 1 đường thẳng."
    },
    {
      id: "q8-tf-3",
      type: "true-false",
      text: "Ba điểm cùng thuộc một đường thẳng gọi là ba điểm thẳng hàng.",
      correctAnswer: "Đúng",
      explanation: "Định nghĩa."
    },
    {
      id: "q8-tf-4",
      type: "true-false",
      text: "Hai đường thẳng song song là hai đường thẳng không có điểm chung.",
      correctAnswer: "Đúng",
      explanation: "Định nghĩa song song."
    },

    // 3. Trả lời ngắn
    {
      id: "q8-sa-1",
      type: "short-answer",
      text: "Cho điểm M nằm giữa A và B. Biết AM = 3cm, MB = 4cm. Tính AB.",
      correctAnswer: "7cm",
      explanation: "AB = AM + MB = 3 + 4 = 7."
    },
    {
      id: "q8-sa-2",
      type: "short-answer",
      text: "Có 4 điểm trong đó không có 3 điểm nào thẳng hàng. Vẽ được bao nhiêu đường thẳng đi qua các cặp điểm?",
      correctAnswer: "6",
      explanation: "4 * 3 / 2 = 6 đường thẳng."
    },
    {
      id: "q8-sa-3",
      type: "short-answer",
      text: "Hai đường thẳng cắt nhau tạo thành bao nhiêu góc (không kể góc bẹt)?",
      correctAnswer: "4",
      explanation: "Tạo thành 4 góc chung đỉnh."
    },
    {
      id: "q8-sa-4",
      type: "short-answer",
      text: "Điểm I là trung điểm của đoạn thẳng AB nếu I nằm giữa A, B và ... (điền từ còn thiếu)",
      correctAnswer: "cách đều",
      explanation: "IA = IB."
    },

    // 4. Tự luận
    {
      id: "q8-es-1",
      type: "essay",
      text: "Vẽ hình minh họa: Đường thẳng a chứa điểm A và B, đường thẳng b chứa điểm B và C. Hai đường thẳng này có quan hệ gì?",
      solution: "Hai đường thẳng a và b cắt nhau tại điểm B (vì chúng có chung điểm B và chứa các điểm khác nhau A, C không thẳng hàng - giả sử A, B, C không thẳng hàng)."
    },
    {
      id: "q8-es-2",
      type: "essay",
      text: "Cho 3 điểm A, B, C thẳng hàng theo thứ tự đó. Lấy điểm O không thuộc đường thẳng AB. Vẽ các tia OA, OB, OC. Hỏi tia nào nằm giữa hai tia còn lại?",
      solution: "Vì B nằm giữa A và C nên tia OB nằm giữa hai tia OA và OC."
    },
    {
      id: "q8-es-3",
      type: "essay",
      text: "Cho 4 điểm A, B, C, D trong đó 3 điểm A, B, C thẳng hàng, điểm D không nằm trên đường thẳng AC. Kẻ các đường thẳng đi qua các cặp điểm. Có tất cả bao nhiêu đường thẳng?",
      solution: `
1. Đường thẳng qua A, B, C là 1 đường thẳng (d).
2. Các đường thẳng qua D với từng điểm A, B, C: DA, DB, DC (3 đường thẳng).
3. Tổng cộng: 1 + 3 = 4 đường thẳng.
      `
    },
    {
      id: "q8-es-4",
      type: "essay",
      text: "Thế nào là 3 điểm thẳng hàng? Thế nào là 3 điểm không thẳng hàng? Vẽ hình minh họa.",
      solution: `
- 3 điểm thẳng hàng là 3 điểm cùng nằm trên một đường thẳng.
- 3 điểm không thẳng hàng là 3 điểm không cùng nằm trên bất kỳ đường thẳng nào.
      `
    }
  ]
};
