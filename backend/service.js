// service.js
class StudentService {
    getStudentInfo() {
        return {
            firstName: "เมธาวี",
            lastName: "จันสม",
            studentId: "6604101372",
            faculty: "คณะวิทยาศาสตร์",
            university: "มหาวิทยาลัยแม่โจ้"
        };
    }

    getCurrentDateTime() {
        return new Date().toLocaleString('th-TH', {
            timeZone: 'Asia/Bangkok',
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    }

    getSystemInfo() {
        return {
            platform: process.platform,
            nodeVersion: process.version,
            memoryUsage: process.memoryUsage()
        };
    }
}

module.exports = StudentService;