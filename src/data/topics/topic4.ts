import { Topic } from '../types';

export const topic4: Topic = {
  id: 4,
  title: "Mô hình xác suất đơn giản",
  description: "Làm quen với một số mô hình xác suất trong trò chơi, thí nghiệm",
  theory: `
### 1. Mô hình xác suất trong trò chơi
- **Tung đồng xu:** Có 2 khả năng xảy ra là mặt Sấp (S) và mặt Ngửa (N).
- **Gieo xúc xắc:** Có 6 khả năng xảy ra là các mặt 1, 2, 3, 4, 5, 6 chấm.
- **Lấy bóng trong hộp:** Nếu hộp có 1 bóng xanh và 1 bóng đỏ, có 2 khả năng là lấy được bóng xanh hoặc bóng đỏ.

### 2. Sự kiện (Biến cố)
- Là một kết quả hoặc tập hợp các kết quả của phép thử.
- Ví dụ: "Gieo được mặt chẵn" là một sự kiện của phép thử gieo xúc xắc.
`,
  questions: [
    // 1. Trắc nghiệm
    {
      id: "q4-mc-1",
      type: "multiple-choice",
      text: "Khi gieo một con xúc xắc 6 mặt, có bao nhiêu kết quả có thể xảy ra?",
      options: ["2", "4", "6", "Vô số"],
      correctAnswer: "6",
      explanation: "Các mặt 1, 2, 3, 4, 5, 6."
    },
    {
      id: "q4-mc-2",
      type: "multiple-choice",
      text: "Tung một đồng xu 1 lần. Tập hợp các kết quả có thể xảy ra là:",
      options: ["{Sấp}", "{Ngửa}", "{Sấp, Ngửa}", "{Sấp, Ngửa, Nghiêng}"],
      correctAnswer: "{Sấp, Ngửa}",
      explanation: "Đồng xu chỉ có 2 mặt."
    },
    {
      id: "q4-mc-3",
      type: "multiple-choice",
      text: "Trong hộp có 3 thẻ số 1, 2, 3. Rút ngẫu nhiên 1 thẻ. Có bao nhiêu khả năng?",
      options: ["1", "2", "3", "6"],
      correctAnswer: "3",
      explanation: "Có thể rút được thẻ 1, 2 hoặc 3."
    },
    {
      id: "q4-mc-4",
      type: "multiple-choice",
      text: "Sự kiện nào sau đây là chắc chắn xảy ra khi gieo xúc xắc?",
      options: ["Ra mặt 7 chấm", "Ra mặt có số chấm < 7", "Ra mặt 6 chấm", "Ra mặt chẵn"],
      correctAnswer: "Ra mặt có số chấm < 7",
      explanation: "Xúc xắc chỉ có từ 1 đến 6 chấm, nên luôn nhỏ hơn 7."
    },

    // 2. Đúng/Sai
    {
      id: "q4-tf-1",
      type: "true-false",
      text: "Khi tung đồng xu, chắc chắn sẽ ra mặt Sấp.",
      correctAnswer: "Sai",
      explanation: "Có thể ra mặt Ngửa nữa."
    },
    {
      id: "q4-tf-2",
      type: "true-false",
      text: "Gieo xúc xắc, khả năng ra mặt 1 chấm và mặt 6 chấm là như nhau (với xúc xắc cân đối).",
      correctAnswer: "Đúng",
      explanation: "Mỗi mặt đều có khả năng xuất hiện là 1/6."
    },
    {
      id: "q4-tf-3",
      type: "true-false",
      text: "Trong hộp có 10 bi đỏ và 1 bi xanh. Khả năng lấy được bi đỏ cao hơn bi xanh.",
      correctAnswer: "Đúng",
      explanation: "Số lượng bi đỏ nhiều hơn hẳn."
    },
    {
      id: "q4-tf-4",
      type: "true-false",
      text: "Sự kiện 'Mặt trời mọc ở hướng Tây' là sự kiện có thể xảy ra.",
      correctAnswer: "Sai",
      explanation: "Đây là sự kiện không thể xảy ra."
    },

    // 3. Trả lời ngắn
    {
      id: "q4-sa-1",
      type: "short-answer",
      text: "Trong hộp có 1 bi Xanh, 1 bi Đỏ, 1 bi Vàng. Lấy ngẫu nhiên 1 viên bi. Có bao nhiêu kết quả có thể xảy ra?",
      correctAnswer: "3",
      explanation: "Xanh, Đỏ, Vàng."
    },
    {
      id: "q4-sa-2",
      type: "short-answer",
      text: "Gieo xúc xắc 1 lần. Liệt kê các kết quả thuận lợi cho sự kiện 'Ra mặt số lẻ'. (Viết các số cách nhau bởi dấu phẩy, ví dụ: 1,2)",
      correctAnswer: "1,3,5",
      explanation: "Các số lẻ trên xúc xắc là 1, 3, 5."
    },
    {
      id: "q4-sa-3",
      type: "short-answer",
      text: "Tung hai đồng xu cùng lúc. Có bao nhiêu kết quả có thể xảy ra? (Gợi ý: SS, SN...)",
      correctAnswer: "4",
      explanation: "SS, SN, NS, NN."
    },
    {
      id: "q4-sa-4",
      type: "short-answer",
      text: "Một hộp chứa các thẻ số từ 1 đến 10. Rút 1 thẻ. Có bao nhiêu kết quả để thẻ rút được là số chia hết cho 5?",
      correctAnswer: "2",
      explanation: "Các số chia hết cho 5 là 5 và 10."
    },

    // 4. Tự luận
    {
      id: "q4-es-1",
      type: "essay",
      text: "Mô tả không gian mẫu (tập hợp các kết quả có thể) của trò chơi oẳn tù tì giữa hai người A và B.",
      solution: "Các kết quả có thể xảy ra (A ra - B ra): (Kéo-Kéo), (Kéo-Búa), (Kéo-Lá), (Búa-Kéo), (Búa-Búa), (Búa-Lá), (Lá-Kéo), (Lá-Búa), (Lá-Lá). Tổng cộng 9 khả năng."
    },
    {
      id: "q4-es-2",
      type: "essay",
      text: "Trong một hộp kín có 3 quả bóng màu Xanh, Đỏ, Vàng. Em hãy mô tả các kết quả có thể xảy ra khi lấy ngẫu nhiên 2 quả bóng cùng lúc.",
      solution: "Các cặp bóng có thể lấy được là: (Xanh, Đỏ), (Xanh, Vàng), (Đỏ, Vàng). Lưu ý vì lấy cùng lúc nên (Xanh, Đỏ) giống (Đỏ, Xanh)."
    },
    {
      id: "q4-es-3",
      type: "essay",
      text: "Giải thích tại sao khi tung đồng xu nhiều lần, ta không thể dự đoán chính xác kết quả của lần tung tiếp theo?",
      solution: "Vì mỗi lần tung là một phép thử ngẫu nhiên độc lập, kết quả của lần này không ảnh hưởng đến lần sau. Dù có ra 10 lần Sấp liên tiếp thì lần thứ 11 vẫn có thể ra Sấp hoặc Ngửa với tỉ lệ 50-50."
    },
    {
      id: "q4-es-4",
      type: "essay",
      text: "Một túi đựng 5 kẹo Chanh và 2 kẹo Cam. Nếu lấy ngẫu nhiên 1 cái kẹo, khả năng lấy được kẹo nào cao hơn? Tại sao?",
      solution: "Khả năng lấy được kẹo Chanh cao hơn vì số lượng kẹo Chanh (5) nhiều hơn số lượng kẹo Cam (2)."
    }
  ]
};
