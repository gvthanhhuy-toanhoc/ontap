import { Topic } from '../types';

export const topic2: Topic = {
  id: 2,
  title: "Mô tả và biểu diễn dữ liệu",
  description: "Mô tả và biểu diễn dữ liệu trên các bảng, biểu đồ",
  theory: `
### 1. Bảng thống kê
- Bảng thống kê là cách trình bày dữ liệu dưới dạng bảng gồm các hàng và cột.
- Giúp dễ dàng quan sát, so sánh và phân tích số liệu.

### 2. Biểu đồ tranh (Pictogram)
- Sử dụng hình ảnh hoặc biểu tượng để đại diện cho một lượng dữ liệu nhất định.
- Cần chú ý đến **chú giải** (mỗi biểu tượng ứng với bao nhiêu đơn vị).

### 3. Biểu đồ cột (Bar Chart)
- Dùng các cột hình chữ nhật có chiều rộng bằng nhau.
- Chiều cao của cột tỉ lệ thuận với số liệu mà nó biểu diễn.
- Thường dùng để so sánh dữ liệu giữa các đối tượng.

### 4. Biểu đồ cột kép (Double Bar Chart)
- Dùng để so sánh hai nhóm số liệu của cùng một đối tượng (ví dụ: Số học sinh nam và nữ của các lớp).
- Hai cột của cùng một đối tượng được vẽ sát nhau và có màu sắc/kí hiệu phân biệt.
`,
  questions: [
    // 1. Trắc nghiệm
    {
      id: "q2-mc-1",
      type: "multiple-choice",
      text: "Biểu đồ nào thích hợp nhất để so sánh chiều cao của 5 bạn học sinh?",
      options: ["Biểu đồ tranh", "Biểu đồ cột", "Biểu đồ cột kép", "Bảng số liệu"],
      correctAnswer: "Biểu đồ cột",
      explanation: "Biểu đồ cột trực quan nhất để so sánh độ lớn (chiều cao)."
    },
    {
      id: "q2-mc-2",
      type: "multiple-choice",
      text: "Trong biểu đồ cột kép, mỗi đối tượng được biểu diễn bởi mấy cột?",
      options: ["1 cột", "2 cột", "3 cột", "4 cột"],
      correctAnswer: "2 cột",
      explanation: "Biểu đồ cột kép dùng để so sánh 2 nhóm dữ liệu nên mỗi đối tượng có 2 cột."
    },
    {
      id: "q2-mc-3",
      type: "multiple-choice",
      text: "Khi vẽ biểu đồ tranh, nếu một biểu tượng hình tròn ứng với 10 đơn vị, thì 25 đơn vị được biểu diễn bằng:",
      options: ["2 hình tròn", "2 hình tròn và nửa hình tròn", "3 hình tròn", "2 hình tròn và 1/4 hình tròn"],
      correctAnswer: "2 hình tròn và nửa hình tròn",
      explanation: "25 = 20 + 5 = 2 * 10 + 0.5 * 10."
    },
    {
      id: "q2-mc-4",
      type: "multiple-choice",
      text: "Để so sánh số lượng học sinh giỏi, khá, trung bình của hai lớp 6A và 6B, ta dùng biểu đồ nào?",
      options: ["Biểu đồ cột đơn", "Biểu đồ cột kép", "Biểu đồ tranh", "Biểu đồ quạt"],
      correctAnswer: "Biểu đồ cột kép",
      explanation: "So sánh 2 nhóm dữ liệu (6A và 6B) trên cùng các tiêu chí (Giỏi, Khá, TB)."
    },

    // 2. Đúng/Sai
    {
      id: "q2-tf-1",
      type: "true-false",
      text: "Trong biểu đồ cột kép, hai cột của cùng một đối tượng phải có màu sắc giống nhau.",
      correctAnswer: "Sai",
      explanation: "Phải khác màu để phân biệt hai nhóm dữ liệu."
    },
    {
      id: "q2-tf-2",
      type: "true-false",
      text: "Biểu đồ tranh luôn dùng hình ảnh giống hệt nhau để biểu diễn các đơn vị.",
      correctAnswer: "Đúng",
      explanation: "Thường dùng cùng một loại biểu tượng (có thể khác kích thước hoặc cắt bớt) để đảm bảo tính thống nhất."
    },
    {
      id: "q2-tf-3",
      type: "true-false",
      text: "Chiều rộng của các cột trong biểu đồ cột phải bằng nhau.",
      correctAnswer: "Đúng",
      explanation: "Để đảm bảo tính trực quan và so sánh chính xác."
    },
    {
      id: "q2-tf-4",
      type: "true-false",
      text: "Bảng thống kê không thể chuyển đổi thành biểu đồ.",
      correctAnswer: "Sai",
      explanation: "Bảng thống kê là cơ sở để vẽ biểu đồ."
    },

    // 3. Trả lời ngắn
    {
      id: "q2-sa-1",
      type: "short-answer",
      text: "Trong biểu đồ tranh, nếu một biểu tượng hình ngôi sao ứng với 5 học sinh, thì 4 ngôi sao ứng với bao nhiêu học sinh?",
      correctAnswer: "20",
      explanation: "4 * 5 = 20."
    },
    {
      id: "q2-sa-2",
      type: "short-answer",
      text: "Biểu đồ cột biểu diễn số cây trồng được của 4 tổ. Cột cao nhất ứng với số liệu lớn nhất hay nhỏ nhất?",
      correctAnswer: "Lớn nhất",
      explanation: "Chiều cao tỉ lệ thuận với số liệu."
    },
    {
      id: "q2-sa-3",
      type: "short-answer",
      text: "Để biểu diễn sự thay đổi nhiệt độ trong ngày (Sáng, Trưa, Chiều, Tối), trục ngang của biểu đồ cột thường ghi thông tin gì?",
      correctAnswer: "Thời gian",
      explanation: "Trục ngang thường ghi các mốc thời gian (Sáng, Trưa, Chiều, Tối)."
    },
    {
      id: "q2-sa-4",
      type: "short-answer",
      text: "Một biểu đồ cột có trục đứng chia vạch cách nhau 10 đơn vị. Nếu cột cao đến vạch thứ 3 thì giá trị là bao nhiêu?",
      correctAnswer: "30",
      explanation: "3 * 10 = 30."
    },

    // 4. Tự luận
    {
      id: "q2-es-1",
      type: "essay",
      text: "Nêu ưu điểm của biểu đồ cột kép so với hai biểu đồ cột đơn riêng biệt.",
      solution: "Biểu đồ cột kép giúp ta dễ dàng so sánh trực tiếp hai nhóm dữ liệu trên cùng một đối tượng (ví dụ so sánh doanh thu năm nay và năm ngoái của từng chi nhánh) mà không cần nhìn qua lại giữa hai biểu đồ khác nhau."
    },
    {
      id: "q2-es-2",
      type: "essay",
      text: "Hãy mô tả cách vẽ một biểu đồ cột từ bảng số liệu cho trước.",
      solution: `
**Các bước vẽ biểu đồ cột:**
1. **Vẽ hệ trục tọa độ:** Trục ngang ghi danh mục đối tượng, trục đứng ghi số liệu (chọn tỉ lệ thích hợp).
2. **Vẽ các cột:** Tại mỗi vị trí trên trục ngang, vẽ hình chữ nhật có chiều rộng bằng nhau và chiều cao tương ứng với số liệu.
3. **Hoàn thiện:** Ghi tên biểu đồ, tên các trục và số liệu trên đỉnh các cột (nếu cần).
      `
    },
    {
      id: "q2-es-3",
      type: "essay",
      text: "Khi nào nên dùng biểu đồ tranh thay vì biểu đồ cột?",
      solution: "Biểu đồ tranh thường được dùng khi muốn biểu diễn dữ liệu một cách sinh động, hấp dẫn, dễ hiểu đối với trẻ em hoặc khi số liệu là các số tròn chục, tròn trăm dễ quy đổi thành biểu tượng. Tuy nhiên, độ chính xác của nó không cao bằng biểu đồ cột nếu số liệu lẻ."
    },
    {
      id: "q2-es-4",
      type: "essay",
      text: "Cho bảng số liệu: Lớp 6A có 20 nam, 15 nữ. Lớp 6B có 18 nam, 17 nữ. Hãy mô tả cách vẽ biểu đồ cột kép để so sánh số học sinh nam và nữ của hai lớp.",
      solution: `
1. **Trục ngang:** Ghi tên hai lớp 6A và 6B.
2. **Trục đứng:** Ghi số học sinh (chia vạch từ 0 đến 20).
3. **Vẽ cột:**
   - Tại vị trí lớp 6A: Vẽ 2 cột sát nhau (1 cột Nam cao 20, 1 cột Nữ cao 15).
   - Tại vị trí lớp 6B: Vẽ 2 cột sát nhau (1 cột Nam cao 18, 1 cột Nữ cao 17).
4. **Chú giải:** Tô màu khác nhau cho cột Nam và Nữ, ghi chú thích bên cạnh.
      `
    }
  ]
};
