/* Web3 Money Lab Academy — Stage 3 student learning interface.
   Load this file after the existing Supabase authentication script in academy.html.
   It uses the existing academyAuthClient, academyEscape and closeModal helpers. */
(function () {
  if (!window.supabase || typeof academyAuthClient === "undefined") {
    console.error("Academy learning interface: Supabase client is not available.");
    return;
  }

  window.showStudentAccount = async function (user) {
    closeModal();
    const { data: profile } = await academyAuthClient.from("profiles")
      .select("full_name, role").eq("id", user.id).single();
    const name = profile?.full_name || user.user_metadata?.full_name || "Student";
    const role = profile?.role || "student";
    await renderAcademyCourses(user, name, role);
  };

  async function renderAcademyCourses(user, name, role, notice = "") {
    const app = document.getElementById("app");
    app.innerHTML =
      '<main style="width:min(1050px,calc(100% - 2rem));margin:2.5rem auto 4rem;">' +
      '<section class="portal-card" style="padding:clamp(1.2rem,3vw,2rem);">' +
      '<span class="badge badge-cyan">STUDENT LEARNING PORTAL</span>' +
      '<h1 style="color:#0B132B;margin:.8rem 0 .3rem;">Welcome, ' + academyEscape(name) + '</h1>' +
      '<p style="color:#475569;line-height:1.6;margin:.2rem 0;">' + academyEscape(user.email) + ' · ' + academyEscape(role === "student" ? "Student" : role) + '</p>' +
      (notice ? '<div role="status" style="padding:.8rem;margin:1rem 0;background:#ECFEFF;border-radius:9px;color:#155E75;">' + academyEscape(notice) + '</div>' : "") +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;margin:1.5rem 0 .8rem;">' +
      '<h2 style="color:#0B132B;margin:0;font-size:1.25rem;">Available courses</h2>' +
      '<button id="academy-student-signout" class="btn btn-cyan">Sign out</button></div>' +
      '<div id="academy-course-list" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:1rem;">' +
      '<p style="color:#64748B;">Loading courses…</p></div></section></main>';

    document.getElementById("academy-student-signout").addEventListener("click", async () => {
      const { error } = await academyAuthClient.auth.signOut();
      if (error) { alert(error.message); return; }
      state.view = "landing";
      render();
    });

    const list = document.getElementById("academy-course-list");
    const [courseResult, enrollmentResult] = await Promise.all([
      academyAuthClient.from("courses").select("id,title,description,status,price_ngn")
        .eq("status", "published").order("created_at"),
      academyAuthClient.from("enrollments").select("course_id,status").eq("student_id", user.id)
    ]);
    if (courseResult.error || enrollmentResult.error) {
      list.innerHTML = '<p style="color:#991B1B;">Could not load courses. ' +
        academyEscape((courseResult.error || enrollmentResult.error).message) + "</p>";
      return;
    }
    const enrolled = new Map((enrollmentResult.data || []).map(e => [e.course_id, e.status]));
    if (!courseResult.data.length) {
      list.innerHTML = '<p style="color:#64748B;">No published courses are available yet.</p>';
      return;
    }
    list.innerHTML = courseResult.data.map(course => {
      const isEnrolled = enrolled.has(course.id);
      return '<article style="border:1px solid #E2E8F0;border-radius:13px;padding:1.2rem;background:#fff;display:flex;flex-direction:column;gap:.7rem;">' +
        '<span class="badge badge-cyan" style="width:max-content;">' + (isEnrolled ? "ENROLLED" : "PUBLISHED COURSE") + "</span>" +
        '<h3 style="color:#0B132B;margin:0;font-size:1.05rem;">' + academyEscape(course.title) + "</h3>" +
        '<p style="color:#475569;font-size:.87rem;line-height:1.6;margin:0;flex:1;">' + academyEscape(course.description) + "</p>" +
        '<strong style="color:#0B132B;">' + (Number(course.price_ngn) === 0 ? 'Free' : '₦' + Number(course.price_ngn).toLocaleString('en-NG')) + '</strong>' +
        '<button class="btn btn-cyan" data-course-action="' + (isEnrolled ? "open" : "enrol") +
        '" data-course-id="' + academyEscape(course.id) + '">' + (isEnrolled ? "Continue learning" : (Number(course.price_ngn) === 0 ? "Enrol for free" : "Pay and enrol")) + "</button></article>";
    }).join("");

    list.querySelectorAll("[data-course-action]").forEach(button => {
      button.addEventListener("click", async () => {
        const courseId = button.getAttribute("data-course-id");
        const action = button.getAttribute("data-course-action");
        button.disabled = true;
        if (action === "enrol") {
          const { data: selectedCourse, error: selectedCourseError } = await academyAuthClient
            .from("courses").select("id,price_ngn,status").eq("id", courseId).single();
          if (selectedCourseError || !selectedCourse || selectedCourse.status !== "published") {
            button.disabled = false;
            alert("This course is not currently available. Please refresh and try again.");
            return;
          }
          if (Number(selectedCourse.price_ngn) > 0) {
            try {
              const { data: sessionData } = await academyAuthClient.auth.getSession();
              const accessToken = sessionData?.session?.access_token;
              if (!accessToken) throw new Error("Please sign in again before making payment.");
              const { data: checkout, error: checkoutError } = await academyAuthClient.functions.invoke(
                "monnify-payment",
                { body: { action: "create_checkout", courseId } }
              );
              if (checkoutError) throw checkoutError;
              if (!checkout?.checkoutUrl || !checkout.checkoutUrl.startsWith("https://")) {
                throw new Error(checkout?.error || "Could not open Monnify checkout. Please try again.");
              }
              window.location.assign(checkout.checkoutUrl);
              return;
            } catch (error) {
              button.disabled = false;
              alert("Payment could not start: " + (error?.message || "Please try again."));
              return;
            }
          }
          const { error } = await academyAuthClient.from("enrollments").insert({
            course_id: courseId, student_id: user.id, status: "active"
          });
          if (error && error.code !== "23505") {
            button.disabled = false;
            alert("Could not enrol: " + error.message);
            return;
          }
        }
        await openAcademyCourse(user, name, role, courseId);
      });
    });
  }

  async function openAcademyCourse(user, name, role, courseId) {
    const app = document.getElementById("app");
    app.innerHTML = '<main style="width:min(1050px,calc(100% - 2rem));margin:2.5rem auto 4rem;"><section class="portal-card" style="padding:clamp(1.2rem,3vw,2rem);"><button id="academy-back-courses" class="btn" style="background:#F1F5F9;color:#334155;">← All courses</button><div id="academy-course-content" style="margin-top:1.2rem;color:#475569;">Loading course lessons…</div></section></main>';
    document.getElementById("academy-back-courses").addEventListener("click", () => renderAcademyCourses(user, name, role));
    const content = document.getElementById("academy-course-content");

    const { data: course, error: courseError } = await academyAuthClient.from("courses")
      .select("id,title,description").eq("id", courseId).single();
    if (courseError) { content.textContent = "Could not load this course: " + courseError.message; return; }

    const { data: modules, error: moduleError } = await academyAuthClient.from("course_modules")
      .select("id,title,description,position").eq("course_id", courseId).order("position");
    if (moduleError) { content.textContent = "Could not load modules: " + moduleError.message; return; }

    const moduleIds = (modules || []).map(m => m.id);
    let lessons = [];
    if (moduleIds.length) {
      const { data, error } = await academyAuthClient.from("lessons")
        .select("id,module_id,title,content,duration_minutes,position")
        .in("module_id", moduleIds).eq("is_published", true).order("position");
      if (error) { content.textContent = "Could not load lessons: " + error.message; return; }
      lessons = data || [];
    }

    const { data: progress, error: progressError } = await academyAuthClient.from("lesson_progress")
      .select("lesson_id,completed_at").eq("student_id", user.id);
    if (progressError) { content.textContent = "Could not load progress: " + progressError.message; return; }

    const completed = new Set((progress || []).filter(p => p.completed_at).map(p => p.lesson_id));
    const total = lessons.length;
    const done = lessons.filter(l => completed.has(l.id)).length;
    const percent = total ? Math.round(done / total * 100) : 0;

    content.innerHTML =
      '<span class="badge badge-cyan">YOUR COURSE</span><h1 style="color:#0B132B;margin:.8rem 0 .3rem;">' + academyEscape(course.title) + "</h1>" +
      '<p style="line-height:1.6;">' + academyEscape(course.description) + "</p>" +
      '<div style="margin:1.2rem 0;padding:1rem;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;">' +
      '<div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;"><strong>Learning progress</strong><strong>' + done + " of " + total + " lessons · " + percent + "%</strong></div>" +
      '<div style="height:9px;background:#E2E8F0;border-radius:99px;margin-top:.7rem;overflow:hidden;"><div style="height:100%;width:' + percent + '%;background:#0891B2;"></div></div></div>' +
      (modules || []).map((module, index) => {
        const moduleLessons = lessons.filter(l => l.module_id === module.id);
        return '<section style="margin:1.4rem 0;"><h2 style="font-size:1.08rem;color:#0B132B;margin:0 0 .25rem;">Module ' +
          (index + 1) + ": " + academyEscape(module.title) + "</h2><p style=\"margin:.2rem 0 .8rem;font-size:.86rem;\">" +
          academyEscape(module.description) + "</p>" +
          moduleLessons.map(lesson => {
            const isDone = completed.has(lesson.id);
            return '<article style="border:1px solid #E2E8F0;border-radius:10px;padding:1rem;margin:.7rem 0;background:#fff;">' +
              '<div style="display:flex;justify-content:space-between;gap:.7rem;flex-wrap:wrap;"><strong style="color:#0B132B;">' +
              academyEscape(lesson.title) + '</strong><span style="font-size:.78rem;color:#64748B;">' +
              lesson.duration_minutes + " min · " + (isDone ? "Completed" : "Not completed") + "</span></div>" +
              '<div style="white-space:pre-wrap;line-height:1.7;font-size:.9rem;margin:.8rem 0;color:#334155;">' +
              academyEscape(lesson.content) + "</div>" +
              '<button class="btn ' + (isDone ? "" : "btn-cyan") + '" data-complete-lesson="' + academyEscape(lesson.id) +
              '" ' + (isDone ? 'disabled style="background:#DCFCE7;color:#166534;"' : "") + ">" +
              (isDone ? "Lesson completed" : "Mark lesson complete") + "</button></article>";
          }).join("") + "</section>";
      }).join("") +
      (total === 0 ? "<p>No published lessons are available in this course yet.</p>" : "") +
      '<p style="font-size:.8rem;color:#64748B;margin-top:1.5rem;">Your progress is saved to your student account.</p>';

    content.querySelectorAll("[data-complete-lesson]").forEach(button => {
      button.addEventListener("click", async () => {
        const lessonId = button.getAttribute("data-complete-lesson");
        button.disabled = true;
        const { error } = await academyAuthClient.from("lesson_progress").upsert({
          lesson_id: lessonId, student_id: user.id,
          completed_at: new Date().toISOString(), updated_at: new Date().toISOString()
        }, { onConflict: "lesson_id,student_id" });
        if (error) { button.disabled = false; alert("Could not save progress: " + error.message); return; }
        await openAcademyCourse(user, name, role, courseId);
      });
    });
  }
})();
