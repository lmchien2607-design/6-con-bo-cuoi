/* =========================================================================
   =========================================================================
   PHẦN 1: KHU VỰC CHỈNH SỬA NỘI DUNG WEBSITE (BẠN SỬA TRỰC TIẾP TẠI ĐÂY)
   =========================================================================
   ========================================================================= */

// ===== 1. THÔNG TIN CHUNG CỦA NHÓM =====
const groupInfo = {
    name: "6 CON BÒ CƯỜI",
    logo: "images/group-logo.png",      // <-- THAY ĐƯỜNG DẪN ẢNH LOGO NHÓM
    cover: "images/group-photo.jpg",    // <-- THAY ĐƯỜNG DẪN ẢNH TẬP THỂ NHÓM
    slogan: "6 Cá tính- Một nụ cười - Vạn Ý Tưởng",
    description: "Nhóm 08 là một tập thể gồm 6 thành viên với 6 cá tính, màu sắc và các thế mạnh khác nhau. Với tinh thần đoàn kết, nhiệt huyết và không ngại thử thách, mỗi thành viên đều góp một phần sức lực để cùng nhau học hỏi, phát triển và chinh phục những mục tiêu chung. Dù đôi lúc có những ý kiến trái chiều, nhưng chính sự khác biệt ấy lại làm nên nét đặc biệt của nhóm.",
    detailedIntro: "[MẪU - THAY ĐOẠN GIỚI THIỆU CHI TIẾT TRONG MỤC VỀ CHÚNG TÔI TẠI ĐÂY: Kể về cơ duyên 6 thành viên gặp nhau, tinh thần đoàn kết khi thực hiện các dự án môn học, tiểu phẩm và các hoạt động ngoại khóa cùng nhau.]"
};

// ===== 2. CÁC CARD GIỚI THIỆU (MỤC TIÊU - TINH THẦN - PHƯƠNG CHÂM) =====
const aboutPillars = [
    {
        icon: "🎯",
        accent: "yellow", // Chọn: "yellow", "green", hoặc "orange"
        title: "Mục tiêu của nhóm",
        content: "Hoàn thành đồ án học tập, tạo ra sản phẩm sáng tạo và lưu giữ thật nhiều kỷ niệm đẹp.]"
    },
    {
        icon: "🔥",
        accent: "green",
        title: "Tinh thần tập thể",
        content: "Luôn lắng nghe, hỗ trợ lẫn nhau đúng lúc, vui vẻ hết mình nhưng kỷ luật khi làm việc.]"
    },
    {
        icon: "💡",
        accent: "orange",
        title: "Phương châm hoạt động",
        content: "Đã không làm thì thôi, đã làm là phải chỉn chu, sáng tạo và mang lại tiếng cười tích cực.]"
    }
];

