const lessons = [
  {
    title: "Dòng code đầu tiên", description: "In thông báo và đọc kết quả trong bảng console.",
    concepts: ["console.log() hiển thị giá trị trong console.", "Văn bản (chuỗi) được đặt trong dấu nháy.", "Dòng bắt đầu bằng // là ghi chú và được JavaScript bỏ qua."],
    example: "Chương trình điểm danh có thể in lời chào khi một học sinh mở trang.",
    task: "Đổi Minh thành tên của em, sau đó chạy lại để xem lời chào.",
    code: '// Lời chào khi mở trang\nconsole.log("Xin chào, Minh!");',
    questions: [
      ['console.log("Chào lớp 7!"); hiển thị gì?', ['Chào lớp 7!', 'console.log', 'Không hiển thị gì'], 0, "Console hiển thị nội dung của chuỗi bên trong dấu nháy."],
      ["Dòng nào là ghi chú?", ['console.log("Ghi chú");', '// Ghi chú cho người đọc', 'const lop = 7;'], 1, "Hai dấu gạch chéo đánh dấu phần ghi chú đến cuối dòng."],
      ['console.log(2 + 3); in ra gì?', ['23', '2 + 3', '5'], 2, "JavaScript tính biểu thức trước khi in kết quả."]
    ]
  },
  {
    title: "Biến và kiểu dữ liệu", description: "Lưu tên, điểm số và trạng thái để dùng lại trong chương trình.",
    concepts: ["Dùng const khi tên biến luôn trỏ tới giá trị đã gán ban đầu.", "Dùng let khi cần gán giá trị mới cho biến.", 'Số 12, chuỗi "12" và giá trị đúng/sai true hoặc false là các kiểu dữ liệu khác nhau.'],
    example: "Trong trò chơi, tên người chơi giữ nguyên còn điểm thay đổi sau mỗi lượt.",
    task: "Đổi số điểm thưởng thành 25. Dự đoán tổng điểm trước khi chạy.",
    code: 'const ten = "An";\nlet diem = 10;\ndiem = diem + 5;\nconsole.log(ten, diem);',
    questions: [
      ["Khai báo nào phù hợp nếu điểm sẽ tăng?", ["const diem = 0;", "let diem = 0;", '// diem = 0'], 1, "let cho phép gán lại giá trị cho biến."],
      ['Giá trị "12" thuộc kiểu nào?', ["Boolean", "Number", "String"], 2, "Dấu nháy biến 12 thành văn bản."],
      ["let diem = 4; diem = diem + 3; Kết quả của diem là gì?", ["7", "4", "43"], 0, "Phép cộng hai số tạo ra số 7 và giá trị này được gán lại."]
    ]
  },
  {
    title: "Điều kiện if / else", description: "Cho chương trình quyết định theo một điều kiện đúng hoặc sai.",
    concepts: ["Khối if chạy khi điều kiện đúng.", "Khối else chạy trong trường hợp còn lại.", "Toán tử >= kiểm tra lớn hơn hoặc bằng. Toán tử === so sánh cả kiểu lẫn giá trị."],
    example: "Trò chơi mở vòng tiếp theo khi người chơi đạt ít nhất 10 điểm.",
    task: "Thử đặt diem lần lượt bằng 9, 10 và 11. So sánh kết quả ở mốc 10.",
    code: 'const diem = 9;\nif (diem >= 10) {\n  console.log("Mở vòng tiếp theo!");\n} else {\n  console.log("Thử lại nhé!");\n}',
    questions: [
      ["Với điều kiện diem >= 10, khi diem bằng 10 thì sao?", ["Điều kiện đúng", "Điều kiện sai", "Báo lỗi"], 0, ">= bao gồm cả trường hợp bằng."],
      ["Khối else chạy khi nào?", ["Luôn chạy", "Khi điều kiện if sai", "Khi if chạy xong"], 1, "else xử lý trường hợp điều kiện if sai."],
      ['Kết quả của 10 === "10" là gì?', ["true", "10", "false"], 2, "10 là số còn giá trị trong dấu nháy là chuỗi."]
    ]
  },
  {
    title: "Vòng lặp for", description: "Lặp lại một thao tác và theo dõi số lần chạy.",
    concepts: ["Phần đầu của for tạo biến đếm.", "Điều kiện được kiểm tra trước mỗi lượt.", "Sau mỗi lượt, buoc++ tăng buoc thêm 1."],
    example: "Đồng hồ tập luyện in số lần hoàn thành từ 1 đến 5.",
    task: "Sửa vòng lặp để chỉ in các số 2, 4, 6, 8, 10.",
    code: 'for (let buoc = 1; buoc <= 5; buoc++) {\n  console.log("Lần", buoc);\n}',
    questions: [
      ["for (let i = 1; i <= 3; i++) chạy bao nhiêu lượt?", ["2", "3", "4"], 1, "i lần lượt bằng 1, 2, 3. Đến 4 thì điều kiện sai."],
      ["Biểu thức nào tăng i thêm 2?", ["i++", "i = 2", "i += 2"], 2, "i += 2 tương đương i = i + 2."],
      ["for (let i = 0; i < 3; i++) in i ở mỗi lượt. Số cuối cùng là gì?", ["2", "3", "4"], 0, "Điều kiện i < 3 dừng vòng lặp trước lượt i bằng 3."]
    ]
  },
  {
    title: "Mảng và danh sách", description: "Lưu nhiều giá trị trong một biến và lấy từng phần tử theo vị trí.",
    concepts: ["Dùng dấu ngoặc vuông để tạo mảng.", "Chỉ số phần tử bắt đầu từ 0.", "length trả về số phần tử. push() thêm một phần tử vào cuối mảng."],
    example: "Ứng dụng bài tập lưu danh sách các môn học cần ôn.",
    task: "Thêm môn Tin học vào cuối mảng rồi in phần tử vừa thêm.",
    code: 'const monHoc = ["Toán", "Anh", "Văn"];\nconsole.log("Môn đầu tiên:", monHoc[0]);\nconsole.log("Số môn:", monHoc.length);',
    questions: [
      ['["Toán", "Anh", "Văn"][1] trả về gì?', ["Toán", "Anh", "Văn"], 1, "Chỉ số 1 trỏ đến phần tử thứ hai."],
      ["Mảng có 4 phần tử thì chỉ số cuối là bao nhiêu?", ["4", "5", "3"], 2, "Chỉ số cuối bằng length − 1."],
      ["Phương thức nào thêm phần tử vào cuối mảng?", ["push()", "length()", "console.log()"], 0, "push() thêm phần tử mới sau phần tử cuối cùng."]
    ]
  },
  {
    title: "Hàm và giá trị trả về", description: "Đóng gói một thao tác để gọi lại với nhiều dữ liệu khác nhau.",
    concepts: ["Khai báo hàm đặt tên cho một nhóm lệnh.", "Tham số nhận dữ liệu đưa vào khi gọi hàm.", "return kết thúc hàm và trả kết quả về nơi gọi."],
    example: "Một quầy đồ ăn dùng cùng cách tính tổng tiền cho nhiều đơn hàng khác nhau.",
    task: "Gọi hàm để tính tổng tiền của 4 món, mỗi món 12.000 đồng.",
    code: 'function tinhTien(soLuong, donGia) {\n  return soLuong * donGia;\n}\nconsole.log(tinhTien(3, 10000));',
    questions: [
      ["tinhTien(3, 10000) trả về gì?", ["10003", "30000", "3"], 1, "Hàm nhân số lượng 3 với đơn giá 10000."],
      ["Từ khóa nào trả kết quả của hàm?", ["function", "const", "return"], 2, "return gửi giá trị của biểu thức về nơi gọi hàm."],
      ["Với tinhTien(2, 15000), tham số donGia nhận giá trị nào?", ["15000", "2", "30000"], 0, "donGia là tham số thứ hai nên nhận đối số thứ hai."]
    ]
  }
];

