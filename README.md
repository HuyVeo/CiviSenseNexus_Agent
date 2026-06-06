# 🏛️ CiviSenseNexus_Agent: Giao tiếp không chạm - Xử lý không giấy tờ

<div align="center">
  <img src="assets/images/banner.png" alt="CiviSense Nexus-Agent Banner" width="800">
  <br>
  <i>Ki-ốt Hành chính Đa giác quan & Hệ sinh thái Multi-Agent ứng dụng API VNPT</i>
  <br><br>
  
  [![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
  [![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?style=for-the-badge&logo=streamlit)](https://streamlit.io/)
  [![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
  [![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
</div>

---

## 💡 Về dự án

**CiviSenseNexus-Agent** là giải pháp đột phá giúp số hóa 100% quy trình dịch vụ công tại các bộ phận Một Cửa. Bằng cách kết hợp **Embodied AI** và kiến trúc **Multi-Agent LLM**, hệ thống xóa bỏ rào cản thao tác phần mềm cho người yếu thế (người già, người khuyết tật), đồng thời trở thành một trợ lý đắc lực (Co-pilot) giảm tải áp lực thẩm định hồ sơ cho cán bộ hành chính.

### ✨ Tính năng cốt lõi
- 🎙️ **Zero-touch Interaction:** Giao tiếp hỏi đáp, điền form 100% bằng giọng nói tự nhiên (Tích hợp SmartVoice STT/TTS).
- 👁️ **Nhận diện & Thấu cảm (Real-time Empathy):** Tự động định danh (eKYC/vnFace) và phân tích cảm xúc người dân qua vnSocial/SmartVision để ưu tiên luồng hỗ trợ.
- 🤖 **Multi-Agent & RAG Pipeline:** Hệ thống các đặc vụ AI độc lập (Lễ tân, Điền form, Thẩm định) kết hợp truy xuất luật định theo thời gian thực để hướng dẫn công dân chính xác.
- 🎨 **Giao diện Glassmorphism:** Thiết kế Kiosk hiện đại, sử dụng Dark theme tối ưu thị giác, tạo cảm giác thân thiện và giảm căng thẳng cho mắt.

## 🛠️ Tech Stack & Kiến trúc

* **Backend / API Core:** FastAPI
* **Frontend Kiosk UI:** Streamlit
* **AI / NLP:** Kiến trúc Multi-Agent, Retrieval-Augmented Generation (RAG)
* **VNPT API Integrations:** SmartVoice, vnFace, eKYC, SmartReader (OCR), Smartbot, vnSocial.

## 🚀 Hướng dẫn cài đặt (Local Development)

### 1. Yêu cầu hệ thống
* Python 3.9+
* Git

### 2. Cài đặt môi trường

Clone repository về máy:
```bash
git clone [https://github.com/your-org/CiviSenseNexus_Agent.git](https://github.com/your-org/CiviSenseNexus_Agent.git)
cd smartgov-agent