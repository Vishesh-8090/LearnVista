// Placeholder data 
const students = [
    { id: 1, name: "Riya Mukherjee", quizzes: 12, score: 92, status: "Good" },
    { id: 2, name: "Payal Sen", quizzes: 11, score: 88, status: "Good" },
    { id: 3, name: "Aasim Khan", quizzes: 12, score: 85, status: "Good" },
    { id: 4, name: "Raj Nanda", quizzes: 10, score: 79, status: "Good" },
    { id: 5, name: "Urvarshi Rautella", quizzes: 11, score: 72, status: "Needs Help" },
    { id: 6, name: "Clara Robinhood", quizzes: 9, score: 68, status: "Needs Help" },
    { id: 7, name: "Liya Raichen", quizzes: 8, score: 65, status: "Needs Help" },
    { id: 8, name: "Mason Lee", quizzes: 7, score: 58, status: "Needs Help" },
];

const recentActivity = [
    { id: 1, student: "Riya", quiz: "Quiz 12", time: "Today, 10:45 AM" },
    { id: 2, student: "Payal", quiz: "Quiz 11", time: "Today, 9:12 AM" },
    { id: 3, student: "Aasim", quiz: "Quiz 12", time: "Yesterday, 3:15 PM" },
    { id: 4, student: "Raj", quiz: "Quiz 10", time: "Yesterday, 2:45 PM" },
];

// Populate student table
function loadStudents() {
    const tbody = document.getElementById("student-table-body");
    tbody.innerHTML = "";
    students.forEach(s => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${s.name}</td>
            <td>${s.quizzes}</td>
            <td>${s.score}%</td>
            <td class="${statusClass(s.status)}">${s.status}</td>
        `;
        tbody.appendChild(tr);
    });
}

// Return CSS class based on status
function statusClass(status) {
    if (status === "Good") return "status-good";
    if (status === "Needs Help") return "status-help";
    return "status-critical";
}

// Populate recent activity
function loadRecentActivity() {
    const ul = document.getElementById("recent-list");
    ul.innerHTML = "";
    recentActivity.forEach(activity => {
        const li = document.createElement("li");
        li.textContent = `${activity.student} completed ${activity.quiz} - ${activity.time}`;
        ul.appendChild(li);
    });
}

// Filter search
function searchStudent() {
    const input = document.getElementById("search-input").value.toLowerCase();
    const tbody = document.getElementById("student-table-body");
    tbody.innerHTML = "";
    students.filter(s => s.name.toLowerCase().includes(input)).forEach(s => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${s.name}</td>
            <td>${s.quizzes}</td>
            <td>${s.score}%</td>
            <td class="${statusClass(s.status)}">${s.status}</td>
        `;
        tbody.appendChild(tr);
    });
}

// Placeholder function for assigning new quiz
function assignQuiz() {
    alert("Assign New Quiz function triggered!");
}

// Handle upload form submission
document.getElementById("upload-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const videoUrl = document.getElementById("video-url").value;
    const notesFile = document.getElementById("notes-file").files[0];

    const videoPreview = document.getElementById("video-preview");
    const notesPreview = document.getElementById("notes-preview");

    // Clear previous previews
    videoPreview.innerHTML = "";
    notesPreview.innerHTML = "";

    if(videoUrl) {
        videoPreview.innerHTML = `<p>Video Link:</p><a href="${videoUrl}" target="_blank">${videoUrl}</a>`;
    }

    if(notesFile) {
        notesPreview.innerHTML = `<p>Uploaded File:</p>${notesFile.name}`;
    }

    alert("Content uploaded successfully! (This is a placeholder for backend integration)");
});