const visualLessons = [
  {
    caption: "Lệnh console.log() nhận một chuỗi và in chuỗi đó vào console.",
    flow: [["⌨", "Lệnh JavaScript", 'console.log("Xin chào, Minh!");'], ["▣", "Bảng console", "Xin chào, Minh!"]],
    center: "Dòng code đầu tiên",
    branches: [["Chuỗi", '"Xin chào"', "Văn bản nằm trong dấu nháy."], ["In kết quả", 'console.log("Xin chào")', "Hiển thị nội dung trong console."], ["Ghi chú", "// Lời chào", "JavaScript bỏ qua phần ghi chú."]]
  },
  {
    caption: "Biến diem bắt đầu từ 10. Cộng thêm 5 rồi gán lại thì giá trị mới là 15.",
    flow: [["◈", "Điểm ban đầu", "diem = 10"], ["＋", "Cộng điểm thưởng", "diem = diem + 5"], ["★", "Điểm mới", "diem = 15"]],
    center: "Biến và kiểu dữ liệu",
    branches: [["Giữ nguyên giá trị gán", 'const ten = "An"', "Dùng const khi không gán lại biến."], ["Thay đổi giá trị", "let diem = 10", "Dùng let khi cần cập nhật điểm."], ["Kiểu dữ liệu", '12 · "12" · true', "Ví dụ về số, chuỗi và giá trị đúng/sai."]]
  },
  {
    caption: "Chỉ một nhánh chạy. Điểm bằng 10 đã đủ điều kiện mở vòng tiếp theo.",
    flow: [["◇", "Kiểm tra điểm", "diem >= 10"], ["✓", "Đúng · if", "10 điểm → Mở vòng tiếp theo"], ["↻", "Sai · else", "9 điểm → Thử lại"]],
    layout: "split",
    center: "Điều kiện if / else",
    branches: [["Điều kiện", "diem >= 10", "Biểu thức kiểm tra cho ra true hoặc false."], ["Nhánh đúng", "if (diem >= 10)", "Mở vòng tiếp theo."], ["Nhánh sai", "else", "In lời nhắc thử lại."]]
  },
  {
    caption: "Mỗi khi in xong, buoc tăng thêm 1. Khi buoc bằng 6, điều kiện sai và chương trình dừng lặp.",
    flow: [["◷", "Khởi tạo", "buoc = 1"], ["⟳", "In từng lượt", "1 → 2 → 3 → 4 → 5"], ["■", "Dừng", "6 <= 5 là sai"]],
    center: "Vòng lặp for",
    branches: [["Khởi tạo", "let buoc = 1", "Chọn giá trị bắt đầu của biến đếm."], ["Kiểm tra", "buoc <= 5", "Kiểm tra điều kiện trước mỗi lượt."], ["Cập nhật", "buoc++", "Tăng thêm 1 trước lần kiểm tra tiếp theo."]]
  },
  {
    caption: "Danh sách có 3 môn. Chỉ số 0 lấy môn đầu tiên, còn length trả về 3.",
    flow: [["0", "Phần tử đầu", "Toán"], ["1", "Phần tử thứ hai", "Anh"], ["2", "Phần tử thứ ba", "Văn"]],
    layout: "array",
    center: "Mảng và danh sách",
    branches: [["Tạo mảng", '["Toán", "Anh", "Văn"]', "Đặt các phần tử trong ngoặc vuông."], ["Lấy phần tử", "monHoc[0]", "Bắt đầu đếm chỉ số từ 0."], ["Đếm và thêm", "length · push()", "length đếm số phần tử, push() thêm vào cuối."]]
  },
  {
    caption: "Hàm nhận số lượng và đơn giá, sau đó trả tổng tiền về nơi gọi hàm.",
    flow: [["▤", "Dữ liệu đưa vào", "3 món × 10.000 đ"], ["ƒ", "Hàm tính tiền", "tinhTien(3, 10000)"], ["₫", "Giá trị trả về", "30.000 đ"]],
    center: "Hàm và giá trị trả về",
    branches: [["Khai báo", "function tinhTien(…)", "Đặt tên cho một nhóm lệnh có thể dùng lại."], ["Tham số", "soLuong, donGia", "Nhận các giá trị đưa vào khi gọi hàm."], ["Trả kết quả", "return soLuong * donGia", "Gửi tổng tiền về nơi gọi hàm."]]
  }
];

