// Avatar.jsx
import React from "react";
import "./Avatar.css";

function Avatar({ name, imageUrl, size = 48 }) {
  // Lấy chữ cái đầu tiên của tên
  const getInitials = (fullName) => {
    if (!fullName) return "?";
    
    const names = fullName.trim().split(" ");
    if (names.length === 1) {
      return names[0].charAt(0).toUpperCase();
    }
    
    // Lấy chữ cái đầu của từ đầu tiên và từ cuối cùng
    const firstInitial = names[0].charAt(0).toUpperCase();
    const lastInitial = names[names.length - 1].charAt(0).toUpperCase();
    
    return firstInitial + lastInitial;
  };

  // Tạo màu nền dựa trên tên
  const getBackgroundColor = (fullName) => {
    const colors = [
      "#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", 
      "#98D8C8", "#F7DC6F", "#BB8FCE", "#85C1E2",
      "#F8B739", "#52B788", "#E76F51", "#2A9D8F"
    ];
    
    if (!fullName) return colors[0];
    
    // Tính hash từ tên để chọn màu
    let hash = 0;
    for (let i = 0; i < fullName.length; i++) {
      hash = fullName.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    const index = Math.abs(hash) % colors.length;
    return colors[index];
  };

  const initials = getInitials(name);
  const backgroundColor = getBackgroundColor(name);

  return (
    <div 
      className="avatar" 
      style={{ 
        width: `${size}px`, 
        height: `${size}px`,
        backgroundColor: imageUrl ? "transparent" : backgroundColor
      }}
    >
      {imageUrl ? (
        <img 
          src={imageUrl} 
          alt={name} 
          className="avatar-image"
        />
      ) : (
        <span 
          className="avatar-initials"
          style={{ fontSize: `${size * 0.4}px` }}
        >
          {initials}
        </span>
      )}
    </div>
  );
}

export default Avatar;
