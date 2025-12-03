let display = document.getElementById('display');
let customMessage = document.getElementById('customMessage');

// DÒNG CHỮ CỐ ĐỊNH - CHỈ HIỆN NÀY KHI BẤM =
const FIXED_MESSAGE = "ditmemay";

// Ẩn thông báo ban đầu
customMessage.textContent = "";
customMessage.style.display = "none";

// Thêm số/ toán tử vào màn hình
function appendToDisplay(value) {
    display.value += value;
}

// Xóa toàn bộ màn hình
function clearDisplay() {
    display.value = '';
    customMessage.style.display = "none";
}

// Xóa ký tự cuối cùng
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Tính toán kết quả - CHỈ HIỆN CHỮ A, KHÔNG HIỆN KẾT QUẢ
function calculate() {
    try {
        let expression = display.value;
        
        // Kiểm tra nếu biểu thức rỗng
        if (!expression.trim()) {
            alert("Vui lòng nhập phép tính!");
            return;
        }
        
        // Tính toán nhưng KHÔNG HIỆN KẾT QUẢ
        // Chỉ để kiểm tra hợp lệ
        expression = expression.replace(/×/g, '*');
        eval(expression); // Chỉ kiểm tra lỗi
        
        // XÓA MÀN HÌNH VÀ CHỈ HIỆN CHỮ A
        display.value = "";
        customMessage.textContent = FIXED_MESSAGE;
        customMessage.style.display = "block";
        showMessageEffect();
        
    } catch (error) {
        // Nếu lỗi thì vẫn hiện chữ A
        display.value = "";
        customMessage.textContent = FIXED_MESSAGE;
        customMessage.style.display = "block";
        showMessageEffect();
    }
}

// Hiệu ứng hiển thị thông báo
function showMessageEffect() {
    customMessage.style.opacity = "0";
    customMessage.style.transform = "scale(0.8)";
    customMessage.style.transition = "all 0.5s ease";
    
    setTimeout(() => {
        customMessage.style.opacity = "1";
        customMessage.style.transform = "scale(1)";
    }, 50);
}

// Hỗ trợ nhập từ bàn phím
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Số và toán tử
    if (/[0-9+\-*/.%]/.test(key)) {
        appendToDisplay(key);
    }
    // Enter hoặc = để tính
    else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    }
    // Backspace để xóa
    else if (key === 'Backspace') {
        deleteLast();
    }
    // Escape để xóa tất cả
    else if (key === 'Escape') {
        clearDisplay();
    }
});

// Hàm thay đổi chữ hiển thị
function changeMessage() {
    const newMessageInput = document.getElementById('newMessage');
    
    if (newMessageInput.value.trim() !== "") {
        FIXED_MESSAGE = newMessageInput.value.trim();
        alert("Đã đổi thành chữ: " + FIXED_MESSAGE);
    }
}

// Reset về chữ A
function resetToA() {
    FIXED_MESSAGE = "A";
    document.getElementById('newMessage').value = "A";
    alert("Đã reset về chữ A");
}