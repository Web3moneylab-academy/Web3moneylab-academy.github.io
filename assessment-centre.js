/* Digital Solutions Academy — assessment centre.
   Student quiz scoring is performed by the protected database function. */
(function () {
  if (typeof academyAuthClient === "undefined") return;
  const esc = typeof academyEscape === "function" ? academyEscape : s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  window.renderAcademyAssessmentCentre = async function (user, courseId, mount) {
    const host = typeof mount === "string" ? document.querySelector(mount) : mount;
    if (!host) return;
    const { data: quizzes, error } = await academyAuthClient.from("course_quizzes")
      .select("id,module_id,title,instructions,pass_mark,position")
      .eq("course_id", courseId).eq("is_published", true).order("position");
    if (error) { host.innerHTML = '<p role="alert">Assessments could not load: '+esc(error.message)+'</p>'; return; }
    const { data: rubric } = await academyAuthClient.from("course_project_rubric")
      .select("criterion,weight,guidance,position").eq("course_id",courseId).order("position");
    if ((!quizzes || quizzes.length === 0) && (!rubric || rubric.length === 0)) {
      host.innerHTML = "";
      return;
    }
    const { data: prior } = await academyAuthClient.from("course_project_submissions")
      .select("id,project_title,project_url,submission_notes,status,score,feedback,submitted_at")
      .eq("course_id",courseId).eq("student_id",user.id).order("submitted_at",{ascending:false}).limit(1);
    host.innerHTML = '<section style="margin:1.5rem 0;padding:1.2rem;border:1px solid #CBD5E1;border-radius:13px;background:#F8FAFC;">'+
      '<h2 style="color:#0B132B;margin:.1rem 0 .4rem;">Knowledge checks & final project</h2>'+
      '<p style="color:#64748B;font-size:.88rem;">Your answers are marked securely. Published assessments appear here when your instructor releases them.</p>'+
      '<div id="academy-assessment-quizzes"></div>'+
      '<section style="margin-top:1.3rem;padding-top:1rem;border-top:1px solid #E2E8F0;"><h3 style="color:#0B132B;">Final course project</h3>'+
      '<p style="font-size:.88rem;color:#475569;">Submit a project link if applicable and explain what you built, how it works and how you tested it. Your instructor will review it using the rubric below.</p>'+
      '<div id="academy-project-rubric"></div>'+
      '<form id="academy-project-submit" style="display:grid;gap:.65rem;margin-top:1rem;">'+
      '<label>Project title<input name="title" required maxlength="160" style="display:block;width:100%;padding:.75rem;border:1px solid #CBD5E1;border-radius:8px;"></label>'+
      '<label>Project or demo URL (optional)<input name="url" type="url" placeholder="https://" style="display:block;width:100%;padding:.75rem;border:1px solid #CBD5E1;border-radius:8px;"></label>'+
      '<label>Project notes<textarea name="notes" rows="4" required style="display:block;width:100%;padding:.75rem;border:1px solid #CBD5E1;border-radius:8px;"></textarea></label>'+
      '<button class="btn btn-cyan" type="submit">Submit final project</button><p id="academy-project-message" role="status"></p></form>'+
      '<div id="academy-project-history"></div></section></section>';
    const qHost=host.querySelector("#academy-assessment-quizzes");
    if (!quizzes?.length) qHost.innerHTML='<p style="padding:.8rem;background:#fff;border-radius:8px;color:#64748B;">No module quizzes have been published yet.</p>';
    for (const quiz of quizzes||[]) {
      const {data:questions,error:qErr}=await academyAuthClient.from("course_quiz_questions")
        .select("id,question_text,options,position").eq("quiz_id",quiz.id).order("position");
      if(qErr) { qHost.insertAdjacentHTML("beforeend",'<p>'+esc(qErr.message)+'</p>'); continue; }
      const section=document.createElement("section");
      section.style.cssText="padding:1rem;margin:.8rem 0;background:#fff;border:1px solid #E2E8F0;border-radius:10px;";
      section.innerHTML='<h3 style="margin:.1rem 0;color:#0B132B;">'+esc(quiz.title)+'</h3><p style="font-size:.83rem;color:#64748B;">'+esc(quiz.instructions||"Answer every question. Pass mark: "+quiz.pass_mark+"%.")+'</p>'+
        '<form data-quiz="'+esc(quiz.id)+'">'+(questions||[]).map((q,i)=>'<fieldset style="border:0;border-top:1px solid #F1F5F9;padding:.8rem 0;"><legend style="font-weight:650;color:#334155;">'+(i+1)+'. '+esc(q.question_text)+'</legend>'+
        Object.entries(q.options||{}).map(([key,val])=>'<label style="display:block;padding:.3rem 0;"><input required type="radio" name="'+esc(q.id)+'" value="'+esc(key)+'"> '+esc(key)+'. '+esc(val)+'</label>').join("")+'</fieldset>').join("")+
        '<button class="btn btn-cyan" type="submit">Submit answers</button><p role="status" style="font-size:.88rem;"></p></form>';
      qHost.appendChild(section);
      section.querySelector("form").addEventListener("submit",async ev=>{
        ev.preventDefault(); const form=ev.currentTarget; const btn=form.querySelector("button"); btn.disabled=true;
        const answers={}; for(const q of questions||[]){const chosen=form.querySelector('input[name="'+q.id+'"]:checked');if(chosen)answers[q.id]=chosen.value;}
        const {data:result,error:submitError}=await academyAuthClient.rpc("submit_academy_quiz",{p_quiz_id:quiz.id,p_answers:answers});
        const status=form.querySelector('[role="status"]');
        if(submitError){status.textContent=submitError.message;status.style.color="#991B1B";btn.disabled=false;return;}
        status.textContent="Score: "+result.score+"% · "+(result.passed?"Passed":"Not passed yet")+" ("+result.correct+"/"+result.total+" correct).";
        status.style.color=result.passed?"#166534":"#92400E"; btn.textContent="Attempt submitted";
      });
    }
    host.querySelector("#academy-project-rubric").innerHTML=(rubric||[]).map(r=>'<div style="padding:.45rem 0;border-bottom:1px solid #E2E8F0;"><strong>'+esc(r.criterion)+' — '+r.weight+' points</strong><div style="font-size:.82rem;color:#64748B;">'+esc(r.guidance)+'</div></div>').join("");
    const history=host.querySelector("#academy-project-history");
    function showHistory(row){history.innerHTML=row?'<article style="margin-top:1rem;padding:.8rem;background:#fff;border-radius:8px;"><strong>Latest submission: '+esc(row.project_title)+'</strong><div style="font-size:.84rem;color:#475569;">Status: '+esc(row.status)+' · '+(row.score===null?"Awaiting grade":row.score+"/100")+'</div>'+(row.feedback?'<p>'+esc(row.feedback)+'</p>':'')+(row.project_url?'<a href="'+esc(row.project_url)+'" target="_blank" rel="noopener">Open submitted project</a>':'')+'</article>':"";}
    showHistory(prior?.[0]);
    host.querySelector("#academy-project-submit").addEventListener("submit",async ev=>{
      ev.preventDefault();const form=ev.currentTarget,fd=new FormData(form),btn=form.querySelector("button"),msg=host.querySelector("#academy-project-message");btn.disabled=true;
      const payload={course_id:courseId,student_id:user.id,project_title:String(fd.get("title")).trim(),project_url:String(fd.get("url")||"").trim()||null,submission_notes:String(fd.get("notes")).trim()};
      const {data,error:insertError}=await academyAuthClient.from("course_project_submissions").insert(payload).select("id,project_title,project_url,submission_notes,status,score,feedback,submitted_at").single();
      if(insertError){msg.textContent="Could not submit: "+insertError.message;msg.style.color="#991B1B";btn.disabled=false;return;}
      msg.textContent="Project submitted successfully.";msg.style.color="#166534";form.reset();showHistory(data);btn.disabled=false;
    });
  };
})();