function escapeHtml(value) {
  return value.replace(/[&<>]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[character]);
}

function renderLessonVisuals(visual) {
  const steps = visual.flow.map(([symbol, label, value]) => `
    <li><span class="visual-symbol" aria-hidden="true">${symbol}</span><strong>${label}</strong><code>${escapeHtml(value)}</code></li>`).join("");
  const branches = visual.branches.map(([label, value, explanation]) => `
    <li><strong>${label}</strong><code>${escapeHtml(value)}</code><span>${explanation}</span></li>`).join("");
  return `
    <section class="lesson-visual" aria-labelledby="visual-heading">
      <h3 id="visual-heading">Hình minh họa</h3>
      <figure>
        <ol class="visual-flow ${visual.layout ?? "sequence"}">${steps}</ol>
        <figcaption>${visual.caption}</figcaption>
      </figure>
    </section>
    <section class="lesson-visual" aria-labelledby="map-heading">
      <h3 id="map-heading">Sơ đồ tư duy</h3>
      <div class="mindmap">
        <div class="mindmap-root">${visual.center}</div>
        <ul class="mindmap-branches">${branches}</ul>
      </div>
    </section>`;
}

const $ = id => document.getElementById(id);
const panel = $("panel");
let saved = {};
try { saved = JSON.parse(localStorage.getItem("code-khoi-dong") || "{}") || {}; } catch {}
const tabs = ["knowledge", "practice", "review", "quiz"];
const drafts = saved.drafts && typeof saved.drafts === "object" ? saved.drafts : {};
const lessonStates = saved.lessonStates && typeof saved.lessonStates === "object" ? saved.lessonStates : {};