// ===== 3. THÔNG TIN 6 THÀNH VIÊN (SỬA ĐẦY ĐỦ CHO TỪNG NGƯỜI) =====
const members = [
    {
        name: "Mạch Chấn Huy",
        image: "images/member-1.jpg",               // <-- THAY ẢNH ĐẠI DIỆN THÀNH VIÊN 1
        nickname: "Bò trưởng",
        role: "Nhóm trưởng",
        studentId: "26127174",
        introduction: "[MẪU - Giới thiệu bản thân thành viên 1: Tính cách, định hướng cá nhân hoặc câu nói cửa miệng.]",
        hobbies: "[MẪU - Sở thích: Nghe nhạc, chụp ảnh, thể thao...]",
        strengths: "[MẪU - Điểm mạnh: Lãnh đạo, lên kế hoạch, thuyết trình...]",
        tasks: "[MẪU - Nhiệm vụ trong nhóm: Phân công công việc, kiểm tra tiến độ và kết nối mọi người.]",
        extraInfo: "[MẪU - Thông tin bổ sung: Lớp/Khoa hoặc thành tích nổi bật]"
    },
    {
        name: "Lê Minh Chiến",
        image: "images/member-2.jpg",               // <-- THAY ẢNH ĐẠI DIỆN THÀNH VIÊN 2
        nickname: "Bò 2",
        role: "(Tự điền)",
        studentId: "26127060",
        introduction: "[MẪU - Giới thiệu bản thân thành viên 2: Người chuyên nghĩ ra các kịch bản hài hước cho nhóm.]",
        hobbies: "[MẪU - Sở thích: Viết lách, xem phim, đọc truyện...]",
        strengths: "[MẪU - Điểm mạnh: Sáng tạo nội dung, viết kịch bản, bắt trend nhanh...]",
        tasks: "[MẪU - Nhiệm vụ trong nhóm: Xây dựng kịch bản tiểu phẩm và nội dung thuyết trình.]",
        extraInfo: "[MẪU - Thông tin bổ sung: Cung hoàng đạo / Châm ngôn sống]"
    },
    {
        name: "Huỳnh Nhật Nam",
        image: "images/member-3.jpg",               // <-- THAY ẢNH ĐẠI DIỆN THÀNH VIÊN 3
        nickname: "Bò 3",
        role: "Tự điền",
        studentId: "26127299",
        introduction: "[MẪU - Giới thiệu bản thân thành viên 3: Đam mê màu sắc, thẩm mỹ và chụp ảnh dìm hàng đồng đội.]",
        hobbies: "[MẪU - Sở thích: Thiết kế đồ họa, vẽ, du lịch...]",
        strengths: "[MẪU - Điểm mạnh: Canva, Photoshop, dựng slide đẹp...]",
        tasks: "[MẪU - Nhiệm vụ trong nhóm: Thiết kế poster, slide và chỉnh sửa hình ảnh hoạt động.]",
        extraInfo: "[MẪU - Thông tin bổ sung: Lớp/Khoa hoặc link portfolio]"
    },
    {
        name: "Nguyễn Quốc Phú",
        image: "images/member-4.jpg",               // <-- THAY ẢNH ĐẠI DIỆN THÀNH VIÊN 4
        nickname: "Bò 4",
        role: "Tự điền",
        studentId: "26127359",
        introduction: "[MẪU - Giới thiệu bản thân thành viên 4: Chuyên gia đứng sau ống kính cho các tiểu phẩm của nhóm.]",
        hobbies: "[MẪU - Sở thích: Quay vlog, edit video, công nghệ...]",
        strengths: "[MẪU - Điểm mạnh: CapCut, Premiere, chọn góc máy đẹp...]",
        tasks: "[MẪU - Nhiệm vụ trong nhóm: Quay phim, hậu kỳ âm thanh và dựng video hoàn chỉnh.]",
        extraInfo: "[MẪU - Thông tin bổ sung: Thiết bị hay dùng / Sở trường]"
    },
    {
        name: "Phạm Minh Thành",
        image: "images/member-5.jpg",               // <-- THAY ẢNH ĐẠI DIỆN THÀNH VIÊN 5
        nickname: "Bò 5",
        role: "Tổng hợp Tài liệu & Số liệu",
        studentId: "26127426",
        introduction: "[MẪU - Giới thiệu bản thân thành viên 5: Cẩn thận, tỉ mỉ, giữ vai trò thư ký của cả đội.]",
        hobbies: "[MẪU - Sở thích: Sắp xếp sổ tay, cà phê, nghe podcast...]",
        strengths: "[MẪU - Điểm mạnh: Soạn thảo Word, xử lý Excel, tổng hợp thông tin...]",
        tasks: "[MẪU - Nhiệm vụ trong nhóm: Ghi biên bản họp nhóm và hoàn thiện báo cáo Word/Excel.]",
        extraInfo: "[MẪU - Thông tin bổ sung: Lớp/Khoa hoặc sở thích đặc biệt]"
    },
    {
        name: "Phạm Hoàng Anh Tú",
        image: "images/member-6.jpg",               // <-- THAY ẢNH ĐẠI DIỆN THÀNH VIÊN 6
        nickname: "Bò 6",
        role: "Diễn viên chính / Hoạt náo",
        studentId: "26127489",
        introduction: "[MẪU - Giới thiệu bản thân thành viên 6: Cây hài không thể thiếu giúp cả nhóm luôn tràn ngập tiếng cười.]",
        hobbies: "[MẪU - Sở thích: Diễn xuất, ca hát, giao lưu kết bạn...]",
        strengths: "[MẪU - Điểm mạnh: Biểu cảm tự nhiên, tự tin trước đám đông...]",
        tasks: "[MẪU - Nhiệm vụ trong nhóm: Đảm nhận vai diễn điểm nhấn trong tiểu phẩm và khuấy động phong trào.]",
        extraInfo: "[MẪU - Thông tin bổ sung: Tài lẻ đặc biệt]"
    }
];

