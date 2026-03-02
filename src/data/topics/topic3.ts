import { Topic } from '../types';

export const topic3: Topic = {
  id: 3,
  title: "Phân tích số liệu thống kê",
  description: "Hình thành và giải quyết vấn đề đơn giản từ số liệu",
  theory: `
### 1. Nhận biết mối liên hệ
- Thống kê giúp nhận ra mối liên hệ giữa các kiến thức trong các môn học (Lịch sử, Địa lí, KHTN...) và thực tiễn.
- Ví dụ: Biểu đồ lượng mưa (Địa lí) giúp phân tích khí hậu; Biểu đồ tăng trưởng dân số (Lịch sử/Địa lí).

### 2. Nhận ra vấn đề và quy luật
- Dựa vào bảng hoặc biểu đồ, ta có thể nhận xét xu hướng: tăng, giảm, ổn định, biến động mạnh...
- Tìm ra giá trị lớn nhất, nhỏ nhất, trung bình.

### 3. Giải quyết vấn đề
- Từ việc phân tích số liệu, ta có thể đưa ra các quyết định hoặc giải pháp hợp lí.
- Ví dụ: Thấy điểm số môn Toán thấp -> Cần tăng thời gian ôn tập.
`,
  questions: [
    // 1. Trắc nghiệm
    {
      id: "q3-mc-1",
      type: "multiple-choice",
      text: "Nếu biểu đồ doanh thu của một cửa hàng đi xuống liên tục trong 3 tháng, điều này báo hiệu gì?",
      options: ["Cửa hàng đang phát triển tốt", "Doanh thu đang giảm sút", "Không có ý nghĩa gì", "Cần mở rộng cửa hàng"],
      correctAnswer: "Doanh thu đang giảm sút",
      explanation: "Đồ thị đi xuống thể hiện sự sụt giảm."
    },
    {
      id: "q3-mc-2",
      type: "multiple-choice",
      text: "Trong biểu đồ nhiệt độ các tháng, tháng có cột cao nhất biểu thị điều gì?",
      options: ["Tháng lạnh nhất", "Tháng nóng nhất", "Tháng mưa nhiều nhất", "Tháng có ngày dài nhất"],
      correctAnswer: "Tháng nóng nhất",
      explanation: "Cột cao nhất tương ứng với nhiệt độ cao nhất."
    },
    {
      id: "q3-mc-3",
      type: "multiple-choice",
      text: "Để biết môn học nào được yêu thích nhất trong lớp, ta cần nhìn vào đâu trên biểu đồ cột?",
      options: ["Cột thấp nhất", "Cột cao nhất", "Trục ngang", "Tiêu đề biểu đồ"],
      correctAnswer: "Cột cao nhất",
      explanation: "Cột cao nhất thể hiện số lượng bình chọn nhiều nhất."
    },
    {
      id: "q3-mc-4",
      type: "multiple-choice",
      text: "Nếu số lượng xe máy bán ra tăng gấp đôi sau 1 năm, biểu đồ cột sẽ thay đổi thế nào?",
      options: ["Cột năm sau thấp hơn", "Cột năm sau cao gấp đôi", "Cột năm sau bằng cột năm trước", "Không thay đổi"],
      correctAnswer: "Cột năm sau cao gấp đôi",
      explanation: "Chiều cao cột tỉ lệ thuận với số liệu."
    },

    // 2. Đúng/Sai
    {
      id: "q3-tf-1",
      type: "true-false",
      text: "Số liệu thống kê chỉ có ý nghĩa trong môn Toán, không liên quan đến các môn khác.",
      correctAnswer: "Sai",
      explanation: "Thống kê ứng dụng trong Địa lí, Lịch sử, KHTN và đời sống."
    },
    {
      id: "q3-tf-2",
      type: "true-false",
      text: "Biểu đồ giúp ta nhận ra quy luật tăng giảm của dữ liệu dễ dàng hơn bảng số liệu.",
      correctAnswer: "Đúng",
      explanation: "Hình ảnh trực quan giúp não bộ nhận diện xu hướng nhanh hơn."
    },
    {
      id: "q3-tf-3",
      type: "true-false",
      text: "Giá trị trung bình luôn là một trong các giá trị đã thu thập được.",
      correctAnswer: "Sai",
      explanation: "Ví dụ trung bình cộng của 1 và 2 là 1.5 (không nằm trong dữ liệu ban đầu)."
    },
    {
      id: "q3-tf-4",
      type: "true-false",
      text: "Nếu biểu đồ đi ngang, nghĩa là dữ liệu không thay đổi theo thời gian.",
      correctAnswer: "Đúng",
      explanation: "Độ cao các cột bằng nhau hoặc đường biểu diễn nằm ngang thể hiện sự ổn định."
    },

    // 3. Trả lời ngắn
    {
      id: "q3-sa-1",
      type: "short-answer",
      text: "Quan sát biểu đồ nhiệt độ: Sáng 20°C, Trưa 32°C, Chiều 28°C, Tối 22°C. Nhiệt độ cao nhất trong ngày là bao nhiêu độ C?",
      correctAnswer: "32",
      explanation: "32 là số lớn nhất trong dãy."
    },
    {
      id: "q3-sa-2",
      type: "short-answer",
      text: "Nếu tổng số học sinh là 40, số học sinh đi xe đạp là 20. Tỉ lệ phần trăm học sinh đi xe đạp là bao nhiêu %?",
      correctAnswer: "50",
      explanation: "20/40 * 100 = 50%."
    },
    {
      id: "q3-sa-3",
      type: "short-answer",
      text: "Trong bảng thống kê điểm thi, điểm số xuất hiện nhiều nhất gọi là gì? (Gợi ý: Mốt/Trung bình/Trung vị)",
      correctAnswer: "Mốt",
      explanation: "Mốt là giá trị có tần số lớn nhất."
    },
    {
      id: "q3-sa-4",
      type: "short-answer",
      text: "Biểu đồ dân số Việt Nam qua các năm có xu hướng đi lên hay đi xuống?",
      correctAnswer: "Đi lên",
      explanation: "Dân số Việt Nam tăng dần qua các năm."
    },

    // 4. Tự luận
    {
      id: "q3-es-1",
      type: "essay",
      text: "Dựa vào bảng thống kê số lượng rác thải nhựa của lớp 6A trong một tuần (Thứ 2: 5kg, Thứ 3: 4kg, ..., Thứ 6: 6kg), em hãy đề xuất một biện pháp để giảm thiểu rác thải.",
      solution: "Dựa vào số liệu rác thải khá nhiều, em đề xuất: Khuyến khích các bạn dùng bình nước cá nhân thay vì chai nhựa dùng 1 lần; Tái chế giấy vụn; Hạn chế mang đồ ăn vặt có bao bì nilon vào lớp."
    },
    {
      id: "q3-es-2",
      type: "essay",
      text: "Tại sao nói thống kê giúp ích cho việc ra quyết định? Cho ví dụ.",
      solution: `
- Thống kê cung cấp bức tranh toàn cảnh và chính xác về tình hình thực tế.
- **Ví dụ:** Nhà trường thống kê thấy tỉ lệ học sinh bị cận thị tăng cao -> Quyết định cải thiện hệ thống chiếu sáng và tổ chức khám mắt định kỳ.
      `
    },
    {
      id: "q3-es-3",
      type: "essay",
      text: "Phân tích biểu đồ giá vàng trong 1 tuần thấy giá tăng liên tục. Là một người mua, em sẽ làm gì và tại sao?",
      solution: "Nếu giá đang tăng cao và dự đoán còn tăng, có thể mua sớm để giữ giá trị. Tuy nhiên, nếu giá đã tăng quá cao (đỉnh điểm), việc mua vào có thể rủi ro nếu giá giảm sau đó. Cần phân tích thêm các yếu tố khác."
    },
    {
      id: "q3-es-4",
      type: "essay",
      text: "Cho bảng điểm môn Toán của tổ 1: 5, 6, 7, 8, 9, 10, 5, 6, 7, 8. Hãy tính điểm trung bình của tổ.",
      solution: `
- Tổng điểm: $5+6+7+8+9+10+5+6+7+8 = 71$
- Số học sinh: 10
- Điểm trung bình: $71 : 10 = 7.1$
      `
    }
  ]
};
