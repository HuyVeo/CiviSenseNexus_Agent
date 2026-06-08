export const mockServices = {
  processIntent: async (text: string) => {
    return new Promise<{userInput: string, aiResponse: string, intent: string}>((resolve) => {
      setTimeout(() => {
        resolve({
          userInput: "Bác muốn làm cái giấy khai sinh cho thằng cháu nội, mà bác quên mang sổ hộ khẩu rồi, có sao không cháu?",
          aiResponse: "Dạ không sao ạ. Theo quy định mới, bác không cần sổ hộ khẩu giấy nữa. Bác chỉ cần đọc mã số Căn cước công dân của ba hoặc mẹ cháu bé, cháu sẽ tra cứu hệ thống VNeID giúp bác ngay ạ.",
          intent: "birth_certificate_registration"
        })
      }, 1500)
    })
  },
  
  processOCR: async () => {
    return new Promise<any>((resolve) => {
      setTimeout(() => {
        resolve({
          idNumber: "079090012345",
          fullName: "NGUYỄN VĂN A",
          dob: "01/01/1950",
          address: "123 Đường Số 1, Phường 2, Quận 3, TP.HCM",
          isValid: true
        })
      }, 2000)
    })
  }
}