function emptyQuiz() {
  return { index: 0, score: 0, answer: null };
}

function readLessonState(index) {
  const stored = lessonStates[index];
  const quizState = stored?.quiz;
  const questions = lessons[index].questions;
  const validQuiz = Number.isInteger(quizState?.index)
    && quizState.index >= 0 && quizState.index <= questions.length
    && Number.isInteger(quizState.score) && quizState.score >= 0
    && quizState.score <= quizState.index + (quizState.answer !== null ? 1 : 0)
    && (quizState.answer === null || (Number.isInteger(quizState.answer) && !!questions[quizState.index]?.[1][quizState.answer]));
  return {
    tab: tabs.includes(stored?.tab) ? stored.tab : "knowledge",
    quiz: validQuiz ? quizState : emptyQuiz(),
  };
}

let active = Number.isInteger(saved.active) && lessons[saved.active] ? saved.active : 0;
const best = saved.best && typeof saved.best === "object" ? saved.best : {};
let { tab, quiz } = readLessonState(active);
let stopRun = () => {};

function save() {
  lessonStates[active] = { tab, quiz };
  try { localStorage.setItem("code-khoi-dong", JSON.stringify({ active, best, drafts, lessonStates })); } catch {}
}

function renderNavigation() {
  const count = lessons.filter((lesson, index) => best[index] === lesson.questions.length).length;
  $("progress").value = count;
  $("progress-label").textContent = count + "/" + lessons.length + " bài đạt điểm tối đa";
  $("lessons").innerHTML = lessons.map((lesson, index) => `<button class="lesson-link" data-lesson="${index}" aria-current="${index === active}"><span>${best[index] === lesson.questions.length ? "✓" : String(index + 1).padStart(2, "0")}</span>${lesson.title}</button>`).join("");
}