// ===== 4. VIDEO TIỂU PHẨM CỦA NHÓM =====
// Hỗ trợ cả link YouTube (https://www.youtube.com/watch?v=... hoặc https://youtu.be/...)
// LẪN đường dẫn file video trực tiếp (ví dụ: "videos/tieu-pham-1.mp4")
const videos = [
    {
        title: "Người Nhắc Nhở Vô Hình",
        url: "https://www.youtube.com/watch?v=Tg7gT9Txp8E", // Ví dụ: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" hoặc "videos/tieu-pham.mp4"
        duration: "04:42",
        category: "Tiểu phẩm chính",
        description: "Tiểu phẩm người nhắc nhở vô hình vừa để giới thiệu sản phẩm vừa muốn gởi gắm về giá trị và ý thức cho người xem về ý thức khi tham gia giao thông"
    },
    {
        title: "[MẪU] Video 2: Hậu trường & Khoảnh khắc vui của 6 CON BÒ CƯỜI",
        url: "THAY_LINK_YOUTUBE_HOẶC_VIDEO_MP4_2_TẠI_ĐÂY",
        duration: "03:15",
        category: "Hậu trường (Behind The Scenes)",
        description: "[MẪU - Mô tả nội dung video 2: Những cảnh quay lỗi hài hước và quá trình tập luyện cùng nhau.]"
    }
];

// ===== 5. THƯ VIỆN HÌNH ẢNH HOẠT ĐỘNG =====
const activities = [
    {
        image: "images/activity-1.jpg",             // <-- THAY ẢNH HOẠT ĐỘNG 1
        caption: "[MẪU - Chú thích ảnh 1: Buổi họp nhóm đầu tiên lên ý tưởng dự án]"
    },
    {
        image: "images/activity-2.jpg",             // <-- THAY ẢNH HOẠT ĐỘNG 2
        caption: "[MẪU - Chú thích ảnh 2: Cả nhóm cùng tập dượt kịch bản tiểu phẩm]"
    },
    {
        image: "images/activity-3.jpg",             // <-- THAY ẢNH HOẠT ĐỘNG 3
        caption: "[MẪU - Chú thích ảnh 3: Giờ giải lao nạp năng lượng với trà sữa]"
    },
    {
        image: "images/activity-4.jpg",             // <-- THAY ẢNH HOẠT ĐỘNG 4
        caption: "[MẪU - Chú thích ảnh 4: Bấm máy ghi hình ngoại cảnh cùng 6 thành viên]"
    },
    {
        image: "images/activity-5.jpg",             // <-- THAY ẢNH HOẠT ĐỘNG 5
        caption: "[MẪU - Chú thích ảnh 5: Hoàn thiện sản phẩm và kiểm tra trước ngày nộp]"
    },
    {
        image: "images/activity-6.jpg",             // <-- THAY ẢNH HOẠT ĐỘNG 6
        caption: "[MẪU - Chú thích ảnh 6: Kỷ niệm đáng nhớ sau buổi báo cáo thành công]"
    }
];

// ===== 6. ĐƯỜNG DẪN TÀI LIỆU CỦA NHÓM (BẠN DÁN LINK GOOGLE DRIVE / ONEDRIVE VÀO ĐÂY) =====
const WORD_FILE_URL = "THAY_LINK_FILE_WORD_TẠI_ĐÂY";
const EXCEL_FILE_URL = "THAY_LINK_FILE_EXCEL_TẠI_ĐÂY";