// i18next configuration
i18next.init({
    lng: 'en', // default language
    resources: {
        en: {
            translation: {
                mathematics_grade: "Mathematics – Grade 6",
                semester_info: "Teacher Dashboard • Spring Semester 2025",
                class_avg: "Class Average",
                quizzes_completed: "Quizzes Completed",
                student_participation: "Student Participation",
                assign_new_quiz: "+ Assign New Quiz",
                student_breakdown: "Student Breakdown",
                search_placeholder: "Search student...",
                student_name: "Student Name",
                quizzes_taken: "Quizzes Taken",
                average_score: "Average Score",
                status: "Status",
                class_insights: "Class Insights",
                struggling_area: "Struggling Area:",
                geometry: "Most students are struggling in Geometry",
                attention_needed: "Attention Needed:",
                attention_desc: "3 students haven't completed the latest quiz",
                strong_area: "Strong Area:",
                basic_algebra: "Class excels in Basic Algebra",
                recent_activity: "Recent Activity",
                topic_wise: "Topic-wise Performance",
                fractions: "Fractions",
                decimals: "Decimals",
                statistics: "Statistics",
                upload_content: "Upload Video Lectures & Notes",
                video_url: "Video URL",
                video_url_placeholder: "Paste video link here",
                notes_file: "Upload Notes (PDF, DOCX, TXT)",
                upload_button: "Upload",
                preview: "Preview"
            }
        },
        hi: {
            translation: {
                mathematics_grade: "गणित – कक्षा 7",
                semester_info: "शिक्षक डैशबोर्ड • वसंत सत्र 2023",
                class_avg: "कक्षा औसत",
                quizzes_completed: "पूरा किए गए क्विज़",
                student_participation: "छात्र सहभागिता",
                assign_new_quiz: "+ नया क्विज़ असाइन करें",
                student_breakdown: "छात्र विवरण",
                search_placeholder: "छात्र खोजें...",
                student_name: "छात्र का नाम",
                quizzes_taken: "क्विज़ लिए गए",
                average_score: "औसत स्कोर",
                status: "स्थिति",
                class_insights: "कक्षा अंतर्दृष्टि",
                struggling_area: "संघर्ष क्षेत्र:",
                geometry: "अधिकांश छात्र ज्यामिति में संघर्ष कर रहे हैं",
                attention_needed: "ध्यान आवश्यक:",
                attention_desc: "3 छात्रों ने नवीनतम क्विज़ पूरा नहीं किया है",
                strong_area: "मजबूत क्षेत्र:",
                basic_algebra: "कक्षा बेसिक बीजगणित में उत्कृष्ट है",
                recent_activity: "हाल की गतिविधि",
                topic_wise: "विषयवार प्रदर्शन",
                fractions: "भिन्न",
                decimals: "दशमलव",
                statistics: "आँकड़े",
                upload_content: "वीडियो लेक्चर और नोट्स अपलोड करें",
                video_url: "वीडियो लिंक",
                video_url_placeholder: "यहाँ वीडियो लिंक डालें",
                notes_file: "नोट्स अपलोड करें (PDF, DOCX, TXT)",
                upload_button: "अपलोड करें",
                preview: "पूर्वावलोकन"
            }
        },
            or: {
            translation: {
                mathematics_grade: "ଗଣିତ – ଶ୍ରେଣୀ ୬",
                semester_info: "ଶିକ୍ଷକ ଡ୍ୟାଶବୋର୍ଡ • ବସନ୍ତ ସତ୍ର ୨୦୨୫",
                class_avg: "ଶ୍ରେଣୀର ହାରାହାରି",
                quizzes_completed: "ସମାପ୍ତ କ୍ୱିଜ୍",
                student_participation: "ଛାତ୍ର ଅଂଶଗ୍ରହଣ",
                assign_new_quiz: "+ ନୂତନ କ୍ୱିଜ୍ ନିଯୁକ୍ତ କରନ୍ତୁ",
                student_breakdown: "ଛାତ୍ର ବିବରଣୀ",
                search_placeholder: "ଛାତ୍ର ଖୋଜନ୍ତୁ...",
                student_name: "ଛାତ୍ରଙ୍କ ନାମ",
                quizzes_taken: "କ୍ୱିଜ୍ ନିଆଯାଇଛି",
                average_score: "ହାରାହାରି ସ୍କୋର",
                status: "ସ୍ଥିତି",
                class_insights: "ଶ୍ରେଣୀ ଅନ୍ତର୍ଦୃଷ୍ଟି",
                struggling_area: "ସଂଘର୍ଷ କ୍ଷେତ୍ର:",
                geometry: "ଅଧିକାଂଶ ଛାତ୍ର ଜ୍ୟାମିତିରେ ସଂଘର୍ଷ କରୁଛନ୍ତି",
                attention_needed: "ଧ୍ୟାନ ଆବଶ୍ୟକ:",
                attention_desc: "୩ ଜଣ ଛାତ୍ର ଶେଷ କ୍ୱିଜ୍ ସମାପ୍ତ କରିନାହାନ୍ତି",
                strong_area: "ଶକ୍ତିଶାଳୀ କ୍ଷେତ୍ର:",
                basic_algebra: "ଶ୍ରେଣୀ ବେସିକ୍ ବୀଜଗଣିତରେ ଉତ୍କୃଷ୍ଟ",
                recent_activity: "ସମ୍ପ୍ରତି କାର୍ଯ୍ୟକଳାପ",
                topic_wise: "ବିଷୟ ଅନୁଯାୟୀ କାର୍ଯ୍ୟଦକ୍ଷତା",
                fractions: "ଭାଗ",
                decimals: "ଦଶମିକ",
                statistics: "ପରିସଂଖ୍ୟାନ",
                upload_content: "ଭିଡିଓ ଲେକ୍ଚର ଏବଂ ନୋଟ୍ସ ଅପଲୋଡ୍ କରନ୍ତୁ",
                video_url: "ଭିଡିଓ ଲିଙ୍କ୍",
                video_url_placeholder: "ଏଠାରେ ଭିଡିଓ ଲିଙ୍କ୍ ଦିଅନ୍ତୁ",
                notes_file: "ନୋଟ୍ସ ଅପଲୋଡ୍ କରନ୍ତୁ (PDF, DOCX, TXT)",
                upload_button: "ଅପଲୋଡ୍ କରନ୍ତୁ",
                preview: "ପୂର୍ବାବଲୋକନ"
            }
        }

    }
}, function(err, t) {
    updateContent();
});

// Update content dynamically
function updateContent() {
    document.querySelectorAll('[data-i18n]').forEach(function(elem) {
        const key = elem.getAttribute('data-i18n');
        elem.innerHTML = i18next.t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function(elem) {
        const key = elem.getAttribute('data-i18n-placeholder');
        elem.placeholder = i18next.t(key);
    });
}

// Change language dynamically
function changeLanguage(lang) {
    i18next.changeLanguage(lang, updateContent);
}

// Initial load
loadStudents();
loadRecentActivity();



// Modal elements
const modal = document.getElementById("assign-quiz-modal");
const assignBtn = document.querySelector(".assign-new-quiz"); // the button
const closeBtn = document.querySelector(".close-btn");
const assignForm = document.getElementById("assign-quiz-form");

// Open modal
assignBtn.addEventListener("click", () => {
    modal.style.display = "block";
});

// Close modal
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// Close when clicking outside the modal content
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// Handle form submission
assignForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("quiz-title").value;
    const desc = document.getElementById("quiz-desc").value;

    // Placeholder action – You can later connect it to backend
    alert(`Quiz Assigned!\nTitle: ${title}\nDescription: ${desc}`);

    // Reset and close modal
    assignForm.reset();
    modal.style.display = "none";
});
