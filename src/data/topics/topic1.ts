import { Topic } from '../types';

export const topic1: Topic = {
  id: 1,
  title: "Thu thập và Phân loại dữ liệu",
  description: "Thu thập, phân loại, biểu diễn dữ liệu theo các tiêu chí cho trước",
  theory: `
### 1. Thu thập và phân loại dữ liệu
- **Dữ liệu** là những thông tin thu thập được như số, chữ, hình ảnh,...
- **Thu thập dữ liệu** có thể qua quan sát, lập phiếu hỏi, thu thập từ các nguồn có sẵn (sách, báo, web...).
- **Phân loại dữ liệu** là sắp xếp dữ liệu theo các tiêu chí nhất định.
- **Tính hợp lí của dữ liệu**: Dữ liệu cần phải đúng định dạng, nằm trong phạm vi cho phép và tuân thủ các quy luật thực tế.

### 2. Các tiêu chí phân loại
- Dữ liệu định lượng (số liệu).
- Dữ liệu định tính (tính chất, đặc điểm).
`,
  questions: [
    {
      id: "q1-mc-1",
      type: "multiple-choice",
      text: "Dữ liệu nào sau đây là số liệu?",
      options: ["Màu sắc ưa thích", "Chiều cao (cm)", "Nơi sinh", "Học lực"],
      correctAnswer: "Chiều cao (cm)",
      explanation: "Chiều cao là dữ liệu định lượng (số liệu)."
    },
    {
      id: "q1-mc-2",
      type: "multiple-choice",
      text: "Phương pháp nào không dùng để thu thập dữ liệu?",
      options: ["Quan sát", "Lập phiếu hỏi", "Suy đoán", "Thu thập từ nguồn có sẵn"],
      correctAnswer: "Suy đoán",
      explanation: "Suy đoán không phải là phương pháp thu thập dữ liệu khoa học."
    },
    {
      id: "q1-mc-3",
      type: "multiple-choice",
      text: "Dữ liệu 'Hà Nội, Huế, TP.HCM' thuộc loại nào?",
      options: ["Số liệu", "Dữ liệu định tính", "Số liệu rời rạc", "Số liệu liên tục"],
      correctAnswer: "Dữ liệu định tính",
      explanation: "Đây là tên các địa danh, không phải con số."
    },
    {
      id: "q1-mc-4",
      type: "multiple-choice",
      text: "Khi điều tra về size giày của học sinh lớp 6A, dữ liệu thu được là:",
      options: ["Tên học sinh", "Số đo size giày", "Màu giày", "Hãng giày"],
      correctAnswer: "Số đo size giày",
      explanation: "Đối tượng quan tâm là size giày (số liệu)."
    },
    {
      id: "q1-tf-1",
      type: "true-false",
      text: "Cân nặng của học sinh là dữ liệu định tính.",
      correctAnswer: "Sai",
      explanation: "Cân nặng là số liệu (định lượng)."
    },
    {
      id: "q1-tf-2",
      type: "true-false",
      text: "Việc ghi chép nhiệt độ hàng ngày là thu thập dữ liệu.",
      correctAnswer: "Đúng",
      explanation: "Đây là quá trình thu thập số liệu qua quan sát/đo đạc."
    },
    {
      id: "q1-tf-3",
      type: "true-false",
      text: "Số điện thoại là dữ liệu số liệu (định lượng) có thể thực hiện phép tính cộng trừ.",
      correctAnswer: "Sai",
      explanation: "Số điện thoại tuy là các con số nhưng dùng để định danh, không dùng để tính toán (cộng trừ)."
    },
    {
      id: "q1-tf-4",
      type: "true-false",
      text: "Danh sách các môn thể thao yêu thích là dữ liệu định tính.",
      correctAnswer: "Đúng",
      explanation: "Tên các môn thể thao là dữ liệu dạng chữ (định tính)."
    },
    {
      id: "q1-sa-1",
      type: "short-answer",
      text: "Kết quả bài kiểm tra môn Toán (tính theo thang điểm 10) của bạn An là 15. Dữ liệu này có hợp lí không? (Trả lời: Có/Không)",
      correctAnswer: "Không",
      explanation: "Điểm thi thang 10 không thể là 15."
    },
    {
      id: "q1-sa-2",
      type: "short-answer",
      text: "Để biết loài hoa yêu thích nhất của các bạn trong lớp, em nên dùng phương pháp thu thập nào? (Gợi ý: Phỏng vấn/Quan sát/Đo đạc)",
      correctAnswer: "Phỏng vấn",
      explanation: "Phỏng vấn hoặc lập phiếu hỏi là cách tốt nhất để biết sở thích."
    },
    {
      id: "q1-sa-3",
      type: "short-answer",
      text: "Dữ liệu về 'Số lượng học sinh nghỉ học mỗi ngày' là dữ liệu định tính hay định lượng?",
      correctAnswer: "Định lượng",
      explanation: "Số lượng là con số."
    },
    {
      id: "q1-sa-4",
      type: "short-answer",
      text: "Trong bảng số liệu về nhiệt độ cơ thể người (độ C), giá trị -5 độ C có hợp lí không? (Trả lời: Có/Không)",
      correctAnswer: "Không",
      explanation: "Nhiệt độ cơ thể sống của người không thể là -5 độ C."
    },
    {
      id: "q1-es-1",
      type: "essay",
      text: "Em hãy nêu các bước cơ bản để tiến hành thống kê về phương tiện đi học của học sinh lớp mình.",
      solution: `
**Các bước thực hiện:**
1. **Xác định mục tiêu:** Tìm hiểu về các loại phương tiện đi học (xe đạp, đi bộ, xe máy bố mẹ chở, xe buýt...).
2. **Lập phiếu hỏi hoặc phỏng vấn trực tiếp:** Hỏi từng bạn trong lớp xem bạn đi học bằng gì.
3. **Thu thập và ghi chép dữ liệu:** Ghi lại câu trả lời vào bảng kiểm đếm.
4. **Phân loại và tổng hợp:** Đếm số lượng từng loại phương tiện.
5. **Trình bày:** Lập bảng thống kê hoặc vẽ biểu đồ.
      `
    },
    {
      id: "q1-es-2",
      type: "essay",
      text: "Cho dãy dữ liệu về số con trong gia đình của 10 bạn: 1, 2, 2, 1, 3, 2, 1, 4, 2, 2. Hãy lập bảng thống kê.",
      solution: `
**Bảng thống kê số con trong gia đình:**

| Số con | Số gia đình (Tần số) |
| :---: | :---: |
| 1 | 3 |
| 2 | 5 |
| 3 | 1 |
| 4 | 1 |

*Tổng cộng: 10 gia đình*
      `
    },
    {
      id: "q1-es-3",
      type: "essay",
      text: "Tại sao khi thu thập dữ liệu cần quan tâm đến tính hợp lí của dữ liệu? Cho ví dụ.",
      solution: `
- Cần quan tâm đến tính hợp lí để đảm bảo kết quả thống kê chính xác, phản ánh đúng thực tế.
- **Ví dụ:** Khi điều tra chiều cao học sinh lớp 6, nếu có số liệu là 300cm hoặc -150cm thì đó là vô lý (sai sót khi đo hoặc ghi chép), cần loại bỏ hoặc kiểm tra lại.
      `
    },
    {
      id: "q1-es-4",
      type: "essay",
      text: "Phân biệt dữ liệu định tính và dữ liệu định lượng. Cho ví dụ minh họa.",
      solution: `
- **Dữ liệu định lượng (Số liệu):** Là các dữ liệu biểu thị bằng con số, có thể thực hiện so sánh lớn nhỏ hoặc tính toán. 
  - *Ví dụ:* Chiều cao, cân nặng, điểm số, số lượng học sinh.
- **Dữ liệu định tính:** Là các dữ liệu biểu thị bằng chữ, tên gọi, tính chất, không phải là con số (hoặc con số nhưng dùng để định danh).
  - *Ví dụ:* Giới tính (Nam/Nữ), Hạnh kiểm (Tốt/Khá), Nơi sinh, Màu sắc yêu thích.
      `
    }
  ]
};
