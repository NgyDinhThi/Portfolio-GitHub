export interface Project {
  slug: string;
  no: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  demo?: string;
  videoEmbed?: string;
  github?: string;
  tags: string[];
  features: string[];
}

export const projects: Project[] = [
  {
    slug: "green-ninja",
    no: "01",
    title: "Green Ninja",
    shortDesc:
      "Dự án game Top-down hành động với hệ thống nhiệm vụ và tương tác NPC phức tạp. Tập trung vào xử lý dữ liệu qua JSON/BinaryFormatter.",
    fullDesc:
      "Dự án game Top-down hành động với hệ thống nhiệm vụ và tương tác NPC phức tạp. Tập trung vào xử lý dữ liệu Backend qua JSON/BinaryFormatter và kiến trúc code chuẩn với Singleton/Manager pattern.",
    image: "/projects/Green Ninja Demo.png",
    demo: "https://drive.google.com/file/d/1XhfOmXOpOx-iIf4pmXPFn1PT_rTqfnnM/view?usp=sharing",
    videoEmbed:
      "https://drive.google.com/file/d/1XhfOmXOpOx-iIf4pmXPFn1PT_rTqfnnM/preview",
    github: "https://github.com/NgyDinhThi/DACN",
    tags: ["Unity", "C#", "Design Patterns", "JSON"],
    features: [
      "Hệ thống nhiệm vụ và tương tác NPC đa dạng trong lối chơi hành động Top-down.",
      "Lưu trữ và xử lý dữ liệu game linh hoạt qua JSON và BinaryFormatter.",
      "Kiến trúc mã nguồn rõ ràng, dễ bảo trì với Singleton và Manager Pattern.",
    ],
  },
  {
    slug: "block-adventure",
    no: "02",
    title: "Block Adventure",
    shortDesc:
      "Game puzzle casual xây dựng trên Unity, tối ưu hiệu suất với Object Pooling, áp dụng nguyên lý SOLID và Design Patterns.",
    fullDesc:
      "Game puzzle casual xây dựng trên Unity, tập trung vào tối ưu hóa hiệu suất thông qua Object Pooling và quản lý trạng thái game hiệu quả. Áp dụng nguyên lý SOLID và Design Patterns để tách biệt trách nhiệm trong mã nguồn.",
    image: "/projects/Block Adventure Demo.png",
    demo: "https://drive.google.com/file/d/1kMbJRgbXT1XkrmlcriEC1GSb3Rksq1mM/view?usp=sharing",
    videoEmbed:
      "https://drive.google.com/file/d/1kMbJRgbXT1XkrmlcriEC1GSb3Rksq1mM/preview",
    github: "https://github.com/NgyDinhThi/Puzzle-game",
    tags: ["Unity", "C#", "SOLID"],
    features: [
      "Tối ưu hóa hiệu suất và bộ nhớ bằng kỹ thuật Object Pooling.",
      "Quản lý trạng thái game (Game State) mạch lạc, dễ mở rộng màn chơi.",
      "Áp dụng nguyên lý SOLID và Design Patterns để tách biệt trách nhiệm trong mã nguồn.",
    ],
  },
  {
    slug: "bim-sync-manager",
    no: "03",
    title: "BIM Sync Manager",
    shortDesc:
      "Giải pháp tích hợp kết nối mô hình Revit với nền tảng web theo thời gian thực, cho phép tương tác dữ liệu công trình trên trình duyệt.",
    fullDesc:
      "Một giải pháp tích hợp chuyên dụng giúp kết nối mô hình Revit với nền tảng web theo thời gian thực. Cho phép người dùng không cài đặt Revit vẫn có thể truy cập và tương tác với dữ liệu công trình qua giao diện web.",
    image: "/projects/BIM Sync Manager Demo.png",
    demo: "https://drive.google.com/file/d/1Uge3dbiqPYUm5VwrZYvSQrNfIfjrU3ub/view?usp=sharing",
    videoEmbed:
      "https://drive.google.com/file/d/1Uge3dbiqPYUm5VwrZYvSQrNfIfjrU3ub/preview",
    github: "https://github.com/NgyDinhThi/Revit2GiS3D",
    tags: ["C# (.NET)", "Revit API", "Python (Flask)", "Socket.IO"],
    features: [
      "Đồng bộ hóa dữ liệu mô hình Autodesk Revit lên nền tảng web theo thời gian thực qua Socket.IO.",
      "Cho phép truy cập và truy xuất thông tin công trình ngay trên trình duyệt mà không cần cài đặt Revit.",
      "Kết hợp Add-in C# (.NET) Revit API với backend Python (Flask) hiệu năng cao.",
    ],
  },
];
