// Interface labels in both languages. Personal content lives in profile.ts.
import type { L } from "../i18n";
import type { Role } from "./profile";

export const ui = {
  nav: {
    about: { en: "About", vi: "Giới thiệu" },
    toolkit: { en: "Toolkit", vi: "Kỹ năng" },
    experience: { en: "Experience", vi: "Kinh nghiệm" },
    projects: { en: "Projects", vi: "Dự án" },
    data: { en: "Data skills", vi: "Kỹ năng dữ liệu" },
    contact: { en: "Contact", vi: "Liên hệ" },
  } satisfies Record<string, L>,

  clickAnywhere: { en: "Click anywhere to enter", vi: "Nhấn vào bất kỳ đâu để bắt đầu" },
  enterShort: { en: "Enter", vi: "Vào" },
  scrollHint: { en: "or scroll down to explore", vi: "hoặc cuộn xuống để khám phá" },
  seeProjects: { en: "See projects", vi: "Xem dự án" },
  emailMe: { en: "Email me", vi: "Gửi email" },
  copyEmail: { en: "Copy email", vi: "Sao chép email" },
  copied: { en: "Copied", vi: "Đã sao chép" },
  viewCv: { en: "View {role} CV", vi: "Xem CV {role}" },
  viewCvShort: { en: "View CV", vi: "Xem CV" },
  chooseCv: { en: "Choose a CV", vi: "Chọn CV" },
  cvPreviewTitle: { en: "{role} CV and cover letter", vi: "CV và thư xin việc {role}" },
  cvTab: { en: "CV", vi: "CV" },
  coverLetter: { en: "Cover letter", vi: "Thư xin việc" },
  downloadPdf: { en: "Download PDF", vi: "Tải PDF" },
  cvPageAlt: { en: "CV, page {n}", vi: "CV, trang {n}" },
  cvMissing: { en: "No {role} CV yet", vi: "Chưa có CV {role}" },
  cvFor: { en: "CV · {role}", vi: "CV · {role}" },
  language: { en: "Language", vi: "Ngôn ngữ" },
  menuOpen: { en: "Open menu", vi: "Mở menu" },
  menuClose: { en: "Close menu", vi: "Đóng menu" },

  about: { en: "About", vi: "Giới thiệu" },
  education: { en: "Education", vi: "Học vấn" },
  location: { en: "Location", vi: "Địa điểm" },
  currently: { en: "Currently", vi: "Hiện tại" },
  now: { en: "Now", vi: "Hiện tại" },
  certificate: { en: "Certificate", vi: "Chứng chỉ" },
  experienceCard: { en: "Experience", vi: "Kinh nghiệm" },
  careerPath: { en: "Career path", vi: "Lộ trình" },

  toolkitTitle: { en: "From question to decision", vi: "Từ câu hỏi đến quyết định" },
  toolkitFig: { en: "Fig. 1 · How I work", vi: "Hình 1 · Phương pháp làm việc" },
  toolkitNote: {
    en: "BA work defines the question and turns the findings into something the team can build. DA work finds the evidence in between.",
    vi: "BA xác định đúng câu hỏi và biến phát hiện thành giải pháp có thể triển khai; DA tìm bằng chứng ở giữa hai bước đó.",
  },
  stage: { en: "Stage", vi: "Bước" },
  usedIn: { en: "Used in", vi: "Dùng trong" },

  experienceTitle: { en: "Experience & education", vi: "Kinh nghiệm & học vấn" },
  experienceFig: { en: "Fig. 1 · Timeline", vi: "Hình 1 · Dòng thời gian" },

  projectsTitle: { en: "Selected projects", vi: "Dự án tiêu biểu" },
  projectsCount: { en: "{n} projects", vi: "{n} dự án" },
  projectsSoon: { en: "Case studies are coming soon. Please check back later.", vi: "Dự án đang được cập nhật, mời bạn quay lại sau." },
  featured: { en: "Featured", vi: "Nổi bật" },
  universityProject: { en: "University Project", vi: "Đồ án đại học" },
  dataAside: { en: "Supporting skill · {n} case studies", vi: "Kỹ năng bổ sung · {n} case study" },
  dataIntro: {
    en: "Data is my strongest supporting skill as a Business Analyst: I check requirements and decisions with SQL, Power BI and Python. These case studies show that side of my work.",
    vi: "Dữ liệu là kỹ năng bổ sung mạnh nhất của tôi khi làm Business Analyst: tôi kiểm chứng yêu cầu và quyết định bằng SQL, Power BI và Python. Các case study dưới đây cho thấy phần việc đó.",
  },
  universityProjects: { en: "University Projects", vi: "Đồ án đại học" },
  universityHint: { en: "UTH coursework, individual and team projects", vi: "Đồ án môn học tại UTH, cá nhân và nhóm" },
  viewCase: { en: "View case study", vi: "Xem chi tiết" },
  viewDetails: { en: "View details", vi: "Xem chi tiết" },
  whatIDid: { en: "What I did", vi: "Công việc đảm nhận" },
  relatedCases: { en: "Related case studies", vi: "Dự án liên quan" },

  caseStudy: { en: "Case study", vi: "Chi tiết dự án" },
  allProjects: { en: "All projects", vi: "Tất cả dự án" },
  myRole: { en: "My role", vi: "Vai trò" },
  timeline: { en: "Timeline", vi: "Thời gian" },
  tools: { en: "Tools", vi: "Công cụ" },
  team: { en: "Team", vi: "Quy mô" },
  methods: { da: { en: "Methods", vi: "Phương pháp" }, ba: { en: "Methods & deliverables", vi: "Phương pháp & tài liệu" } } as Record<Role, L>,
  keyResults: { en: "Key results", vi: "Kết quả nổi bật" },
  overview: { en: "Overview", vi: "Tổng quan" },
  context: { en: "Context", vi: "Bối cảnh" },
  process: { en: "Process", vi: "Quy trình" },
  gallery: { en: "Gallery", vi: "Hình ảnh" },
  outcome: { en: "Outcome", vi: "Kết quả" },
  learnings: { en: "What I learned", vi: "Bài học rút ra" },
  nextProject: { en: "Next project", vi: "Dự án tiếp theo" },
  source: { en: "Source", vi: "Mã nguồn" },
  demo: { da: { en: "Live dashboard", vi: "Xem dashboard" }, ba: { en: "Documents", vi: "Xem tài liệu" } } as Record<Role, L>,
  close: { en: "Close", vi: "Đóng" },
  notFound: { en: "This project does not exist.", vi: "Không tìm thấy dự án này." },

  roleLabel: { da: { en: "Data Analyst", vi: "Data Analyst" }, ba: { en: "Business Analyst", vi: "Business Analyst" } } as Record<Role, L>,
  roleHint: {
    da: { en: "Dashboards · SQL · Python", vi: "Dashboard · SQL · Python" },
    ba: { en: "Requirements · BPMN · UX", vi: "Yêu cầu nghiệp vụ · BPMN · UX" },
  } as Record<Role, L>,

  /** Labels for project.facts, in order. */
  factLabels: {
    da: [
      { en: "Question", vi: "Câu hỏi" },
      { en: "Data", vi: "Dữ liệu" },
      { en: "Insight", vi: "Phát hiện" },
      { en: "Impact", vi: "Tác động" },
    ],
    ba: [
      { en: "Problem", vi: "Vấn đề" },
      { en: "Stakeholders", vi: "Các bên liên quan" },
      { en: "Deliverables", vi: "Sản phẩm bàn giao" },
      { en: "Outcome", vi: "Kết quả" },
    ],
  } as Record<Role, L[]>,

  intro: {
    sameWork: { en: "Same work. Different shape.", vi: "Cùng một việc. Khác hình dạng." },
    credit: { en: "Illustrative retail purchasing flow", vi: "Sơ đồ minh họa luồng mua hàng bán lẻ" },
    pickView: { en: "Pick a view", vi: "Chọn góc nhìn" },
    altAsis: {
      en: "AS-IS process: a store request passes through email, Excel and two rework loops before it reaches the warehouse",
      vi: "Quy trình AS-IS: yêu cầu của cửa hàng đi qua email, Excel và hai vòng làm lại trước khi tới kho",
    },
    altTobe: {
      en: "TO-BE process: the store raises a request, merchandising approves, and one decision sends it to the warehouse or a supplier",
      vi: "Quy trình TO-BE: cửa hàng tạo yêu cầu, Merchandise duyệt, một điểm quyết định chuyển tới kho hoặc nhà cung cấp",
    },
    nodes: {
      store: { en: "Store", vi: "Cửa hàng" },
      email: { en: "Email", vi: "Email" },
      excel: { en: "Excel", vi: "Excel" },
      merch: { en: "Merchandise", vi: "Merchandise" },
      inStock: { en: "In stock?", vi: "Còn hàng?" },
      warehouse: { en: "Warehouse", vi: "Kho tổng" },
      supplier: { en: "Supplier PO", vi: "Đặt NCC" },
    },
    flow: {
      request: { en: "Request", vi: "Yêu cầu" },
      approve: { en: "Approve", vi: "Duyệt" },
      transfer: { en: "Transfer", vi: "Điều chuyển" },
    },
    stats: {
      steps: { en: "Steps", vi: "Bước" },
      handoffs: { en: "Handoffs", vi: "Chuyền tay" },
      loops: { en: "Rework", vi: "Làm lại" },
      manual: { en: "Manual", vi: "Thủ công" },
    },
  },

  footerBuilt: { en: "Built with React, Vite & Tailwind CSS", vi: "Xây dựng bằng React, Vite và Tailwind CSS" },
  photoCredits: { en: "Photos: Unsplash", vi: "Hình ảnh: Unsplash" },
};
