/* Digital Solutions Academy — Stage 4 staff dashboard.
   Load after academy-learning.js. Uses the existing Supabase browser client. */
(function () {
  if (typeof academyAuthClient === "undefined" || typeof academyEscape !== "function") {
    console.error("Academy admin dashboard: Supabase client is unavailable.");
    return;
  }

  const previousStudentAccount = window.showStudentAccount;
  const esc = academyEscape;
  const app = () => document.getElementById("app");

  window.showStudentAccount = async function (user) {
    closeModal();
    const { data: profile, error } = await academyAuthClient.from("profiles")
      .select("full_name, role").eq("id", user.id).single();
    if (error) {
      app().innerHTML = '<main style="max-width:760px;margin:3rem auto;padding:1.5rem;background:#fff;border-radius:14px;"><h2>Account access check failed</h2><p>' + esc(error.message) + '</p></main>';
      return;
    }
    const role = profile?.role || "student";
    if (role === "admin" || role === "instructor") {
      await renderStaffDashboard(user, profile.full_name || user.user_metadata?.full_name || "Staff", role);
      return;
    }
    if (typeof previousStudentAccount === "function") return previousStudentAccount(user);
    app().innerHTML = '<main style="padding:2rem;">Student portal is unavailable. Please refresh.</main>';
  };

  async function renderStaffDashboard(user, name, role, notice = "") {
    app().innerHTML = `
      <main style="width:min(1180px,calc(100% - 2rem));margin:2rem auto 4rem;">
        <section class="portal-card" style="padding:clamp(1rem,3vw,2rem);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;">
            <div><span class="badge badge-green">${role.toUpperCase()} WORKSPACE</span>
              <h1 style="color:#0B132B;margin:.7rem 0 .2rem;">Welcome, ${esc(name)}</h1>
              <p style="color:#64748B;margin:0;">${esc(user.email)} · Academy staff</p></div>
            <button id="academy-staff-signout" class="btn btn-navy">Sign out</button>
          </div>
          ${notice ? `<div role="status" style="margin:1rem 0;padding:.8rem;border-radius:9px;background:#DCFCE7;color:#166534;">${esc(notice)}</div>` : ""}
          <div id="academy-staff-stats" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.8rem;margin:1.5rem 0;"></div>
          <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin:1.2rem 0;">
            <button class="btn btn-green" data-staff-tab="courses">My courses</button>
            <button class="btn btn-outline" data-staff-tab="students">Students</button>
            <button class="btn btn-outline" data-staff-tab="grading">Project grading</button>
            ${role === "admin" ? '<button class="btn btn-outline" data-staff-tab="instructors">Instructors</button><button class="btn btn-outline" data-staff-tab="create">Create course</button><button class="btn btn-outline" data-staff-tab="sandbox">Sandbox payment test</button>' : ''}
          </div>
          <div id="academy-staff-panel"><p style="color:#64748B;">Loading academy records…</p></div>
        </section>
      </main>`;

    document.getElementById("academy-staff-signout").addEventListener("click", async () => {
      const { error: signoutError } = await academyAuthClient.auth.signOut();
      if (signoutError) { alert(signoutError.message); return; }
      state.view = "landing";
      render();
    });

    const [courses, enrollments, lessons] = await Promise.all([
      academyAuthClient.from("courses").select("id,title,slug,description,status,created_at").order("created_at", { ascending: false }),
      academyAuthClient.from("enrollments").select("id,course_id,student_id,status,enrolled_at"),
      academyAuthClient.from("lessons").select("id,is_published")
    ]);
    const loadError = courses.error || enrollments.error || lessons.error;
    if (loadError) {
      document.getElementById("academy-staff-panel").innerHTML = '<p style="color:#991B1B;">Could not load dashboard data: ' + esc(loadError.message) + '</p>';
      return;
    }
    const courseRows = courses.data || [];
    const enrollmentRows = enrollments.data || [];
    const lessonRows = lessons.data || [];
    document.getElementById("academy-staff-stats").innerHTML = [
      ["Courses", courseRows.length],
      ["Student enrolments", enrollmentRows.length],
      ["Published lessons", lessonRows.filter(x => x.is_published).length],
      ["Active enrolments", enrollmentRows.filter(x => x.status === "active").length]
    ].map(([label, value]) => `<div style="padding:1rem;border:1px solid #E2E8F0;border-radius:11px;background:#F8FAFC;"><div style="font-size:.78rem;color:#64748B;">${label}</div><strong style="display:block;font-size:1.7rem;color:#0B132B;margin-top:.25rem;">${value}</strong></div>`).join("");

    const panel = document.getElementById("academy-staff-panel");
    const tabs = document.querySelectorAll("[data-staff-tab]");
    tabs.forEach(button => button.addEventListener("click", () => {
      tabs.forEach(b => b.className = b === button ? "btn btn-green" : "btn btn-outline");
      if (button.dataset.staffTab === "courses") showCourses();
      if (button.dataset.staffTab === "students") showStudents();
      if (button.dataset.staffTab === "grading") showProjectGrading();
      if (button.dataset.staffTab === "instructors" && role === "admin") showInstructors();
      if (button.dataset.staffTab === "create" && role === "admin") showCreateCourse();
      if (button.dataset.staffTab === "sandbox" && role === "admin") showSandboxTest();
    }));

    async function showSandboxTest() {
      panel.innerHTML = `
        <h2 style="color:#0B132B;">Monnify Sandbox payment test</h2>
        <p style="color:#475569;line-height:1.6;">Admin-only test for the draft Freelancing &amp; Digital Business Mastery course. This uses the saved Sandbox configuration and must not enrol a student.</p>
        <p style="font-size:.9rem;color:#64748B;">Test course price: ₦7,500. The course stays in draft and is not opened to students.</p>
        <button id="academy-create-sandbox-checkout" class="btn btn-green" type="button">Create Sandbox checkout</button>
        <div id="academy-sandbox-status" role="status" style="margin-top:1rem;"></div>`;
      const status = document.getElementById("academy-sandbox-status");
      const pendingReference = sessionStorage.getItem("academy_sandbox_test_reference");
      if (pendingReference) renderVerifyControl(pendingReference);

      function renderVerifyControl(reference) {
        const savedCheckoutUrl = sessionStorage.getItem("academy_sandbox_test_checkout_url");
        status.innerHTML = (savedCheckoutUrl ? '<p><a class="btn btn-green" href="' + esc(savedCheckoutUrl) + '" target="_blank" rel="noopener">Open Monnify Sandbox checkout</a></p>' : '') + '<p style="color:#475569;">Pending Sandbox test reference: <strong>' + esc(reference) + '</strong></p><button id="academy-verify-sandbox-payment" class="btn btn-outline" type="button">Verify Sandbox test payment</button><p id="academy-sandbox-verify-result" role="status"></p>';
        document.getElementById("academy-verify-sandbox-payment").addEventListener("click", async event => {
          const button = event.currentTarget;
          const result = document.getElementById("academy-sandbox-verify-result");
          button.disabled = true;
          result.textContent = "Checking the transaction with Monnify Sandbox…";
          const { data, error } = await academyAuthClient.functions.invoke("monnify-payment", {
            body: { action: "verify_payment", paymentReference: reference }
          });
          if (error) {
            result.textContent = "Verification could not be completed: " + error.message;
            button.disabled = false;
            return;
          }
          if (data?.paid && data?.sandboxTest === true && data?.enrollmentGranted === false) {
            result.textContent = "Sandbox payment verified. No course enrolment was granted.";
            result.style.color = "#166534";
            sessionStorage.removeItem("academy_sandbox_test_reference");
            button.textContent = "Verified";
            return;
          }
          result.textContent = data?.paid ? "Payment response received; the test marker needs review." : "Monnify has not confirmed payment yet. You can try verification again.";
          button.disabled = false;
        });
      }

      document.getElementById("academy-create-sandbox-checkout").addEventListener("click", async event => {
        const button = event.currentTarget;
        button.disabled = true;
        status.textContent = "Creating a secure Sandbox checkout…";
        const { data, error } = await academyAuthClient.functions.invoke("monnify-payment", {
          body: { action: "create_sandbox_test_checkout" }
        });
        if (error || !data?.checkoutUrl || !data?.paymentReference || !data?.sandboxTest) {
          status.textContent = "Sandbox checkout was not created: " + (error?.message || data?.error || "Unexpected response.");
          button.disabled = false;
          return;
        }
        sessionStorage.setItem("academy_sandbox_test_reference", data.paymentReference);
        sessionStorage.setItem("academy_sandbox_test_checkout_url", data.checkoutUrl);
        status.innerHTML = '<p style="color:#166534;">Sandbox checkout created. No enrolment has been granted.</p>';
        renderVerifyControl(data.paymentReference);
        button.disabled = false;
      });
    }

    async function showProjectGrading() {
      panel.innerHTML = '<h2 style="color:#0B132B;">Final project grading</h2><p style="color:#64748B;">Review student website submissions for courses assigned to you.</p><div id="academy-project-review-list">Loading submissions…</div>';
      const target = document.getElementById("academy-project-review-list");
      const { data: submissions, error } = await academyAuthClient.from("course_project_submissions")
        .select("id,course_id,student_id,project_title,project_url,submission_notes,status,score,feedback,submitted_at")
        .order("submitted_at", { ascending: false });
      if (error) { target.innerHTML = '<p style="color:#991B1B;">Could not load submissions: ' + esc(error.message) + '</p>'; return; }
      if (!submissions?.length) { target.innerHTML = '<p>No project submissions yet.</p>'; return; }
      const studentIds = [...new Set(submissions.map(x => x.student_id))];
      const courseIds = [...new Set(submissions.map(x => x.course_id))];
      const [profiles, courses] = await Promise.all([
        academyAuthClient.from("profiles").select("id,full_name").in("id", studentIds),
        academyAuthClient.from("courses").select("id,title").in("id", courseIds)
      ]);
      const names = new Map((profiles.data || []).map(x => [x.id, x.full_name]));
      const titles = new Map((courses.data || []).map(x => [x.id, x.title]));
      target.innerHTML = submissions.map(row => '<article style="border:1px solid #E2E8F0;border-radius:11px;padding:1rem;margin:.8rem 0;background:#fff;">' +
        '<div style="display:flex;justify-content:space-between;gap:.6rem;flex-wrap:wrap;"><strong style="color:#0B132B;">' + esc(row.project_title) + '</strong><span class="badge badge-gold">' + esc(row.status) + '</span></div>' +
        '<p style="font-size:.82rem;color:#64748B;">' + esc(names.get(row.student_id) || "Student") + ' · ' + esc(titles.get(row.course_id) || "Course") + '</p>' +
        (row.project_url ? '<p><a href="' + esc(row.project_url) + '" target="_blank" rel="noopener">Open student website</a></p>' : '') +
        '<p style="white-space:pre-wrap;color:#334155;font-size:.9rem;">' + esc(row.submission_notes) + '</p>' +
        '<form data-grade-submission="' + esc(row.id) + '" style="display:grid;gap:.6rem;">' +
        '<label style="font-size:.85rem;font-weight:650;">Final score (0–100)<input class="form-input" name="score" type="number" min="0" max="100" step="1" required value="' + (row.score ?? '') + '"></label>' +
        '<label style="font-size:.85rem;font-weight:650;">Instructor feedback<textarea class="form-input" name="feedback" rows="3" required>' + esc(row.feedback || '') + '</textarea></label>' +
        '<button class="btn btn-green" type="submit">Save grade and feedback</button><span role="status" style="font-size:.82rem;"></span></form></article>').join("");
      target.querySelectorAll("[data-grade-submission]").forEach(form => form.addEventListener("submit", async event => {
        event.preventDefault();
        const fd = new FormData(form), score = Number(fd.get("score")), feedback = String(fd.get("feedback") || "").trim();
        const button = form.querySelector("button"), status = form.querySelector('[role="status"]');
        if (!Number.isInteger(score) || score < 0 || score > 100 || !feedback) { status.textContent = "Enter a whole-number score from 0 to 100 and feedback."; return; }
        button.disabled = true;
        const { error: saveError } = await academyAuthClient.from("course_project_submissions").update({
          score, feedback, status: "graded", reviewed_by: user.id, reviewed_at: new Date().toISOString()
        }).eq("id", form.dataset.gradeSubmission);
        if (saveError) { status.textContent = "Could not save: " + saveError.message; button.disabled = false; return; }
        status.textContent = "Grade and feedback saved."; status.style.color = "#166534"; button.textContent = "Saved";
      }));
    }

    function showCourses() {
      panel.innerHTML = '<h2 style="color:#0B132B;">Course management</h2>' +
        (courseRows.length ? courseRows.map(course => {
          const count = enrollmentRows.filter(e => e.course_id === course.id).length;
          return `<article style="border:1px solid #E2E8F0;border-radius:11px;padding:1rem;margin:.8rem 0;background:#fff;">
            <div style="display:flex;justify-content:space-between;gap:.8rem;flex-wrap:wrap;align-items:center;">
              <div><strong style="color:#0B132B;">${esc(course.title)}</strong><div style="font-size:.8rem;color:#64748B;margin-top:.25rem;">${count} enrolment(s) · ${esc(course.status)}</div></div>
              <button class="btn btn-outline" data-manage-course="${esc(course.id)}">Manage lessons</button>
            </div><p style="font-size:.86rem;color:#475569;line-height:1.55;">${esc(course.description || "No description")}</p></article>`;
        }).join("") : '<p>No courses found.</p>');
      panel.querySelectorAll("[data-manage-course]").forEach(button => button.addEventListener("click", () => showCourseDetail(button.dataset.manageCourse)));
    }

    async function showCourseDetail(courseId) {
      const course = courseRows.find(c => c.id === courseId);
      panel.innerHTML = `<button class="btn btn-outline" id="academy-back-courses">← Courses</button><h2 style="color:#0B132B;">${esc(course?.title || "Course")}</h2><div id="academy-course-editor">Loading modules…</div>`;
      document.getElementById("academy-back-courses").onclick = showCourses;
      const editor = document.getElementById("academy-course-editor");
      const { data: modules, error } = await academyAuthClient.from("course_modules")
        .select("id,title,description,position").eq("course_id", courseId).order("position");
      if (error) { editor.textContent = "Could not load modules: " + error.message; return; }
      editor.innerHTML = (modules || []).map((m, i) => `<section style="border:1px solid #E2E8F0;border-radius:10px;padding:1rem;margin:1rem 0;">
        <h3 style="margin:0;color:#0B132B;">Module ${i + 1}: ${esc(m.title)}</h3><p style="color:#64748B;font-size:.85rem;">${esc(m.description || "")}</p>
        <div id="module-lessons-${esc(m.id)}">Loading lessons…</div>
        <form data-add-lesson="${esc(m.id)}" style="display:grid;gap:.6rem;margin-top:1rem;">
          <input class="form-input" name="title" placeholder="New lesson title" required>
          <textarea class="form-input" name="content" rows="4" placeholder="Lesson content and exercise" required></textarea>
          <input class="form-input" name="duration" type="number" min="1" value="15" placeholder="Duration in minutes">
          <button class="btn btn-green" type="submit">Add lesson</button></form></section>`).join("") +
        `<form id="academy-add-module" style="border:1px dashed #94A3B8;border-radius:10px;padding:1rem;margin-top:1rem;display:grid;gap:.6rem;">
          <h3 style="margin:0;color:#0B132B;">Add module</h3><input class="form-input" name="title" placeholder="Module title" required>
          <input class="form-input" name="description" placeholder="Short module description"><button class="btn btn-green" type="submit">Add module</button></form>`;

      for (const module of (modules || [])) {
        const target = document.getElementById("module-lessons-" + module.id);
        const { data: rows, error: lessonError } = await academyAuthClient.from("lessons")
          .select("id,title,content,duration_minutes,is_published").eq("module_id", module.id).order("position");
        if (lessonError) { target.textContent = lessonError.message; continue; }
        target.innerHTML = (rows || []).map(l => `<div data-lesson-row="${esc(l.id)}" style="padding:.65rem 0;border-top:1px solid #F1F5F9;font-size:.86rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:.7rem;flex-wrap:wrap;">
            <span><strong>${esc(l.title)}</strong> · ${l.duration_minutes || 0} min · ${l.is_published ? "Published" : "Hidden"}</span>
            <button type="button" class="btn btn-outline" data-edit-lesson="${esc(l.id)}">Edit lesson</button>
          </div></div>`).join("") || '<p style="font-size:.82rem;color:#64748B;">No lessons yet.</p>';
        target.querySelectorAll("[data-edit-lesson]").forEach(button => button.addEventListener("click", () => {
          const lesson = (rows || []).find(item => item.id === button.dataset.editLesson);
          const row = target.querySelector(`[data-lesson-row="${button.dataset.editLesson}"]`);
          if (!lesson || !row) return;
          row.innerHTML = `<form data-save-lesson="${esc(lesson.id)}" style="display:grid;gap:.6rem;">
            <label>Lesson title<input class="form-input" name="title" required value="${esc(lesson.title || "")}"></label>
            <label>Lesson content and exercise<textarea class="form-input" name="content" rows="9" required>${esc(lesson.content || "")}</textarea></label>
            <label>Duration (minutes)<input class="form-input" name="duration" type="number" min="1" required value="${Number(lesson.duration_minutes) || 15}"></label>
            <p style="margin:0;color:#64748B;font-size:.8rem;">Saving edits will not change this lesson's hidden/published status.</p>
            <div style="display:flex;gap:.5rem;flex-wrap:wrap;"><button class="btn btn-green" type="submit">Save lesson</button><button class="btn btn-outline" type="button" data-cancel-edit>Cancel</button></div>
            <span role="status" style="font-size:.82rem;"></span>
          </form>`;
          const form = row.querySelector("[data-save-lesson]");
          form.querySelector("[data-cancel-edit]").addEventListener("click", () => showCourseDetail(courseId));
          form.addEventListener("submit", async event => {
            event.preventDefault();
            const fd = new FormData(form);
            const title = String(fd.get("title") || "").trim();
            const lessonContent = String(fd.get("content") || "").trim();
            const duration = Number(fd.get("duration"));
            const status = form.querySelector('[role="status"]');
            const save = form.querySelector('button[type="submit"]');
            if (!title || !lessonContent || !Number.isInteger(duration) || duration < 1) {
              status.textContent = "Enter a title, lesson content, and a valid duration.";
              return;
            }
            save.disabled = true;
            const { error: updateError } = await academyAuthClient.from("lessons")
              .update({ title, content: lessonContent, duration_minutes: duration })
              .eq("id", lesson.id);
            if (updateError) {
              status.textContent = "Could not save lesson: " + updateError.message;
              save.disabled = false;
              return;
            }
            await showCourseDetail(courseId);
          });
        }));
      }

      document.getElementById("academy-add-module").addEventListener("submit", async event => {
        event.preventDefault();
        const form = event.currentTarget;
        const fd = new FormData(form);
        const title = String(fd.get("title") || "").trim();
        const description = String(fd.get("description") || "").trim();
        const { error: insertError } = await academyAuthClient.from("course_modules").insert({
          course_id: courseId, title, description, position: (modules || []).length + 1
        });
        if (insertError) { alert("Could not add module: " + insertError.message); return; }
        await showCourseDetail(courseId);
      });
      editor.querySelectorAll("[data-add-lesson]").forEach(form => form.addEventListener("submit", async event => {
        event.preventDefault();
        const f = event.currentTarget;
        const fd = new FormData(f);
        const { data: existing } = await academyAuthClient.from("lessons").select("id")
          .eq("module_id", form.dataset.addLesson);
        const { error: insertError } = await academyAuthClient.from("lessons").insert({
          module_id: form.dataset.addLesson, title: String(fd.get("title") || "").trim(), content: String(fd.get("content") || "").trim(),
          duration_minutes: Number(fd.get("duration")) || 15, position: (existing || []).length + 1, is_published: course?.status === "published"
        });
        if (insertError) { alert("Could not add lesson: " + insertError.message); return; }
        await showCourseDetail(courseId);
      }));
    }

    async function showStudents() {
      panel.innerHTML = '<h2 style="color:#0B132B;">Enrolled students</h2><div id="academy-student-table">Loading student records and learning progress…</div>';
      const ids = [...new Set(enrollmentRows.filter(e => e.student_id).map(e => e.student_id))];
      const table = document.getElementById("academy-student-table");
      if (!ids.length) { table.textContent = "No student enrolments yet."; return; }

      const [profilesResult, emailsResult, progressResult, modulesResult, lessonsResult] = await Promise.all([
        academyAuthClient.from("profiles").select("id,full_name,role,created_at").in("id", ids),
        academyAuthClient.rpc("academy_staff_student_emails", { p_student_ids: ids }),
        academyAuthClient.from("lesson_progress").select("student_id,lesson_id,completed_at").in("student_id", ids),
        academyAuthClient.from("course_modules").select("id,course_id"),
        academyAuthClient.from("lessons").select("id,module_id,is_published")
      ]);

      const requiredError = profilesResult.error || progressResult.error || modulesResult.error || lessonsResult.error;
      if (requiredError) {
        table.innerHTML = '<p style="color:#991B1B;">Could not load student records: ' + esc(requiredError.message) + '</p>';
        return;
      }

      const profiles = profilesResult.data || [];
      const emailById = new Map((emailsResult.data || []).map(item => [item.id, item.email]));
      const moduleCourse = new Map((modulesResult.data || []).map(item => [item.id, item.course_id]));
      const lessonCourse = new Map();
      const publishedLessonsByCourse = new Map();
      for (const lesson of (lessonsResult.data || [])) {
        const courseId = moduleCourse.get(lesson.module_id);
        if (!courseId || !lesson.is_published) continue;
        lessonCourse.set(lesson.id, courseId);
        publishedLessonsByCourse.set(courseId, (publishedLessonsByCourse.get(courseId) || 0) + 1);
      }

      const completedByStudentCourse = new Map();
      for (const progress of (progressResult.data || [])) {
        const courseId = lessonCourse.get(progress.lesson_id);
        if (!courseId || !progress.completed_at) continue;
        const key = progress.student_id + ":" + courseId;
        completedByStudentCourse.set(key, (completedByStudentCourse.get(key) || 0) + 1);
      }

      const profileById = new Map(profiles.map(profile => [profile.id, profile]));
      const rows = [];
      for (const enrollment of enrollmentRows) {
        const student = profileById.get(enrollment.student_id);
        if (!student || student.role !== "student") continue;
        const course = courseRows.find(item => item.id === enrollment.course_id);
        const total = publishedLessonsByCourse.get(enrollment.course_id) || 0;
        const completed = Math.min(total, completedByStudentCourse.get(student.id + ":" + enrollment.course_id) || 0);
        const percent = total ? Math.round((completed / total) * 100) : 0;
        rows.push(`<tr>
          <td><strong>${esc(student.full_name || "Student")}</strong></td>
          <td>${esc(emailById.get(student.id) || (emailsResult.error ? "Email lookup unavailable" : "Not available"))}</td>
          <td>${esc(course?.title || "Course unavailable")}</td>
          <td>${enrollment.enrolled_at ? new Date(enrollment.enrolled_at).toLocaleDateString() : "—"}</td>
          <td>${total ? `${completed} / ${total} lessons (${percent}%)` : "No published lessons"}</td>
          <td>${esc(enrollment.status || "—")}</td>
        </tr>`);
      }

      if (!rows.length) { table.textContent = "No enrolled student profiles were found."; return; }
      table.innerHTML = '<div class="table-wrap"><table class="data-table"><thead><tr><th>Student</th><th>Registered email</th><th>Enrolled course</th><th>Enrolment date</th><th>Learning progress</th><th>Status</th></tr></thead><tbody>' + rows.join("") + '</tbody></table></div>' +
        (emailsResult.error ? '<p style="font-size:.82rem;color:#92400E;margin-top:.7rem;">Student emails could not be retrieved. Check the staff email lookup function and refresh.</p>' : '');
    }


    async function showInstructors() {
      panel.innerHTML = '<h2 style="color:#0B132B;">Instructor management</h2><p style="color:#64748B;">Promote a registered student account, then assign the instructor to specific courses. Instructors can access only courses assigned to them.</p><div id="academy-instructor-manager">Loading accounts…</div>';
      const target = document.getElementById("academy-instructor-manager");
      const [profilesResult, assignmentsResult] = await Promise.all([
        academyAuthClient.from("profiles").select("id,full_name,role,created_at").order("created_at", { ascending: false }),
        academyAuthClient.from("course_instructors").select("course_id,instructor_id,assigned_at")
      ]);
      if (profilesResult.error || assignmentsResult.error) {
        target.innerHTML = '<p style="color:#991B1B;">Could not load instructor records: ' + esc((profilesResult.error || assignmentsResult.error).message) + '</p>';
        return;
      }
      const people = profilesResult.data || [];
      const assignments = assignmentsResult.data || [];
      const students = people.filter(p => p.role === "student");
      const instructors = people.filter(p => p.role === "instructor");
      target.innerHTML = `
        <section style="border:1px solid #E2E8F0;border-radius:11px;padding:1rem;margin:1rem 0;">
          <h3 style="margin-top:0;color:#0B132B;">Registered students</h3>
          ${students.length ? students.map(p => `<div style="display:flex;justify-content:space-between;align-items:center;gap:.8rem;flex-wrap:wrap;padding:.65rem 0;border-top:1px solid #F1F5F9;"><span>${esc(p.full_name || "Student")}</span><button class="btn btn-outline" data-promote-instructor="${esc(p.id)}">Make instructor</button></div>`).join("") : '<p>No student accounts available to promote.</p>'}
        </section>
        <section style="border:1px solid #E2E8F0;border-radius:11px;padding:1rem;margin:1rem 0;">
          <h3 style="margin-top:0;color:#0B132B;">Instructors and course assignments</h3>
          ${instructors.length ? instructors.map(person => {
            const assigned = assignments.filter(a => a.instructor_id === person.id);
            return `<article style="padding:.8rem 0;border-top:1px solid #F1F5F9;">
              <strong>${esc(person.full_name || "Instructor")}</strong>
              <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin:.65rem 0;">
                <select class="form-input" style="max-width:300px;" data-course-for-instructor="${esc(person.id)}"><option value="">Choose course to assign</option>${courseRows.map(c => `<option value="${esc(c.id)}">${esc(c.title)}</option>`).join("")}</select>
                <button class="btn btn-green" data-assign-course="${esc(person.id)}">Assign course</button>
                <button class="btn btn-outline" data-demote-instructor="${esc(person.id)}">Return to student</button>
              </div>
              <div style="font-size:.85rem;color:#475569;">${assigned.length ? assigned.map(a => { const c = courseRows.find(x => x.id === a.course_id); return `<span style="display:inline-block;margin:.2rem .35rem .2rem 0;padding:.3rem .5rem;background:#F1F5F9;border-radius:7px;">${esc(c?.title || "Course")} <button type="button" data-unassign-course="${esc(person.id)}" data-unassign-id="${esc(a.course_id)}" aria-label="Remove course assignment" style="border:0;background:transparent;cursor:pointer;color:#991B1B;">×</button></span>`; }).join("") : 'No courses assigned yet.'}</div>
            </article>`;
          }).join("") : '<p>No instructor accounts yet. Promote a registered student above.</p>'}
        </section>`;

      target.querySelectorAll("[data-promote-instructor]").forEach(button => button.addEventListener("click", async () => {
        button.disabled = true;
        const { error } = await academyAuthClient.rpc("academy_admin_set_instructor", { p_user_id: button.dataset.promoteInstructor, p_make_instructor: true });
        if (error) { alert("Could not promote account: " + error.message); button.disabled = false; return; }
        await showInstructors();
      }));
      target.querySelectorAll("[data-demote-instructor]").forEach(button => button.addEventListener("click", async () => {
        if (!confirm("Return this instructor to the Student role and remove all course assignments?")) return;
        button.disabled = true;
        const { error } = await academyAuthClient.rpc("academy_admin_set_instructor", { p_user_id: button.dataset.demoteInstructor, p_make_instructor: false });
        if (error) { alert("Could not update role: " + error.message); button.disabled = false; return; }
        await showInstructors();
      }));
      target.querySelectorAll("[data-assign-course]").forEach(button => button.addEventListener("click", async () => {
        const select = target.querySelector(`[data-course-for-instructor="${button.dataset.assignCourse}"]`);
        if (!select || !select.value) { alert("Choose a course first."); return; }
        button.disabled = true;
        const { error } = await academyAuthClient.rpc("academy_admin_assign_instructor", { p_course_id: select.value, p_instructor_id: button.dataset.assignCourse, p_assign: true });
        if (error) { alert("Could not assign course: " + error.message); button.disabled = false; return; }
        await showInstructors();
      }));
      target.querySelectorAll("[data-unassign-course]").forEach(button => button.addEventListener("click", async () => {
        const { error } = await academyAuthClient.rpc("academy_admin_assign_instructor", { p_course_id: button.dataset.unassignId, p_instructor_id: button.dataset.unassignCourse, p_assign: false });
        if (error) { alert("Could not remove assignment: " + error.message); return; }
        await showInstructors();
      }));
    }

    function showCreateCourse() {
      panel.innerHTML = `<h2 style="color:#0B132B;">Create a course</h2><form id="academy-create-course" style="display:grid;gap:.8rem;max-width:680px;">
        <label>Course title<input class="form-input" name="title" required maxlength="120"></label>
        <label>Course slug<input class="form-input" name="slug" required pattern="[a-z0-9-]+" placeholder="example-course-name"></label>
        <label>Description<textarea class="form-input" name="description" rows="4" required></textarea></label>
        <button class="btn btn-green" type="submit">Create and publish course</button></form>`;
      document.getElementById("academy-create-course").addEventListener("submit", async event => {
        event.preventDefault();
        const f = event.currentTarget;
        const fd = new FormData(f);
        const { error: insertError } = await academyAuthClient.from("courses").insert({
          title: String(fd.get("title") || "").trim(), slug: String(fd.get("slug") || "").trim().toLowerCase(),
          description: String(fd.get("description") || "").trim(), status: "published", created_by: user.id
        });
        if (insertError) { alert("Could not create course: " + insertError.message); return; }
        await renderStaffDashboard(user, name, role, "Course created and published successfully.");
      });
    }
    showCourses();
  }
})();
