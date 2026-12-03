"""P1: real legacy baseline and both candidates, isolated local browsers."""
import json
import subprocess
import tempfile
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BASE = "a804ac900e4e631e34a85ad3b93e943e8199ec57"
DATA = ["field-manual.js","matchup-plans.js","training-lab.js","deep-lessons.js","deep-civilizations.js","deep-matchups.js"]
OUT = ROOT / "artifacts" / "p1"
OUT.mkdir(parents=True, exist_ok=True)
def git_bytes(path):
    return subprocess.check_output(["git","show",BASE+":"+path],cwd=ROOT)
def serve(path):
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(path)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    return server,f"http://127.0.0.1:{server.server_port}/index.html"
def require(ok,msg):
    if not ok: raise AssertionError(msg)
def load(page,url,route):
    page.goto(url+"#"+route,wait_until="load")
    page.locator("main h1").wait_for()
    page.wait_for_function("document.activeElement?.id === 'main'")
def snapshot(page):
    return page.locator("main").evaluate("""el=>({text:el.textContent, ids:[...el.querySelectorAll('[id]')].map(x=>x.id), links:[...el.querySelectorAll('a')].map(x=>[x.textContent,x.getAttribute('href')]), buttons:[...el.querySelectorAll('button')].map(x=>[x.textContent,x.disabled])})""")
def luminance(hexcolor):
    c=[int(hexcolor[i:i+2],16)/255 for i in (1,3,5)]
    c=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in c]
    return sum(a*b for a,b in zip(c,[.2126,.7152,.0722]))
def contrast(a,b):
    x,y=sorted([luminance(a),luminance(b)])
    return (y+.05)/(x+.05)
def tokens(page):
    return page.evaluate("""()=>Object.fromEntries(['bg','panel','rail','ink','muted','gold','green','line','soft','action-ink','error','warn'].map(k=>[k,getComputedStyle(document.body).getPropertyValue('--'+k).trim()]))""")
def check_palette(page,design):
    t=tokens(page)
    rows=[]
    for foreground,background,minimum in [["ink","bg",4.5],["ink","panel",4.5],["ink","rail",4.5],["muted","bg",4.5],["muted","panel",4.5],["muted","rail",4.5],["gold","bg",4.5],["gold","panel",4.5],["gold","rail",4.5],["green","bg",4.5],["green","panel",4.5],["green","rail",4.5],["error","bg",4.5],["error","panel",4.5],["error","rail",4.5],["warn","bg",4.5],["warn","panel",4.5],["warn","rail",4.5],["action-ink","gold",4.5],["gold","soft",4.5],["line","panel",3],["line","bg",3],["line","rail",3]]:
        ratio=contrast(t[foreground],t[background])
        rows.append([foreground,background,round(ratio,2),minimum])
        require(ratio>=minimum,f"{design} {foreground}/{background}: {ratio}")
    return rows
def storage(page):
    return page.evaluate("Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]))")