const documentsInfo = [
    {
        type: "word",
        badge: "DOCX • BÁO CÁO",
        title: "Tài liệu Word (.docx) - Báo cáo nhóm",
        description: "[MẪU - Mô tả file Word: Tổng hợp kế hoạch triển khai, kịch bản tiểu phẩm, phân công nhiệm vụ và báo cáo kết quả của nhóm 6 CON BÒ CƯỜI.]",
        url: WORD_FILE_URL
    },
    {
        type: "excel",
        badge: "XLSX • BẢNG TÍNH",
        title: "Bảng tính Excel (.xlsx) - Dữ liệu & Tiến độ",
        description: "[MẪU - Mô tả file Excel: Bảng theo dõi tiến độ công việc, chấm công đóng góp của 6 thành viên và bảng dự trù kinh phí hoạt động.]",
        url: EXCEL_FILE_URL
    }
];

// ===== 7. THÔNG TIN LIÊN HỆ & MẠNG XÃ HỘI Ở FOOTER =====
const footerInfo = {
    shortIntro: "[MẪU - Giới thiệu ngắn ở Footer: Website lưu giữ dấu ấn, sản phẩm và tài liệu chính thức của nhóm 6 CON BÒ CƯỜI năm 2026.]",
    contacts: [
        "Email: thay_email_nhom@example.com",
        "Trường / Lớp: THAY_TEN_TRUONG_LOP_TAI_DAY",
        "Địa điểm: THAY_DIA_DIEM_TAI_DAY"
    ],
    socials: [
        { label: "Facebook Nhóm", url: "THAY_LINK_FACEBOOK" },
        { label: "YouTube", url: "THAY_LINK_YOUTUBE" },
        { label: "TikTok", url: "THAY_LINK_TIKTOK" }
    ]
};


/* =========================================================================
   =========================================================================
   PHẦN 2: MÃ NGUỒN HIỂN THỊ & TƯƠNG TÁC (KHÔNG CẦN CHỈNH SỬA PHẦN NÀY)
   =========================================================================
   ========================================================================= */

