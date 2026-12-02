"""Browser regression suite: isolated Chromium, no user data or external requests."""
import json
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
threading.Thread(target=server.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{server.server_port}/index.html"
ROUTES = ["home","academy","training","matchups","civs","quick","build","decisions","doctrines","counters","economy","maps","formats","crisis"] + [f"lesson/{i}" for i in range(20)] + [f"civ/{i}" for i in range(25)]
KEYS = ["done","journal","build","attempts","decisions","civPractice","matchupSelection","matchupPractice"]
def route(page, name):
    page.goto(URL+"#"+name, wait_until="domcontentloaded")
    page.locator("main h1").wait_for()
    assert page.locator("main h1").count()==1, name
def require(test, message):
    if not test:
        raise AssertionError(message)
def text(page, selector):
    return page.locator(selector).inner_text()
def click_answer(page, selector, answer):
    page.locator(selector).get_by_role("button", name=answer, exact=True).click()
def quiz(page, selector, q, answer, feedback):
    options=q["a"] if isinstance(q,dict) else q[1]
    correct=q["correct"] if isinstance(q,dict) else q[2]
    click_answer(page, selector, options[(correct+1)%len(options)])
    require("wrong" in (page.locator(feedback).get_attribute("class") or "") or text(page,feedback), "wrong feedback")
    click_answer(page, selector, options[correct])
    require(text(page,feedback), "correct feedback")
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True)
    ctx=browser.new_context(viewport={"width":1280,"height":800})
    page=ctx.new_page()
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    ctx.route("**/*",lambda r: r.continue_() if r.request.url.startswith(URL.split("/index.html")[0]) else r.abort())
    for name in ROUTES:
        route(page,name)
        require(page.locator("main").inner_text().strip(),f"empty {name}")
    print(f"PASS {len(ROUTES)} routes",flush=True)
    route(page,"lesson/19")
    require(page.locator("#deepNext").is_disabled(),"last next")
    route(page,"lesson/0")
    require(page.locator("#deepPrev").is_disabled(),"first prev")
    require(page.locator("#deepComplete").is_disabled(),"premature completion")
    data=page.evaluate("deepLessons[0].quiz")
    for j,q in enumerate(data):
        quiz(page,f"#dq{j}",q,q["correct"],f"#df{j}")
    require(page.locator("#deepComplete").is_disabled(),"mission missing")
    page.locator("#deepMission").check()
    page.locator("#deepComplete").click()
    page.reload()
    require(page.locator("#deepMission").is_checked(),"mission not restored")
    require("1 / 20" in text(page,"#progressText"),"progress")
    route(page,"training")
    page.locator("[data-day='0']").check()
    page.locator("#note").fill("Teste isolado de persistência <texto>")
    page.locator("#saveNote").click()
    page.reload()
    require(page.locator("#note").input_value()=="Teste isolado de persistência <texto>","journal")
    require(page.locator("[data-day='0']").is_checked(),"day")
    route(page,"build")
    page.locator("[data-step='0']").check()
    page.locator("#run").click()
    page.wait_for_timeout(1100)
    require(text(page,"#timer")!="00:00","timer not running")
    route(page,"home")
    route(page,"build")
    page.wait_for_timeout(350)
    require(text(page,"#timer")=="00:00","stale timer")
    require(page.locator("[data-step='0']").is_checked(),"build checklist")
    page.locator("#feudal").fill("04:30")
    page.locator("#idle").fill("12")
    page.locator("#loss").fill("1")
    page.locator("#logBuild").click()
    page.reload()
    require("04:30" in text(page,"#attempts"),"attempt")
    route(page,"decisions")
    q=page.evaluate("decisionCases[0]")
    click_answer(page,"#decisionOptions",q[2][q[3]])
    require("1 resolvidos" in text(page,"main"),"decision saved")
    route(page,"civs")
    page.locator("#filter").select_option("base")
    require(page.locator("[data-civ]").count()==10,"base filter")
    page.locator("#filter").select_option("priority")
    require(page.locator("[data-civ]").count()==6,"priority filter")
    page.locator("#civSearch").fill("mongóis")
    require(page.locator("[data-civ]").count()==1,"search")
    page.locator("[data-civ]").click()
    page.locator("#deepCivPractice").check()
    page.reload()
    require(page.locator("#deepCivPractice").is_checked(),"civ practice")
    q=page.evaluate("civDeepGuides['Mongóis'].quiz[0]")
    quiz(page,"#cq0",q,q[2],"#cf0")
    route(page,"matchups")
    own=page.locator("#ownCiv").locator("option").all_text_contents()
    enemies=page.locator("#enemyCiv").locator("option").all_text_contents()
    for a in own:
        page.locator("#ownCiv").select_option(label=a)
        for b in enemies:
            page.locator("#enemyCiv").select_option(label=b)
            require(f"{a} × {b}" in text(page,"#matchupPlan"),f"pair {a}/{b}")
            q=page.evaluate("([a,b])=>matchupDeepGuides[a][b].quiz",[a,b])
            quiz(page,"#pairQuiz",q,q[2],"#pairFeedback")
    print("PASS 60 matchups and 120 answer clicks",flush=True)
    page.locator("[data-matchcheck='0']").check()
    page.locator("#matchNote").fill("Nota de teste")
    page.locator("#saveMatch").click()
    page.reload()
    require(page.locator("#matchNote").input_value()=="Nota de teste","pair note")
    require(page.locator("[data-matchcheck='0']").is_checked(),"pair check")
    page.locator("#swapToNext").click()
    require(page.locator("#matchNote").input_value()=="","pair isolation")
    route(page,"economy")
    require("36 aldeões" in text(page,"#vpResult") and "27 aldeões" in text(page,"#vpResult"),"villagers")
    page.locator("#vpIdle").fill("100")
    require("6 aldeões" in text(page,"#vpResult"),"idle")
    require("5 min 05 s" in text(page,"#tcResult"),"TC payoff")
    require("3.600" in text(page,"#tcResult"),"TC net")
    require("Madeira" in text(page,"#budgetResult"),"budget")
    for name,selector,prefix in [("formats","#formatPick","format"),("crisis","#crisisPick","crisis")]:
        route(page,name)
        for i in range(page.locator(selector+" option").count()):
            page.locator(selector).select_option(str(i))
            page.locator("#"+prefix+"Plan details").evaluate_all("(els)=>els.forEach(e=>e.open=true)")
            q=page.evaluate(f"{prefix}DeepGuides[{prefix}Manual[{i}][0]].quiz[0]")
            page.locator(f"[data-{prefix}-answer='0:{q['correct']}']").click()
            require("Correto." in text(page,f"#{prefix}Feedback0"),name)
    for name,prefix,manual in [("maps","map","mapManual"),("doctrines","doctrine","doctrineGuides")]:
        route(page,name)
        page.locator("main details").evaluate_all("(els)=>els.forEach(e=>e.open=true)")
        q=page.evaluate(f"{prefix}DeepGuides[{manual}[0][0]].quiz[0]")
        page.locator(f"[data-{prefix}-answer='0:0:{q['correct']}']").click()
        require("Correto." in text(page,f"#{prefix}Feedback0_0"),name)
    print("PASS persistence, economy and guide quizzes",flush=True)
    actual=page.evaluate("Object.keys(localStorage).sort()")
    require(all(f"aoe4.{k}.v1" in actual for k in KEYS),"storage keys")
    for width in (320,390,768):
        page.set_viewport_size({"width":width,"height":844})
        for name in ROUTES:
            route(page,name)
            w=page.evaluate("({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth})")
            require(w["scroll"]<=w["client"]+1,f"overflow {width}px {name}: {w}")
    print("PASS 177 mobile/tablet route widths",flush=True)
    route(page,"home")
    page.locator("#skipMain").focus()
    page.keyboard.press("Enter")
    require(page.evaluate("document.activeElement.id")=="main","skip link")
    require(not errors,f"browser exceptions {errors}")
    ctx.close()
    # Fresh context: corrupted values and disabled writes must not crash or pretend to save.
    c=browser.new_context()
    q=c.new_page()
    q.add_init_script("""localStorage.setItem('aoe4.journal.v1','[]');localStorage.setItem('aoe4.attempts.v1','[null,3,{}]');localStorage.setItem('aoe4.build.v1','[-1,999,0]');""")
    route(q,"build")
    require("1 / 7" in text(q,"#stepsCount"),"invalid checklist")
    route(q,"training")
    q.evaluate("Storage.prototype.setItem=function(){throw new Error('blocked')}")
    q.locator("#note").fill("Somente sessão")
    q.locator("#saveNote").click()
    require(q.locator("#storageWarning").is_visible(),"storage warning")
    require("sessão" in text(q,"#saved"),"truthful save")
    print("PASS corrupted storage and blocked writes",flush=True)
    browser.close()
server.shutdown()
print("BROWSER AUDIT PASSED",flush=True)
