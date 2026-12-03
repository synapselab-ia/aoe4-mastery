"""P2: compare protected routes, themes, mobile navigation and print."""
import subprocess
import tempfile
import threading
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
BASE="08aa11c53b199dc1bf201c675aaa552b7504d8d3"
DATA=["field-manual.js","matchup-plans.js","training-lab.js","deep-lessons.js","deep-civilizations.js","deep-matchups.js"]
ROUTES=["home","academy","training","matchups","civs","quick","build","decisions","doctrines","counters","economy","maps","formats","crisis"]+[f"lesson/{i}" for i in range(20)]+[f"civ/{i}" for i in range(25)]
OUT=ROOT/"artifacts"/"p2"
OUT.mkdir(parents=True,exist_ok=True)
def require(x,msg):
    if not x:raise AssertionError(msg)
def git_bytes(path):
    return subprocess.check_output(["git","show",BASE+":"+path],cwd=ROOT)
def serve(path):
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(path)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    return server,f"http://127.0.0.1:{server.server_port}/index.html"
def go(page,url,route,new=False):
    page.goto(url+"#"+route,wait_until="domcontentloaded")
    if new:page.wait_for_function("r=>document.body.dataset.route===r",arg=route)
    page.locator("main h1").wait_for()
    page.wait_for_function("document.activeElement?.id==='main'")
def snapshot(page):
    return page.locator("main").evaluate("""el=>({text:el.textContent, ids:[...el.querySelectorAll('[id]')].map(x=>x.id), links:[...el.querySelectorAll('a')].map(x=>[x.textContent,x.getAttribute('href')]), buttons:[...el.querySelectorAll('button')].map(x=>[x.textContent,x.disabled])})""")
def stored(page):
    return page.evaluate("Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]))")
def overflow(page,desc):
    require(page.evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"),"overflow "+desc)
with tempfile.TemporaryDirectory() as tmp:
    base=Path(tmp)
    for name in DATA+["index.html","design-pilot.css","assets/brand-campo.svg","assets/brand-atlas.svg"]:
        raw=git_bytes(name)
        if name in DATA:require(raw==(ROOT/name).read_bytes(),"protected blob "+name)
        (base/name).parent.mkdir(parents=True,exist_ok=True)
        (base/name).write_bytes(raw)
    old_html=(base/"index.html").read_text()
    new_html=(ROOT/"index.html").read_text()
    require(old_html[old_html.index("const lessons="):old_html.index("// Prévia P1")]==new_html[new_html.index("const lessons="):new_html.index("// P2:")],"inline baseline")
    require(old_html[old_html.index("if(page==='academy')"):old_html.index("$('#skipMain').onclick")]==new_html[new_html.index("if(page==='academy')"):new_html.index("$('#skipMain').onclick")],"route code baseline")
    base_server,base_url=serve(base)
    server,url=serve(ROOT)
    with sync_playwright() as p:
        browser=p.chromium.launch()
        reference=browser.new_page(viewport={"width":1280,"height":900})
        expected={}
        for route in ROUTES[1:]:
            go(reference,base_url,route)
            expected[route]=snapshot(reference)
        reference.close()
        for design in ["campo","atlas"]:
            page=browser.new_page(viewport={"width":1280,"height":900})
            errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            u=url+"?design="+design
            for route in ROUTES:
                go(page,u,route,True)
                if route!="home":require(snapshot(page)==expected[route],f"content {design} {route}")
                require(page.locator("#nav button").count()==14,"14 entries")
                require(page.locator("#nav button[aria-current=true]").count()==1,"active entry")
                require(page.locator("#nav button[aria-current=true]").is_visible(),f"active entry {route}")
                overflow(page,design+" desktop "+route)
            print("PASS 59 desktop routes and 58 exact content comparisons "+design,flush=True)
            go(page,u,"home",True)
            require(page.locator("#learningContinue").inner_text()=="Começar primeira lição","first visit")
            require("3 h 57 min" in page.locator("#learningOverview").inner_text(),"study budget")
            require(page.locator(".home-link").count()==6,"library links")
            page.locator('#learningContinue').click()
            page.wait_for_function("document.body.dataset.route==='lesson/0'")
            page.locator("#deepMission").check()
            page.locator("#lessonTheory summary").click()
            before=stored(page)
            page.locator("#designChoice").select_option("atlas" if design=="campo" else "campo")
            require(page.locator("#deepMission").is_checked(),"theme kept exercise")
            require(page.locator("#lessonTheory").get_attribute("open") is not None,"theme kept theory")
            require(stored(page)==before,"theme wrote storage")
            page.locator("#designChoice").select_option(design)
            page.locator("#lessonTheory summary").click()
            page.evaluate("window.dispatchEvent(new Event('beforeprint'))")
            require(page.locator("#lessonTheory").get_attribute("open") is not None,"print expands theory")
            page.emulate_media(media="print")
            require(page.locator("#lessonTheory").is_visible(),"print includes theory")
            require(not page.locator("aside").is_visible(),"print hides rail")
            page.screenshot(path=OUT/f"{design}-print-lesson.png",full_page=True)
            page.emulate_media(media="screen")
            page.evaluate("window.dispatchEvent(new Event('afterprint'))")
            require(page.locator("#lessonTheory").get_attribute("open") is None,"print restores state")
            for width in [1280,390,320]:
                page.set_viewport_size({"width":width,"height":900})
                for route in ["home","lesson/0","matchups","training","counters","economy"]:
                    go(page,u,route,True)
                    overflow(page,f"{design} {route} {width}")
                    page.screenshot(path=OUT/f"{design}-{route.replace('/','-')}-{width}.png",full_page=True)
            for width in [320,390,768]:
                page.set_viewport_size({"width":width,"height":844})
                for route in ROUTES:
                    go(page,u,route,True)
                    overflow(page,f"{design} {route} {width}")
                if width<=720:
                    go(page,u,"home",True)
                    require(not page.locator("#nav").is_visible(),"mobile menu hidden")
                    require(page.locator(".mobilequick").is_visible(),"mobile quick link")
                    page.locator("#pilotMenu").focus()
                    page.keyboard.press("Enter")
                    require(page.locator("#nav").is_visible(),"menu keyboard open")
                    page.locator("#nav .navgroup summary").first.focus()
                    page.keyboard.press("Escape")
                    require(not page.locator("#nav").is_visible(),"escape closes")
                    require(page.evaluate("document.activeElement.id==='pilotMenu'"),"escape focus")
                    page.locator(".mobilequick").click()
                    page.wait_for_function("document.body.dataset.route==='quick'")
                    page.go_back()
                    page.wait_for_function("document.body.dataset.route==='home'")
                    require(page.locator("#learningContinue").is_visible(),"back to home")
            require(not errors,f"browser errors {design}: {errors}")
            page.close()
            print("PASS 177 viewport checks, 18 screen captures, print, theme state and mobile nav "+design,flush=True)
        browser.close()
    server.shutdown()
    base_server.shutdown()
print("P2 SHELL AUDIT PASSED",flush=True)