// Tạo ảnh SVG thay thế tự động khi chưa có file ảnh thật trong thư mục images/
function createPlaceholderSVG(labelText, bgColor = "#FFF3C4", accentColor = "#FF7A1A") {
    const safeText = String(labelText).replace(/[<>&"']/g, "");
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
            <rect width="800" height="600" fill="${bgColor}"/>
            <circle cx="400" cy="240" r="84" fill="#FFFFFF" stroke="${accentColor}" stroke-width="8"/>
            <text x="400" y="262" text-anchor="middle" font-family="sans-serif" font-size="68">🐮</text>
            <rect x="130" y="365" width="540" height="110" rx="20" fill="#FFFFFF" fill-opacity="0.9" stroke="${accentColor}" stroke-width="3" stroke-dasharray="10 8"/>
            <text x="400" y="410" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="24" fill="#1E293B">KHUNG ẢNH CHỜ THAY THẾ</text>
            <text x="400" y="448" text-anchor="middle" font-family="monospace" font-size="20" fill="${accentColor}">${safeText}</text>
        </svg>
    `.trim();
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// Gắn ảnh an toàn có fallback SVG nếu chưa tìm thấy file
function setImageWithFallback(imgElement, srcPath, fallbackLabel, bg = "#FFF3C4", accent = "#FF7A1A") {
    imgElement.src = srcPath;
    imgElement.onerror = function () {
        this.onerror = null;
        this.src = createPlaceholderSVG(fallbackLabel || srcPath, bg, accent);
    };
}

// Hiển thị Toast thông báo
let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById("toast-notification");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3400);
}

// Kiểm tra chuỗi có phải placeholder chưa thay hay không
function isPlaceholderValue(value) {
    if (!value) return true;
    const trimmed = value.trim();
    return trimmed === "" || trimmed.startsWith("THAY_") || trimmed.startsWith("[MẪU");
}

// Phân tích link YouTube thành Embed URL
function parseYouTubeEmbedUrl(url) {
    if (!url) return null;
    const regExp = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(regExp);
    if (match && match[1]) {
        return `https://www.youtube.com/embed/${match[1]}?rel=0`;
    }
    return null;
}

// =========================================================================
// RENDER THÔNG TIN NHÓM & HERO & ABOUT
// =========================================================================
function renderGroupInfo() {
    document.getElementById("header-name").textContent = groupInfo.name;
    document.getElementById("hero-title").textContent = groupInfo.name;
    document.getElementById("hero-slogan").textContent = groupInfo.slogan;
    document.getElementById("hero-description").textContent = groupInfo.description;
    document.getElementById("about-main-desc").textContent = groupInfo.detailedIntro;

    setImageWithFallback(document.getElementById("header-logo"), groupInfo.logo, groupInfo.logo, "#FFF3C4", "#22C55E");
    setImageWithFallback(document.getElementById("hero-cover-img"), groupInfo.cover, `Thay ảnh: ${groupInfo.cover}`, "#DCFCE7", "#FF7A1A");
}

function renderAboutPillars() {
    const container = document.getElementById("about-cards-grid");
    container.innerHTML = "";

    aboutPillars.forEach((pillar) => {
        const card = document.createElement("article");
        card.className = `pillar-card accent-${pillar.accent} reveal`;
        card.innerHTML = `
            <div class="pillar-icon" aria-hidden="true">${pillar.icon}</div>
            <h3>${pillar.title}</h3>
            <p>${pillar.content}</p>
        `;
        container.appendChild(card);
    });
}

// =========================================================================
// RENDER 6 THÀNH VIÊN & MODAL CHI TIẾT
// =========================================================================
let currentMemberIndex = 0;

function renderMembers() {
    const grid = document.getElementById("members-grid");
    grid.innerHTML = "";

    const bgPalette = ["#FFF3C4", "#DCFCE7", "#FFEDD5", "#FFF3C4", "#DCFCE7", "#FFEDD5"];
    const accentPalette = ["#E5B212", "#15803D", "#EA580C", "#E5B212", "#15803D", "#EA580C"];

    members.forEach((member, index) => {
        const card = document.createElement("article");
        card.className = `member-card theme-${index % 6} reveal`;
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `Xem chi tiết thành viên ${member.name}`);

        card.innerHTML = `
            <div class="member-card-media">
                <img alt="Ảnh đại diện ${member.name}">
                <span class="member-number-tag">0${index + 1}</span>
                <span class="member-role-badge">${member.role}</span>
            </div>
            <div class="member-card-body">
                <h3 class="member-name">${member.name}</h3>
                <p class="member-nickname">Biệt danh: ${member.nickname}</p>
                <p class="member-intro-clamp">${member.introduction}</p>
                <div class="member-mini-meta">
                    <span class="member-id-pill">${member.studentId}</span>
                    <span class="member-detail-cta">
                        Xem hồ sơ
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    </span>
                </div>
            </div>
        `;

        const imgEl = card.querySelector("img");
        setImageWithFallback(imgEl, member.image, `Thay ảnh: ${member.image}`, bgPalette[index % 6], accentPalette[index % 6]);

        card.addEventListener("click", () => openMemberModal(index));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openMemberModal(index);
            }
        });

        grid.appendChild(card);
    });
}

function openMemberModal(index) {
    currentMemberIndex = (index + members.length) % members.length;
    const m = members[currentMemberIndex];
    const modal = document.getElementById("member-modal");
    const body = document.getElementById("member-modal-body");

    body.innerHTML = `
        <div class="modal-member-header">
            <div class="modal-avatar">
                <img id="modal-avatar-img" alt="Ảnh ${m.name}">
            </div>
            <div class="modal-member-title">
                <h3 id="modal-member-name">${m.name}</h3>
                <p class="modal-nickname">Biệt danh: ${m.nickname}</p>
                <div class="modal-badges">
                    <span class="modal-badge">${m.role}</span>
                    <span class="modal-badge green">${m.studentId}</span>
                </div>
            </div>
        </div>
        <div class="modal-member-details">
            <div class="detail-item full-width">
                <span class="detail-label">Giới thiệu bản thân</span>
                <p class="detail-value">${m.introduction}</p>
            </div>
            <div class="detail-item">
                <span class="detail-label">Sở thích</span>
                <p class="detail-value">${m.hobbies}</p>
            </div>
            <div class="detail-item">
                <span class="detail-label">Điểm mạnh</span>
                <p class="detail-value">${m.strengths}</p>
            </div>
            <div class="detail-item full-width">
                <span class="detail-label">Nhiệm vụ trong nhóm</span>
                <p class="detail-value">${m.tasks}</p>
            </div>
            <div class="detail-item full-width">
                <span class="detail-label">Thông tin bổ sung</span>
                <p class="detail-value">${m.extraInfo}</p>
            </div>
        </div>
    `;

    setImageWithFallback(document.getElementById("modal-avatar-img"), m.image, `Thay ảnh: ${m.image}`);

    modal.hidden = false;
    document.body.classList.add("modal-open");
}

