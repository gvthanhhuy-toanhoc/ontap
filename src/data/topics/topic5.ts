import { Topic } from '../types';

export const topic5: Topic = {
  id: 5,
  title: "Xác suất thực nghiệm",
  description: "Mô tả xác suất thực nghiệm của sự kiện",
  theory: `
### 1. Khái niệm
- Xác suất thực nghiệm của một sự kiện là tỉ số giữa số lần sự kiện đó xảy ra và tổng số lần thực hiện phép thử.
- Công thức: 
  $$ P = \\frac{n}{N} $$
  Trong đó: $n$ là số lần sự kiện xảy ra, $N$ là tổng số lần thử.

### 2. Ý nghĩa
- Phản ánh khả năng xảy ra của sự kiện dựa trên thực tế thí nghiệm.
- Khi số lần thử càng lớn, xác suất thực nghiệm càng gần với xác suất lí thuyết.
`,
  questions: [
    // 1. Trắc nghiệm
    {
      id: "q5-mc-1",
      type: "multiple-choice",
      text: "Gieo xúc xắc 10 lần, mặt 1 chấm xuất hiện 2 lần. Xác suất thực nghiệm của mặt 1 chấm là:",
      options: ["2/10", "1/6", "1/10", "2/6"],
      correctAnswer: "2/10",
      explanation: "Số lần xuất hiện / Tổng số lần gieo = 2/10."
    },
    {
      id: "q5-mc-2",
      type: "multiple-choice",
      text: "Tung đồng xu 20 lần, thấy 15 lần xuất hiện mặt Ngửa. Xác suất thực nghiệm của mặt Sấp là:",
      options: ["15/20", "5/20", "1/2", "3/4"],
      correctAnswer: "5/20",
      explanation: "Số lần Sấp = 20 - 15 = 5. Xác suất = 5/20."
    },
    {
      id: "q5-mc-3",
      type: "multiple-choice",
      text: "Nếu thực hiện phép thử càng nhiều lần thì xác suất thực nghiệm sẽ:",
      options: ["Càng sai lệch", "Càng gần với xác suất lí thuyết", "Không thay đổi", "Bằng 0"],
      correctAnswer: "Càng gần với xác suất lí thuyết",
      explanation: "Đây là quy luật số lớn."
    },
    {
      id: "q5-mc-4",
      type: "multiple-choice",
      text: "Trong 100 lần bắn cung, xạ thủ bắn trúng hồng tâm 85 lần. Xác suất thực nghiệm bắn trúng là:",
      options: ["0.15", "0.85", "100/85", "85"],
      correctAnswer: "0.85",
      explanation: "85/100 = 0.85."
    },

    // 2. Đúng/Sai
    {
      id: "q5-tf-1",
      type: "true-false",
      text: "Xác suất thực nghiệm luôn bằng xác suất lí thuyết.",
      correctAnswer: "Sai",
      explanation: "Nó phụ thuộc vào kết quả cụ thể của lần thí nghiệm đó."
    },
    {
      id: "q5-tf-2",
      type: "true-false",
      text: "Xác suất thực nghiệm có thể lớn hơn 1.",
      correctAnswer: "Sai",
      explanation: "Số lần xảy ra luôn nhỏ hơn hoặc bằng tổng số lần thử, nên tỉ số luôn <= 1."
    },
    {
      id: "q5-tf-3",
      type: "true-false",
      text: "Nếu tung đồng xu 10 lần mà cả 10 lần đều Sấp, thì xác suất thực nghiệm của mặt Sấp là 100%.",
      correctAnswer: "Đúng",
      explanation: "10/10 = 1 = 100%."
    },
    {
      id: "q5-tf-4",
      type: "true-false",
      text: "Để tính xác suất thực nghiệm, ta cần biết trước kết quả của phép thử.",
      correctAnswer: "Sai",
      explanation: "Ta cần thực hiện phép thử và đếm kết quả."
    },

    // 3. Trả lời ngắn
    {
      id: "q5-sa-1",
      type: "short-answer",
      text: "Tung đồng xu 20 lần, có 12 lần ngửa. Xác suất thực nghiệm của mặt Sấp là bao nhiêu? (Viết dưới dạng phân số tối giản a/b)",
      correctAnswer: "2/5",
      explanation: "Số lần sấp = 20 - 12 = 8. Xác suất = 8/20 = 2/5."
    },
    {
      id: "q5-sa-2",
      type: "short-answer",
      text: "Gieo xúc xắc 30 lần, mặt 6 chấm xuất hiện 5 lần. Tính xác suất thực nghiệm của mặt 6 chấm. (Viết phân số tối giản)",
      correctAnswer: "1/6",
      explanation: "5/30 = 1/6."
    },
    {
      id: "q5-sa-3",
      type: "short-answer",
      text: "Trong 50 lần lấy bóng, có 20 lần lấy được bóng đỏ. Xác suất thực nghiệm lấy bóng đỏ là bao nhiêu? (Viết dạng số thập phân)",
      correctAnswer: "0.4",
      explanation: "20/50 = 0.4."
    },
    {
      id: "q5-sa-4",
      type: "short-answer",
      text: "Một xạ thủ bắn 10 phát, trúng 9 phát. Xác suất thực nghiệm bắn trượt là bao nhiêu? (Viết dạng số thập phân)",
      correctAnswer: "0.1",
      explanation: "Trượt 1 phát. 1/10 = 0.1."
    },

    // 4. Tự luận
    {
      id: "q5-es-1",
      type: "essay",
      text: "Bạn An gieo xúc xắc 50 lần và ghi lại kết quả. Mặt 6 chấm xuất hiện 10 lần. Hãy tính xác suất thực nghiệm của sự kiện 'mặt 6 chấm xuất hiện' và so sánh với xác suất lí thuyết (1/6).",
      solution: `
- Xác suất thực nghiệm: $P_{tn} = \\frac{10}{50} = \\frac{1}{5} = 0.2$
- Xác suất lí thuyết: $P_{lt} = \\frac{1}{6} \\approx 0.167$
- Nhận xét: $0.2 > 0.167$, vậy trong thí nghiệm này mặt 6 chấm xuất hiện nhiều hơn lí thuyết một chút.
      `
    },
    {
      id: "q5-es-2",
      type: "essay",
      text: "Tại sao khi tung đồng xu chỉ 2 lần, ta có thể nhận được kết quả 2 lần Sấp (xác suất thực nghiệm Sấp là 100%), nhưng khi tung 1000 lần thì tỉ lệ Sấp/Ngửa lại gần bằng 50/50?",
      solution: "Đây là quy luật của số lớn trong xác suất. Với số lượng phép thử nhỏ, sự ngẫu nhiên có thể tạo ra kết quả lệch lạc lớn. Khi số lượng phép thử đủ lớn, tần suất xuất hiện của các sự kiện sẽ ổn định và tiệm cận với xác suất lí thuyết."
    },
    {
      id: "q5-es-3",
      type: "essay",
      text: "Trong một trò chơi rút thẻ, Bình rút 20 lần thấy có 4 lần rút được thẻ số 1. Bình kết luận rằng xác suất rút được thẻ số 1 là 1/5. Kết luận này có chính xác tuyệt đối không? Tại sao?",
      solution: "Kết luận này chỉ là xác suất thực nghiệm dựa trên 20 lần thử của Bình. Nó không phải là xác suất chính xác tuyệt đối của trò chơi (xác suất lí thuyết) vì nếu rút thêm 20 lần nữa, kết quả có thể khác."
    },
    {
      id: "q5-es-4",
      type: "essay",
      text: "Hãy thiết kế một thí nghiệm đơn giản để ước lượng xác suất một chiếc nắp chai khi rơi xuống sẽ ngửa hay úp.",
      solution: `
1. **Chuẩn bị:** Một chiếc nắp chai.
2. **Thực hiện:** Tung chiếc nắp chai lên cao và để nó rơi xuống sàn 50 lần (hoặc 100 lần).
3. **Ghi chép:** Đếm số lần nắp ngửa và số lần nắp úp.
4. **Tính toán:** Tính tỉ số giữa số lần ngửa trên tổng số lần tung để ra xác suất thực nghiệm.
      `
    }
  ]
};