function render() {
  stopRun();
  const lesson = lessons[active];
  $("lesson-num").textContent = "BÀI " + (active + 1) + " / " + lessons.length;
  $("lesson-title").textContent = lesson.title;
  $("lesson-description").textContent = lesson.description;
  document.querySelectorAll("[data-tab]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.tab === tab)));
  if (tab === "knowledge") {
    panel.innerHTML = `<h3>Tóm tắt kiến thức</h3><ul class="concepts">${lesson.concepts.map(item => `<li>${item}</li>`).join("")}</ul><div class="example"><strong>Ví dụ thực tế</strong><p>${lesson.example}</p></div>${renderLessonVisuals(visualLessons[active])}<div class="actions"><button class="primary" data-tab="practice">Thử chạy ví dụ</button></div>`;
  } else if (tab === "practice") {
    panel.innerHTML = `<h3>Thử sửa và chạy code</h3><p>${lesson.task}</p><label for="editor">Mã JavaScript</label><textarea id="editor" rows="8" spellcheck="false" autocapitalize="off"></textarea><div class="actions"><button class="primary" id="run">Chạy code</button><button class="secondary" id="reset-code">Khôi phục mẫu</button><button class="secondary" id="help-code">✦ Xin gợi ý</button></div><pre id="output" aria-live="polite">Kết quả sẽ hiển thị ở đây.</pre>`;
    $("editor").value = typeof drafts[active] === "string" ? drafts[active] : lesson.code;
    $("editor").oninput = event => {
      drafts[active] = event.target.value;
      save();
    };
    $("run").onclick = runCode;
    $("reset-code").onclick = () => {
      stopRun();
      $("editor").value = lesson.code;
      delete drafts[active];
      save();
      $("output").textContent = "Đã khôi phục mã mẫu.";
    };
    $("help-code").onclick = () => showAI("Gợi ý bài thực hành");
  } else if (tab === "review") {
    panel.innerHTML = `<h3>Câu hỏi ôn tập</h3><p class="sub">Tự trả lời trước rồi mở từng câu để xem giải thích. Quiz dùng cùng các khái niệm với câu hỏi riêng.</p>${lesson.concepts.map((concept, index) => `<details><summary>${reviewQuestions[active][index]}</summary><p>${concept}</p></details>`).join("")}<div class="actions"><button class="primary" data-tab="quiz">Làm quiz</button></div>`;
  } else {
    renderQuiz();
  }
}

const reviewQuestions = [
  ["Em dùng lệnh nào để xem kết quả?", "Viết văn bản trong code thế nào?", "Làm sao thêm ghi chú vào code?"],
  ["Khi nào em dùng const?", "Khi nào em dùng let?", "Số, chuỗi và đúng/sai khác nhau thế nào?"],
  ["Khi nào chương trình chạy khối if?", "Khi nào khối else được chạy?", "Hai toán tử >= và === kiểm tra gì?"],
  ["Biến đếm được tạo ở đâu?", "Khi nào chương trình kiểm tra điều kiện?", "buoc++ có nghĩa là gì?"],
  ["Làm sao tạo một mảng?", "Phần tử đầu tiên có chỉ số bao nhiêu?", "Làm sao đếm phần tử và thêm phần tử?"],
  ["Vì sao lại khai báo một hàm?", "Tham số lấy dữ liệu từ đâu?", "return có tác dụng gì?"]
];

function renderQuiz() {
  const questions = lessons[active].questions;
  if (quiz.index === questions.length) {
    const perfect = quiz.score === questions.length;
    panel.innerHTML = `<h3>Kết quả quiz</h3><p><strong>${quiz.score}/${questions.length} câu đúng</strong></p><p>${perfect ? "Hoàn thành bài học!" : "Em có thể ôn lại và thử thêm một lượt."}</p><div class="actions"><button class="secondary" id="retry">Làm lại quiz</button>${active + 1 < lessons.length ? '<button class="primary" id="next-lesson">Học bài tiếp theo</button>' : ""}</div>`;
    $("retry").onclick = () => { quiz = emptyQuiz(); save(); renderQuiz(); panel.querySelector("input").focus(); };
    if ($("next-lesson")) $("next-lesson").onclick = () => selectLesson(active + 1, true);
    return;
  }
  const [question, options, answer, explanation] = questions[quiz.index];
  const checked = quiz.answer !== null;
  panel.innerHTML = `<p class="sub">Câu ${quiz.index + 1}/${questions.length} · Đúng ${quiz.score} câu</p><form id="quiz-form"><fieldset ${checked ? "disabled" : ""}><legend>${question.replace(/</g, "&lt;")}</legend>${options.map((option, index) => `<label class="option"><input type="radio" name="answer" value="${index}" required ${quiz.answer === index ? "checked" : ""}> ${option}</label>`).join("")}</fieldset>${checked ? `<div class="feedback ${quiz.answer === answer ? "correct" : "incorrect"}" role="status" tabindex="-1"><strong>${quiz.answer === answer ? "Chính xác!" : "Đáp án đúng: " + options[answer]}</strong> ${explanation}</div>` : ""}<div class="actions"><button class="primary" type="${checked ? "button" : "submit"}" id="quiz-action">${checked ? (quiz.index + 1 === questions.length ? "Xem kết quả" : "Câu tiếp theo") : "Kiểm tra đáp án"}</button></div></form>`;
  $("quiz-form").onsubmit = event => {
    event.preventDefault();
    if (checked) return;
    quiz.answer = Number(new FormData(event.target).get("answer"));
    if (quiz.answer === answer) quiz.score++;
    save();
    renderQuiz();
    panel.querySelector(".feedback").focus();
  };
  if (checked) $("quiz-action").onclick = () => {
    quiz.index++;
    quiz.answer = null;
    if (quiz.index === questions.length) {
      best[active] = Math.max(best[active] || 0, quiz.score);
      renderNavigation();
    }
    save();
    renderQuiz();
    panel.querySelector("input, button").focus();
  };
}

function selectLesson(index, scroll) {
  active = index;
  ({ tab, quiz } = readLessonState(index));
  save();
  renderNavigation();
  render();
  if (scroll) {
    $("lesson-title").tabIndex = -1;
    $("lesson-title").focus({ preventScroll: true });
    $("lesson").scrollIntoView({ block: "start" });
  }
}

function runCode() {
  stopRun();
  const output = $("output");
  const token = Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-");
  const frame = document.createElement("iframe");
  frame.hidden = true;
  frame.sandbox = "allow-scripts";
  const workerSource = `self.onmessage = ({data}) => {
    const lines = [];
    const write = (...args) => {
      if (lines.length >= 80) return;
      lines.push(args.map(value => {
        try { return (typeof value === "string" ? value : JSON.stringify(value) ?? String(value)).slice(0, 300); }
        catch { return String(value).slice(0, 300); }
      }).join(" ").slice(0, 1200));
    };
    const logger = {log: write, info: write, warn: write, error: write};
    try { new Function("console", data)(logger); }
    catch (error) { write("Lỗi: " + error.message); }
    self.postMessage(lines);
  };`;
  const frameScript = `addEventListener("message", ({source, data}) => {
    if (source !== parent || data.token !== ${JSON.stringify(token)}) return;
    const url = URL.createObjectURL(new Blob([${JSON.stringify(workerSource)}], {type: "text/javascript"}));
    const worker = new Worker(url);
    worker.onmessage = event => parent.postMessage({token: data.token, lines: event.data}, "*");
    worker.onerror = () => parent.postMessage({token: data.token, lines: ["Không thể chạy mã trong trình duyệt này."]}, "*");
    worker.postMessage(data.code);
  }, {once:true});`;
  frame.srcdoc = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; worker-src blob:; connect-src 'none'"><script>${frameScript}</script>`;
  output.textContent = "Đang chạy…";
  const code = $("editor").value;
  frame.onload = () => frame.contentWindow.postMessage({ token, code }, "*");
  const receive = event => {
    if (event.source !== frame.contentWindow || event.data?.token !== token || !Array.isArray(event.data.lines)) return;
    output.textContent = event.data.lines.join("\n") || "Chương trình đã chạy. Dùng console.log() để in kết quả.";
    stopRun();
  };
  addEventListener("message", receive);
  const timer = setTimeout(() => {
    output.textContent = "Đã dừng sau 3 giây. Hãy kiểm tra xem vòng lặp có kết thúc không.";
    stopRun();
  }, 3000);
  stopRun = () => { clearTimeout(timer); removeEventListener("message", receive); frame.remove(); stopRun = () => {}; };
  document.body.append(frame);
}

const promptTypes = ["Giải thích dễ hiểu", "Gợi ý bài thực hành", "Tạo câu hỏi mới"];
function showAI(type = promptTypes[0]) {
  const lesson = lessons[active];
  const instructions = {
    "Giải thích dễ hiểu": "Giải thích bằng một ví dụ đời thường, sau đó hỏi tôi một câu để kiểm tra hiểu bài.",
    "Gợi ý bài thực hành": "Bài tập: " + lesson.task + "\nMã đang thử:\n" + (drafts[active] ?? lesson.code) + "\nCho tôi một gợi ý nhỏ trước và đợi tôi thử.",
    "Tạo câu hỏi mới": "Tạo 3 câu trắc nghiệm mới về bài này. Hỏi từng câu và giải thích sau khi tôi chọn."
  };
  $("prompt").value = "Bạn là gia sư JavaScript cho học sinh THCS mới bắt đầu. Tôi đang học bài “" + lesson.title + "”. Hãy trả lời bằng tiếng Việt. " + instructions[type];
  $("copy-status").textContent = "";
  $("chat").href = "https://gemini.google.com/app";
  if (!$("ai").open) $("ai").showModal();
}
$("suggestions").innerHTML = promptTypes.map(type => `<button class="secondary" type="button">${type}</button>`).join("");
$("suggestions").querySelectorAll("button").forEach(button => button.onclick = () => showAI(button.textContent));
$("open-ai").onclick = () => showAI();
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("prompt").value);
    $("copy-status").textContent = "Đã sao chép. Mở Gemini rồi dán câu hỏi.";
  } catch {
    $("prompt").select();
    $("copy-status").textContent = "Hãy sao chép phần đã chọn rồi dán vào Gemini.";
  }
};
$("lessons").onclick = event => {
  const button = event.target.closest("[data-lesson]");
  if (button) selectLesson(Number(button.dataset.lesson), true);
};
$("lesson").addEventListener("click", event => {
  const button = event.target.closest("[data-tab]");
  if (!button || tab === button.dataset.tab) return;
  tab = button.dataset.tab;
  save();
  render();
  if (!button.isConnected) document.querySelector('.tabs [data-tab="' + tab + '"]').focus();
});
$("start").textContent = Object.keys(lessonStates).length ? "Học tiếp" : "Bắt đầu học";
$("start").addEventListener("click", event => {
  event.preventDefault();
  selectLesson(active, true);
});
renderNavigation();
render();