function closeMemberModal() {
    document.getElementById("member-modal").hidden = true;
    document.body.classList.remove("modal-open");
}

// =========================================================================
// RENDER VIDEO TIỂU PHẨM
// =========================================================================
let activeVideoIndex = 0;

function loadVideo(index) {
    activeVideoIndex = index;
    const video = videos[index];
    if (!video) return;

    const playerContainer = document.getElementById("video-player-container");
    const titleEl = document.getElementById("current-video-title");
    const descEl = document.getElementById("current-video-desc");
    const metaEl = document.getElementById("current-video-meta");

    titleEl.textContent = video.title;
    descEl.textContent = video.description;
    metaEl.innerHTML = `
        <span class="cinema-badge">${video.category || "Video nhóm"}</span>
        <span class="cinema-badge green">Thời lượng: ${video.duration || "Đang cập nhật"}</span>
    `;

    playerContainer.innerHTML = "";

    if (isPlaceholderValue(video.url)) {
        playerContainer.innerHTML = `
            <div class="video-placeholder-screen">
                <div class="video-placeholder-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
                </div>
                <h4>KHUNG TRÌNH CHIẾU VIDEO 16:9 SẴN SÀNG</h4>
                <p>Mở file <strong>script.js</strong>, tìm mảng <code>videos</code> và thay giá trị <code>url</code> bằng đường dẫn YouTube (ví dụ: <em>https://www.youtube.com/watch?v=...</em>) hoặc file MP4 nội bộ (<em>videos/tieu-pham.mp4</em>).</p>
            </div>
        `;
    } else {
        const youtubeEmbed = parseYouTubeEmbedUrl(video.url);
        if (youtubeEmbed) {
            const iframe = document.createElement("iframe");
            iframe.src = youtubeEmbed;
            iframe.title = video.title;
            iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
            iframe.allowFullscreen = true;
            playerContainer.appendChild(iframe);
        } else {
            const videoEl = document.createElement("video");
            videoEl.src = video.url;
            videoEl.controls = true;
            videoEl.preload = "metadata";
            playerContainer.appendChild(videoEl);
        }
    }

    // Cập nhật trạng thái active trên playlist
    document.querySelectorAll(".playlist-item").forEach((btn, i) => {
        btn.classList.toggle("active", i === index);
    });
}

function renderVideos() {
    const playlistEl = document.getElementById("video-playlist");
    const playlistWrapper = document.getElementById("playlist-wrapper");

    if (!videos.length) return;

    if (videos.length === 1) {
        playlistWrapper.style.display = "none";
    } else {
        playlistWrapper.style.display = "block";
        playlistEl.innerHTML = "";
        videos.forEach((vid, index) => {
            const item = document.createElement("button");
            item.className = `playlist-item ${index === 0 ? "active" : ""}`;
            item.innerHTML = `
                <span class="playlist-play-dot">▶</span>
                <div>
                    <div class="playlist-item-title">${vid.title}</div>
                    <div class="playlist-item-meta">${vid.category || "Video"} • ${vid.duration || ""}</div>
                </div>
            `;
            item.addEventListener("click", () => loadVideo(index));
            playlistEl.appendChild(item);
        });
    }

    loadVideo(0);
}

// =========================================================================
// RENDER THƯ VIỆN ẢNH HOẠT ĐỘNG & LIGHTBOX
// =========================================================================
let currentLightboxIndex = 0;