fixture={"aoe4.done.v1":[0,2],"aoe4.journal.v1":{"day0":True,"note":"Nota sintética P1","tacticalFirst":{"0":{"first":[0,1]}},"practiceRuns":[]},"aoe4.build.v1":[0,2],"aoe4.attempts.v1":[{"f":"4:10","i":15,"l":0}],"aoe4.decisions.v1":{"0":True},"aoe4.civPractice.v1":{},"aoe4.matchupSelection.v1":{"own":"Ingleses","enemy":"Mongóis"},"aoe4.matchupPractice.v1":{}}
with tempfile.TemporaryDirectory() as temp:
    legacy=Path(temp)
    (legacy/"index.html").write_bytes(git_bytes("index.html"))
    for name in DATA:
        raw=git_bytes(name)
        require((ROOT/name).read_bytes()==raw,"protected blob changed: "+name)
        (legacy/name).write_bytes(raw)
    base_html=(legacy/"index.html").read_text()
    new_html=(ROOT/"index.html").read_text()
    require(base_html[base_html.index("const lessons="):base_html.index("function render(){")]==new_html[new_html.index("const lessons="):new_html.index("// Prévia P1")],"inline data/function regression")
    baseline_server,baseline_url=serve(legacy)
    pilot_server,pilot_url=serve(ROOT)
    report={}
    with sync_playwright() as p:
        browser=p.chromium.launch()
        for width,height in [(1280,900),(390,844),(320,844)]:
            for route in ["home","lesson/0"]:
                old=browser.new_page(viewport={"width":width,"height":height},device_scale_factor=1)
                load(old,baseline_url,route)
                original=snapshot(old)
                slug=route.replace("/","-")
                old.screenshot(path=OUT/f"legacy-{slug}-{width}.png",full_page=True)
                if route=="lesson/0":
                    old.locator("#lessonTheory summary").click()
                    old.screenshot(path=OUT/f"legacy-theory-{width}.png",full_page=True)
                old.close()
                for design in ["campo","atlas"]:
                    page=browser.new_page(viewport={"width":width,"height":height},device_scale_factor=1)
                    errors=[]
                    page.on("pageerror",lambda error:errors.append(str(error)))
                    load(page,pilot_url+"?design="+design,route)
                    require(snapshot(page)==original,f"main content differs {design} {route}")
                    require(page.evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"),f"overflow {design} {route} {width}")
                    require(page.locator(".brand-"+design).is_visible(),"brand visible")
                    report[design]=check_palette(page,design)
                    page.screenshot(path=OUT/f"{design}-{slug}-{width}.png",full_page=True)
                    if route=="lesson/0":
                        page.locator("#lessonTheory summary").click()
                        require(page.locator("#lessonTheory").get_attribute("open") is not None,"theory expandable")
                        require(page.evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"),"theory overflow")
                        page.screenshot(path=OUT/f"{design}-theory-{width}.png",full_page=True)
                    if width<=720:
                        require(not page.locator("#nav").is_visible(),"mobile collapsed")
                        page.locator("#pilotMenu").focus()
                        page.keyboard.press("Enter")
                        require(page.locator("#nav").is_visible(),"keyboard menu")
                        require(page.locator("#nav button").count()==14,"all nav entries")
                        page.keyboard.press("Enter")
                        require(not page.locator("#nav").is_visible(),"keyboard menu close")
                    if route=="lesson/0":
                        page.locator("#deepMission").check()
                    saved=storage(page)
                    page.locator("#designChoice").select_option("legacy")
                    require(snapshot(page)==original,"original content after switch")
                    if route=="lesson/0":
                        require(page.locator("#deepMission").is_checked(),"switch lost checkbox")
                        require(page.locator("#lessonTheory").get_attribute("open") is not None,"switch closed theory")
                    require(storage(page)==saved,"switch wrote storage")
                    require(not errors,f"browser errors: {errors}")
                    page.close()
        ctx=browser.new_context(viewport={"width":1280,"height":900})
        page=ctx.new_page()
        load(page,pilot_url+"?design=campo","home")
        page.evaluate("(data)=>Object.entries(data).forEach(([k,v])=>localStorage.setItem(k,JSON.stringify(v)))",fixture)
        page.reload()
        require("2 / 20" in page.locator("#progressText").inner_text(),"legacy progress")
        previous=storage(page)
        page.locator("#designChoice").select_option("atlas")
        require(storage(page)==previous,"legacy keys mutated")
        page.reload()
        require(page.locator("#designChoice").input_value()=="atlas","URL preference")
        require(storage(page)==previous,"reload mutated keys")
        load(page,pilot_url+"?design=atlas","training")
        require(page.locator("#note").input_value()=="Nota sintética P1","legacy note")
        require(page.evaluate("!document.body.hasAttribute('data-pilot')"), "nonpilot route styled")
        ctx.close()
        browser.close()
    baseline_server.shutdown()
    pilot_server.shutdown()
(OUT/"contrast.json").write_text(json.dumps(report,indent=2))
print("PASS exact legacy main content, six protected blobs, both palettes, 27 screenshots, keyboard menu, URL preference and legacy storage",flush=True)
