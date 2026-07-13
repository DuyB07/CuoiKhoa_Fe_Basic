const items = document.querySelectorAll(".menu-content-option-items");
const overlay = document.querySelector(".page-overlay");

items.forEach(item => {

    const dropdown = item.querySelector(".menu-content-option-inner-bg");
    const icon = item.querySelector(".arrow-down");

    item.addEventListener("mouseenter", () => {
        dropdown.classList.add("show");
        icon.classList.add("rotate");
        overlay.classList.add("show")
    });

    item.addEventListener("mouseleave", () => {
        dropdown.classList.remove("show");
        icon.classList.remove("rotate");
        overlay.classList.remove("show")
    });

});

document.querySelector(".video-title-container").classList.add("highlight");
document.querySelector(".video-container").classList.add("active");
document.querySelector(".star-icon").classList.add("show");

const videoTitleItems = document.querySelectorAll(".video-title-container");
const videos = document.querySelectorAll(".video-container");

videoTitleItems.forEach((videoTitleItem, index) => {
    videoTitleItem.addEventListener("mouseenter", () => {
        const activeTitle = document.querySelector(".video-title-container.highlight");
        const activeVideo = document.querySelector(".video-container.active");
        const titleIcon = activeTitle.querySelector(".star-icon.show");

        activeTitle.classList.remove("highlight");
        activeVideo.classList.remove("active");
        titleIcon.classList.remove("show");

        videoTitleItem.classList.add("highlight");
        videos[index].classList.add("active");
        videoTitleItem.querySelector(".star-icon").classList.add("show");
    })
})

const templateVids = document.querySelectorAll(".template-vid-container");

templateVids.forEach(templateItem => {
    templateItem.addEventListener("mouseenter", () => {
        templateItem.classList.add("move");
    })

    templateItem.addEventListener("mouseleave", () => {
        templateItem.classList.remove("move");
    })
})

// --- XỬ LÝ KHỐI LỚN (.list-container) ---
const aiListItems = document.querySelectorAll(".list-container");

aiListItems.forEach(container => {
    container.addEventListener("click", (e) => {
        // Ngăn chặn nổi bọt sự kiện
        if (e.target.closest('.list-option-list') || e.target.closest('.img-list')) {
            return;
        }

        container.classList.toggle("active");

        // Khi vừa mở khối lớn, tự động active mục con đầu tiên VÀ ảnh đầu tiên
        if (container.classList.contains("active")) {
            const options = container.querySelectorAll(".list-option");
            const images = container.querySelectorAll(".img-item");

            if (options.length > 0 && !container.querySelector(".list-option.active")) {
                options[0].classList.add("active"); // Bật chữ đầu tiên
                if (images.length > 0) {
                    images[0].classList.add("active"); // Bật ảnh đầu tiên
                }
            }
        }
    });
});


// --- XỬ LÝ CLICK VÀO TITLE CỦA MỤC NHỎ (Đổi ảnh theo Index) ---
const optionLinks = document.querySelectorAll(".list-option-title a");

optionLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        const currentOption = this.closest(".list-option");
        const isOpened = currentOption.classList.contains("active");

        if (!isOpened) {
            // LÚC CHƯA MỞ: Chặn chuyển trang
            e.preventDefault();

            // Tìm container chứa chữ và container chứa khối lớn
            const optionListContainer = this.closest(".list-option-list");
            const currentContainer = this.closest(".list-container");

            // Lấy danh sách toàn bộ chữ và toàn bộ ảnh trong khối lớn này
            // Dùng Array.from để biến NodeList thành Mảng (Array) để dùng được hàm indexOf
            const allOptions = Array.from(optionListContainer.querySelectorAll(".list-option"));
            const allImages = currentContainer.querySelectorAll(".img-item");

            // 1. TÌM INDEX: Xác định xem người dùng vừa click vào mục thứ mấy (0, 1, 2, 3...)
            const clickedIndex = allOptions.indexOf(currentOption);

            // 2. RESET: Xóa class 'active' của tất cả các chữ và tất cả các ảnh
            allOptions.forEach(opt => opt.classList.remove("active"));
            allImages.forEach(img => img.classList.remove("active"));

            // 3. HIỂN THỊ: Thêm class 'active' cho chữ và ảnh tương ứng với Index vừa tìm được
            currentOption.classList.add("active");
            if (allImages[clickedIndex]) {
                allImages[clickedIndex].classList.add("active");
            }

        } else {
            // LÚC ĐÃ MỞ RỒI: Trình duyệt tự chuyển hướng đến thẻ href
        }
    });
});

const commentContainers = document.querySelectorAll(".comments-container");

commentContainers.forEach(container => {
    // Tìm thẻ video con nằm trong từng card
    const video = container.querySelector(".bg-cmt-vid");

    if (video) {
        // Sự kiện: Khi di chuột vào -> Phát video
        container.addEventListener("mouseenter", () => {
            video.play();
        });

        // Sự kiện: Khi bỏ chuột ra -> Dừng video
        container.addEventListener("mouseleave", () => {
            video.pause();
            // Nếu bạn muốn mỗi lần hover video lại phát từ đầu thì mở comment dòng dưới
            // video.currentTime = 0; 
        });
    }
});