function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    grid.innerHTML = "";

    activities.forEach((item, index) => {
        const card = document.createElement("article");
        card.className = "gallery-card reveal";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `Phóng to ảnh: ${item.caption}`);

        card.innerHTML = `
            <div class="gallery-thumb">
                <img alt="${item.caption}">
                <div class="gallery-zoom-hint">
                    <span class="gallery-zoom-pill">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                        Xem ảnh lớn
                    </span>
                </div>
            </div>
            <div class="gallery-caption">
                <span class="gallery-caption-tag">#0${index + 1}</span>
                <span>${item.caption}</span>
            </div>
        `;

        const imgEl = card.querySelector("img");
        setImageWithFallback(imgEl, item.image, `Thay ảnh: ${item.image}`, "#FFEDD5", "#22C55E");

        card.addEventListener("click", () => openLightbox(index));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openLightbox(index);
            }
        });

        grid.appendChild(card);
    });
}

function openLightbox(index) {
    currentLightboxIndex = (index + activities.length) % activities.length;
    const item = activities[currentLightboxIndex];
    const lightbox = document.getElementById("lightbox-modal");
    const imgEl = document.getElementById("lightbox-img");

    setImageWithFallback(imgEl, item.image, `Thay ảnh: ${item.image}`, "#FFEDD5", "#22C55E");
    imgEl.alt = item.caption;
    document.getElementById("lightbox-caption").textContent = item.caption;
    document.getElementById("lightbox-counter").textContent = `${currentLightboxIndex + 1} / ${activities.length}`;

    lightbox.hidden = false;
    document.body.classList.add("modal-open");
}

function closeLightbox() {
    document.getElementById("lightbox-modal").hidden = true;
    document.body.classList.remove("modal-open");
}

// =========================================================================
// RENDER KHU VỰC TÀI LIỆU (WORD & EXCEL)
// =========================================================================
function renderDocuments() {
    const grid = document.getElementById("documents-grid");
    grid.innerHTML = "";

    const wordIconSVG = `
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
            <polyline points="14 2 14 8 20 8"/>
            <path d="M8 13h8"/><path d="M8 17h8"/><path d="M10 9H8"/>
        </svg>
    `;

    const excelIconSVG = `
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
            <polyline points="14 2 14 8 20 8"/>
            <rect x="8" y="12" width="8" height="6" rx="1"/>
            <path d="M12 12v6"/><path d="M8 15h8"/>
        </svg>
    `;

    documentsInfo.forEach((doc) => {
        const isWord = doc.type === "word";
        const card = document.createElement("article");
        card.className = `doc-card ${isWord ? "doc-word" : "doc-excel"} reveal`;

        card.innerHTML = `
            <div class="doc-header">
                <div class="doc-icon-box">${isWord ? wordIconSVG : excelIconSVG}</div>
                <span class="doc-ext-badge">${doc.badge}</span>
            </div>
            <div>
                <h3 class="doc-title">${doc.title}</h3>
                <p class="doc-desc">${doc.description}</p>
            </div>
            <a href="${doc.url}" target="_blank" rel="noopener noreferrer" class="doc-open-btn">
                <span>MỞ TÀI LIỆU</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
        `;

        const openBtn = card.querySelector(".doc-open-btn");
        openBtn.addEventListener("click", (e) => {
            if (isPlaceholderValue(doc.url)) {
                e.preventDefault();
                showToast(`Vui lòng thay biến ${isWord ? "WORD_FILE_URL" : "EXCEL_FILE_URL"} trong file script.js bằng link tài liệu thật!`);
            }
        });

        grid.appendChild(card);
    });
}

// =========================================================================
// RENDER FOOTER
// =========================================================================
function renderFooter() {
    document.getElementById("footer-name").textContent = groupInfo.name;
    document.getElementById("footer-desc").textContent = footerInfo.shortIntro;
    setImageWithFallback(document.getElementById("footer-logo"), groupInfo.logo, groupInfo.logo, "#FFF3C4", "#22C55E");

    const contactList = document.getElementById("footer-contact");
    contactList.innerHTML = footerInfo.contacts.map((c) => `<li>${c}</li>`).join("");

    const socialContainer = document.getElementById("footer-social");
    socialContainer.innerHTML = "";
    footerInfo.socials.forEach((soc) => {
        const a = document.createElement("a");
        a.className = "social-pill";
        a.href = soc.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = soc.label;
        a.addEventListener("click", (e) => {
            if (isPlaceholderValue(soc.url)) {
                e.preventDefault();
                showToast(`Hãy thay đường dẫn "${soc.label}" trong mảng footerInfo ở script.js!`);
            }
        });
        socialContainer.appendChild(a);
    });
}

// =========================================================================
// ĐIỀU HƯỚNG, SCROLL SPY, REVEAL ANIMATION & SỰ KIỆN BÀN PHÍM
// =========================================================================
function initNavigationAndScroll() {
    const header = document.getElementById("main-header");
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("nav-mobile");
    const backToTop = document.getElementById("back-to-top");
    const desktopLinks = document.querySelectorAll(".nav-desktop .nav-link");
    const mobileLinks = document.querySelectorAll(".nav-mobile .mobile-nav-link");
    const sections = document.querySelectorAll("main section[id]");

    // Bật/tắt menu mobile
    mobileBtn.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("open");
        mobileBtn.classList.toggle("open", isOpen);
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });

    // Đóng menu mobile khi chọn link
    mobileLinks.forEach((link) => {
        link.addEventListener("click", () => {
            mobileNav.classList.remove("open");
            mobileBtn.classList.remove("open");
            mobileBtn.setAttribute("aria-expanded", "false");
        });
    });

    // Sticky shadow & Back to top & Active Menu
    function handleScroll() {
        const scrollY = window.scrollY;
        header.classList.toggle("scrolled", scrollY > 16);
        backToTop.classList.toggle("visible", scrollY > 420);

        let currentId = "trang-chu";
        sections.forEach((sec) => {
            const top = sec.offsetTop - 130;
            if (scrollY >= top) {
                currentId = sec.getAttribute("id");
            }
        });

        [...desktopLinks, ...mobileLinks].forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
        });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Reveal Animation khi cuộn tới section
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealEls.forEach((el) => observer.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add("in-view"));
    }
}

function initModalsAndKeyboard() {
    const memberModal = document.getElementById("member-modal");
    const lightboxModal = document.getElementById("lightbox-modal");

    // Sự kiện Modal Thành viên
    document.getElementById("modal-close-btn").addEventListener("click", closeMemberModal);
    document.getElementById("modal-prev-btn").addEventListener("click", () => openMemberModal(currentMemberIndex - 1));
    document.getElementById("modal-next-btn").addEventListener("click", () => openMemberModal(currentMemberIndex + 1));
    memberModal.addEventListener("click", (e) => {
        if (e.target === memberModal) closeMemberModal();
    });

    // Sự kiện Lightbox Ảnh
    document.getElementById("lightbox-close-btn").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev-btn").addEventListener("click", () => openLightbox(currentLightboxIndex - 1));
    document.getElementById("lightbox-next-btn").addEventListener("click", () => openLightbox(currentLightboxIndex + 1));
    lightboxModal.addEventListener("click", (e) => {
        if (e.target === lightboxModal) closeLightbox();
    });

    // Điều khiển bằng bàn phím (ESC, Mũi tên trái/phải)
    document.addEventListener("keydown", (e) => {
        if (!memberModal.hidden) {
            if (e.key === "Escape") closeMemberModal();
            if (e.key === "ArrowLeft") openMemberModal(currentMemberIndex - 1);
            if (e.key === "ArrowRight") openMemberModal(currentMemberIndex + 1);
        } else if (!lightboxModal.hidden) {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") openLightbox(currentLightboxIndex - 1);
            if (e.key === "ArrowRight") openLightbox(currentLightboxIndex + 1);
        }
    });
}

// Khởi chạy toàn bộ ứng dụng khi DOM sẵn sàng
document.addEventListener("DOMContentLoaded", () => {
    renderGroupInfo();
    renderAboutPillars();
    renderMembers();
    renderVideos();
    renderGallery();
    renderDocuments();
    renderFooter();
    initNavigationAndScroll();
    initModalsAndKeyboard();
});
