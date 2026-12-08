"""
Recorrido automático de la interfaz de VindeX (Playwright + Chrome).

Uso:
    python3 -m http.server 8080          # en la raíz del proyecto, en otra terminal
    python3 tests/ui/recorrido.py        # variables opcionales: BASE, CHROME

Fija la fecha del navegador al 8 de diciembre de 2026, 09:00, para que los resultados no dependan del día en que se ejecute.
Cada comprobación imprime OK o FALLA; si hay alguna falla el programa termina con código 1.
"""
import asyncio, datetime, json, os, sys
from playwright.async_api import async_playwright

BASE = os.environ.get("BASE", "http://localhost:8080/index.html")
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
AHORA = datetime.datetime(2026, 12, 8, 9, 0, 0)
resultados = []

def chk(id_, descripcion, condicion):
    resultados.append((id_, descripcion, bool(condicion)))
    print(("OK    " if condicion else "FALLA ") + f"{id_}  {descripcion}")

def perfil(**kw):
    p = {"nombre": "Luis", "terminos": "2026-12-08", "cumple": "", "ajustes": {"avisos": True, "adornos": True}}
    p.update(kw)
    return p

def estado(**kw):
    e = {"version": 1, "perfil": perfil(), "tareas": [], "eventos": [], "habitos": [], "notas": "", "avisosDados": []}
    e.update(kw)
    return e

async def nuevo(b, st=None):
    ctx = await b.new_context(viewport={"width": 390, "height": 844}, locale="es-MX")
    await ctx.clock.install(time=AHORA)
    if st is not None:
        await ctx.add_init_script("if(!localStorage.getItem('vindex'))localStorage.setItem('vindex',%s)" % json.dumps(json.dumps(st)))
    pg = await ctx.new_page()
    pg.errores = []
    pg.on("pageerror", lambda e: pg.errores.append(str(e)))
    return ctx, pg

async def ir(pg, ruta):
    await pg.goto(f"{BASE}#{ruta}")

async def texto(pg, sel):
    return (await pg.inner_text(sel)).strip()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])

        # ---------------------------------------------------------------- Bienvenida (RF-07)
        ctx, pg = await nuevo(b)
        await ir(pg, "/tareas")
        await pg.wait_for_selector("#form-bienvenida")
        chk("RF-07-1", "Sin aceptar términos, una ruta privada lleva a Bienvenida", pg.url.endswith("#/bienvenida"))
        chk("RF-07-2", "Empezar está desactivado al inicio", await pg.is_disabled("#b-empezar"))
        await pg.fill("#b-nombre", "Luis")
        chk("RF-07-3", "Con nombre pero sin casilla sigue desactivado", await pg.is_disabled("#b-empezar"))
        await pg.click("#b-terminos")
        chk("RF-07-4", "Con nombre y casilla se activa", not await pg.is_disabled("#b-empezar"))
        await pg.select_option("#b-dia", "31"); await pg.select_option("#b-mes", "2")
        await pg.click("#b-empezar")
        chk("RF-07-5", "Un cumpleaños que no existe (31 de febrero) se rechaza", "fecha" in await texto(pg, "#b-err-cumple"))
        await pg.select_option("#b-dia", "8"); await pg.select_option("#b-mes", "12")
        await pg.click("#b-empezar")
        await pg.wait_for_selector("text=Hola, Luis")
        chk("RF-07-6", "Empezar lleva a Inicio con el saludo", pg.url.endswith("#/inicio"))
        chk("RF-05-1", "El día del cumpleaños se muestra una felicitación", await pg.locator("text=Feliz cumpleaños").count() == 1)
        g = json.loads(await pg.evaluate("localStorage.getItem('vindex')"))
        chk("RF-07-7", "Se guarda nombre, cumpleaños (solo día y mes) y fecha de aceptación", (g["perfil"]["nombre"], g["perfil"]["cumple"], g["perfil"]["terminos"]) == ("Luis", "12-08", "2026-12-08"))
        await ir(pg, "/bienvenida"); await pg.wait_for_selector("text=Hola, Luis")
        chk("RF-07-8", "Con términos aceptados, Bienvenida ya no vuelve a aparecer", pg.url.endswith("#/inicio"))
        await ctx.close()

        # ---------------------------------------------------------------- Tareas (RF-01)
        ctx, pg = await nuevo(b, estado())
        await ir(pg, "/tareas/nueva"); await pg.wait_for_selector("#form-tarea")
        await pg.click("button:has-text('Guardar')")
        chk("RF-01-1", "No se guarda una tarea sin título", "título" in await texto(pg, "#t-err-titulo"))
        await pg.fill("#t-titulo", "Entregar análisis"); await pg.fill("#t-inicio", "2026-12-01"); await pg.fill("#t-limite", "2026-12-07")
        await pg.click("[data-prio=alta]"); await pg.click("button:has-text('Guardar')")
        await pg.wait_for_selector("text=Entregar análisis")
        chk("RF-01-2", "La tarea guardada aparece en Vencidas (RN-01)", await pg.locator("h2:has-text('Vencidas')").count() == 1 and await pg.locator(".item-late").count() == 1)
        for t, l in [("Estudiar SQL", "2026-12-09"), ("Comprar libreta", "2026-12-30"), ("<b>x</b>", "")]:
            await pg.click("text=Nueva tarea"); await pg.fill("#t-titulo", t)
            if l: await pg.fill("#t-limite", l)
            await pg.click("button:has-text('Guardar')")
        await pg.wait_for_selector("text=Estudiar SQL")
        chk("RF-01-3", "Hay secciones A vencer y Pendientes", await pg.locator("h2:has-text('A vencer')").count() == 1 and await pg.locator("h2:has-text('Pendientes')").count() == 1)
        chk("RF-01-4", "El texto escrito por el usuario se escapa (no se ejecuta como HTML)", await pg.locator("main b").count() == 0)
        await pg.click("[data-hecha] >> nth=0")
        chk("RF-01-5", "Al completar una tarea pasa a Hechas", await pg.locator("h2:has-text('Hechas')").count() == 1)
        await pg.click(".cal button.d.has >> nth=0")
        chk("RF-01-6", "Elegir un día del calendario filtra las tareas de ese día", await pg.locator("h2:has-text('Tareas del')").count() == 1)
        await pg.click("button:has-text('Ver todas')")
        await pg.fill("#notas-rapidas", "comprar leche")
        await pg.reload(); await pg.wait_for_selector("text=Estudiar SQL")
        chk("RF-01-7", "Las tareas y las notas rápidas siguen ahí después de recargar (RNF-04)", await pg.input_value("#notas-rapidas") == "comprar leche")
        await pg.click("[data-editar] >> nth=0"); await pg.wait_for_selector("#form-tarea")
        await pg.fill("#t-titulo", "Estudiar SQL (editada)"); await pg.click("button:has-text('Guardar')")
        await pg.wait_for_selector("text=Estudiar SQL (editada)")
        chk("RF-01-8", "Editar una tarea cambia sus datos", True)
        await pg.click("[data-editar] >> text=Estudiar SQL (editada)"); await pg.click("#t-eliminar"); await pg.click("[data-si]")
        await pg.wait_for_selector("#notas-rapidas")
        chk("RF-01-9", "Eliminar con confirmación quita la tarea", await pg.locator("text=Estudiar SQL (editada)").count() == 0)
        await pg.click("text=Nueva tarea"); await pg.fill("#t-titulo", "x"); await pg.fill("#t-inicio", "2026-12-10"); await pg.fill("#t-limite", "2026-12-09")
        await pg.click("button:has-text('Guardar')")
        chk("RN-13-1", "La fecha límite no puede ser anterior al inicio", "anterior" in await texto(pg, "#t-err-limite"))
        await ctx.close()

        # ---------------------------------------------------------------- Hábitos (RF-04)
        H = lambda i, n, d, c, ini="2026-11-01": {"id": i, "nombre": n, "dias": d, "hora": "20:00", "minutos": 20, "inicio": ini, "fin": "", "aviso": False, "notas": "", "cumplidos": c}
        ctx, pg = await nuevo(b, estado(habitos=[
            H("a", "Leer 20 minutos", [0, 1, 2, 3, 4, 5, 6], ["2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07"]),
            H("b", "Hacer ejercicio", [1, 3, 5], ["2026-12-02", "2026-12-04", "2026-12-07"]),
            H("c", "Meditar", [0, 1, 2, 3, 4, 5, 6], ["2026-12-08"]),
            H("d", "Estudiar", [1, 2, 3, 4, 5], [], "2026-12-08")]))
        await ir(pg, "/habitos"); await pg.wait_for_selector("text=Avance de hoy")
        chk("RF-04-1", "El avance de hoy cuenta solo los hábitos que tocan (martes: 1 de 3)", await texto(pg, ".row.between strong") == "1 de 3")
        chk("RF-04-2", "Racha de 6 días en peligro (RN-12)", await pg.locator(".badge-soon").count() == 1 and "Racha de 6 días" in await texto(pg, "[data-editar-habito=a] .m"))
        chk("RF-04-3", "El hábito de lunes, miércoles y viernes aparece en Otros días", await pg.locator("h2:has-text('Otros días')").count() == 1)
        await pg.click("[data-marcar=a]")
        chk("RF-04-4", "Marcar hoy sube la racha a 7 y quita el peligro", "Racha de 7 días" in await texto(pg, "[data-editar-habito=a] .m") and await pg.locator(".badge-soon").count() == 0)
        await pg.click("[data-marcar=a]")
        chk("RF-04-5", "Se puede desmarcar", await pg.locator(".badge-soon").count() == 1)
        await ir(pg, "/habitos/agregar"); await pg.wait_for_selector("text=Escoge o crea un hábito")
        await pg.click("text=Hacer ejercicio"); await pg.wait_for_selector("#form-habito")
        chk("RF-04-6", "La plantilla Hacer ejercicio trae lunes, miércoles y viernes", await pg.input_value("#h-nombre") == "Hacer ejercicio" and await pg.locator(".day.on").count() == 3)
        await pg.fill("#h-nombre", " "); await pg.click("button:has-text('Guardar')")
        chk("RF-04-7", "No se guarda un hábito sin nombre", "nombre" in await texto(pg, "#h-err-nombre"))
        await pg.fill("#h-nombre", "Correr")
        for i in (1, 3, 5): await pg.click(f"[data-dia='{i}']")
        await pg.click("button:has-text('Guardar')")
        chk("RF-04-8", "No se guarda un hábito sin días", "día" in await texto(pg, "#h-err-dias"))
        await pg.click("[data-dia='2']"); await pg.click("button:has-text('Guardar')"); await pg.wait_for_selector("text=Correr")
        chk("RF-04-9", "El hábito nuevo (martes) aparece hoy", await pg.locator("[data-editar-habito] .t:has-text('Correr')").count() == 1)
        await ir(pg, "/inicio"); await pg.wait_for_selector("text=Hábitos de hoy")
        chk("RF-05-2", "Inicio muestra la racha en peligro", await pg.locator("text=¡no la pierdas!").count() == 1)
        await ctx.close()

        # ---------------------------------------------------------------- Eventos y avisos (RF-02, RF-03)
        ctx, pg = await nuevo(b, estado(avisosDados=[], eventos=[
            {"id": "p", "titulo": "Entrega de avance", "inicio": "2026-12-07T17:00", "fin": "", "lugar": "", "notas": "", "importante": False, "avisos": ["1d", "1h"]},
            {"id": "s", "titulo": "Revisión con el profesor", "inicio": "2026-12-08T09:30", "fin": "", "lugar": "Aula 3", "notas": "", "importante": False, "avisos": ["1h"]},
            {"id": "i", "titulo": "Presentación del proyecto", "inicio": "2026-12-26T10:00", "fin": "2026-12-26T11:30", "lugar": "", "notas": "", "importante": True, "avisos": ["3d", "1d", "1h"]}]))
        await ir(pg, "/eventos"); await pg.wait_for_selector("text=Próximos")
        chk("RF-03-1", "A las 09:00 avisa del evento de las 09:30 (aviso de 1 hora)", "empieza en 30 minutos" in await texto(pg, ".toast"))
        dados = json.loads(await pg.evaluate("localStorage.getItem('vindex')"))["avisosDados"]
        chk("RF-03-2", "Solo se dispara ese aviso (los demás eventos no tocan todavía)", dados == ["e|s|1h"])
        await pg.reload(); await pg.wait_for_selector("text=Próximos"); await pg.wait_for_timeout(300)
        chk("RF-03-3", "El aviso no se repite al recargar", await pg.locator(".toast").count() == 0)
        chk("RF-02-1", "Los eventos pasados van en Ya pasaron y los importantes se distinguen", await pg.locator("h2:has-text('Ya pasaron')").count() == 1 and await pg.locator(".badge-imp").count() == 1)
        await ir(pg, "/inicio"); await pg.wait_for_selector("text=Eventos próximos")
        chk("RF-05-3", "Inicio muestra los eventos de hoy y de los próximos 2 días", await pg.locator("[data-editar-evento]").count() == 1)
        await ir(pg, "/eventos/nuevo"); await pg.wait_for_selector("#form-evento")
        chk("RN-08-1", "Avisos predeterminados: 1 hora y 1 día", await pg.locator("[data-aviso].on").count() == 2)
        await pg.click("#e-imp")
        chk("RN-08-2", "Marcar importante agrega el aviso de 3 días", await pg.locator("[data-aviso='3d'].on").count() == 1)
        await pg.click("button:has-text('Guardar')")
        chk("RF-02-2", "No se guarda un evento sin título", "título" in await texto(pg, "#e-err-titulo"))
        await pg.fill("#e-titulo", "Clase"); await pg.fill("#e-ini-f", "")
        await pg.click("button:has-text('Guardar')")
        chk("RN-05-1", "Un evento sin fecha de inicio no se guarda", "inicio" in await texto(pg, "#e-err-inicio"))
        await pg.fill("#e-ini-f", "2026-12-15"); await pg.fill("#e-fin-f", "2026-12-15"); await pg.fill("#e-fin-h", "09:00"); await pg.fill("#e-ini-h", "10:00")
        await pg.click("button:has-text('Guardar')")
        chk("RN-13-2", "El fin no puede ser anterior al inicio", "anterior" in await texto(pg, "#e-err-fin"))
        await pg.fill("#e-fin-h", "12:00"); await pg.click("button:has-text('Guardar')"); await pg.wait_for_selector("text=Clase")
        chk("RF-02-3", "Un evento válido se guarda y aparece en la lista", True)
        await ctx.close()

        # ---------------------------------------------------------------- Reportes (RF-06)
        ctx, pg = await nuevo(b, estado(
            tareas=[{"id": "1", "titulo": "A", "inicio": "", "limite": "2026-12-05", "prioridad": "alta", "notas": "", "hecha": False},
                    {"id": "2", "titulo": "B", "inicio": "", "limite": "2026-12-02", "prioridad": "media", "notas": "", "hecha": True},
                    {"id": "3", "titulo": "C", "inicio": "", "limite": "2026-12-20", "prioridad": "media", "notas": "", "hecha": False}],
            eventos=[{"id": "e", "titulo": "Entrega", "inicio": "2026-12-03T17:00", "fin": "", "lugar": "", "notas": "", "importante": False, "avisos": []}],
            habitos=[H("a", "Leer", [0, 1, 2, 3, 4, 5, 6], ["2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07"]),
                     H("b", "Ejercicio", [1, 3, 5], ["2026-12-02", "2026-12-04"]),
                     H("c", "Estudiar", [1, 2, 3, 4, 5], [], "2026-12-01")]))
        await ir(pg, "/reportes/habitos"); await pg.wait_for_selector("text=de tus hábitos cumplidos")
        chk("RF-06-1", "Cumplimiento de diciembre: 9 de 17 días = 53% (RN-06)", (await texto(pg, ".card-pink")).startswith("53%"))
        chk("RF-06-2", "Con 53% el mensaje es de ánimo (RN-07)", "buen camino" in await texto(pg, ".card-pink"))
        chk("RF-06-3", "Hay una barra por hábito y se muestra la mejor racha", await pg.locator("[role=progressbar]").count() == 3 and "7 días" in await pg.inner_text("main"))
        await ir(pg, "/reportes/general"); await pg.wait_for_selector("text=tareas hechas")
        cifras = [await texto(pg, f"div[style*='font-size:28px'] >> nth={i}") for i in range(4)]
        chk("RF-06-4", "Reporte general: 1 de 3 tareas, 1 evento, 53%, 7 días", cifras == ["1 de 3", "1", "53%", "7 días"])
        await ir(pg, "/reportes/tareas"); await pg.wait_for_selector("text=Hechas")
        leyenda = await texto(pg, ".pastel + div")
        chk("RF-06-5", "Reporte de tareas: hechas 1, vencidas 1, próximas 1", all(x in leyenda for x in ("Hechas · 1", "Vencidas · 1", "Próximas · 1")))
        await ir(pg, "/reportes/eventos"); await pg.wait_for_selector("text=ya pasaron")
        chk("RF-06-6", "Reporte de eventos separa los que pasaron", await pg.locator("h2:has-text('Ya pasaron')").count() == 1)
        chk("RF-06-7", "No se puede ir a un mes futuro", await pg.is_disabled("[data-mes='1']"))
        await ctx.close()

        # ---------------------------------------------------------------- Ajustes y borrado (RF-08)
        ctx, pg = await nuevo(b, estado(tareas=[{"id": "1", "titulo": "A", "inicio": "", "limite": "", "prioridad": "media", "notas": "", "hecha": False}]))
        await ir(pg, "/ajustes"); await pg.wait_for_selector("#form-ajustes")
        await pg.fill("#a-nombre", "Luisito"); await pg.click("#a-adornos"); await pg.click("button:has-text('Guardar')")
        chk("RF-08-1", "Cambiar el nombre y apagar los pétalos se guarda", await pg.locator(".petal").count() == 0 and json.loads(await pg.evaluate("localStorage.getItem('vindex')"))["perfil"]["nombre"] == "Luisito")
        await pg.click("#a-borrar")
        chk("RF-08-2", "Borrar mis datos pide confirmación", await pg.locator("[role=alertdialog]").count() == 1)
        await pg.click("[data-no]")
        chk("RF-08-3", "Cancelar no borra nada", await pg.evaluate("!!localStorage.getItem('vindex')"))
        await pg.click("#a-borrar"); await pg.click("[data-si]"); await pg.wait_for_selector("#form-bienvenida")
        chk("RF-08-4", "Confirmar borra todo y vuelve a Bienvenida (RN-10)", await pg.evaluate("localStorage.getItem('vindex')") is None)
        await ctx.close()

        # ---------------------------------------------------------------- Extra de cierre (RF-10)
        ctx, pg = await nuevo(b)
        await ir(pg, "/bienvenida"); await pg.wait_for_selector("#form-bienvenida")
        chk("RF-10-1", "La bienvenida muestra la escena animada", await pg.locator("[data-kitsune-cerezo]").count() == 1)
        await pg.fill("#b-nombre", "Luis"); await pg.fill("#b-kitsune", "Kiri"); await pg.click("#b-terminos"); await pg.click("#b-empezar")
        await pg.wait_for_selector("text=Hola, Luis")
        chk("RF-10-2", "El nombre opcional del kitsune se guarda y aparece en Inicio", json.loads(await pg.evaluate("localStorage.getItem('vindex')"))["perfil"]["kitsune"] == "Kiri" and "Kiri" in await texto(pg, ".kitsune-card"))
        chk("RF-10-3", "Los pétalos de fondo caen en una capa global", await pg.locator("#petalos .petal").count() == 14)
        await pg.click("[data-kitsune]")
        chk("RF-10-4", "Tocar al kitsune lo hace saludar y lanza lluvia de pétalos", "te saluda" in await texto(pg, "[data-kitsune-msg]") and await pg.locator("#petalos .petal").count() == 28)
        await ctx.close()

        ctx, pg = await nuevo(b, estado(perfil=perfil(kitsune=""), tareas=[{"id": "1", "titulo": "A", "inicio": "", "limite": "2026-12-05", "prioridad": "alta", "notas": "", "hecha": False}],
            habitos=[H("a", "Leer", [0, 1, 2, 3, 4, 5, 6], ["2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08"])]))
        await ir(pg, "/inicio"); await pg.wait_for_selector("[data-kitsune]")
        chk("RF-10-5", "Con una tarea vencida el kitsune está atento y se llama Kitsune por defecto", "Kitsune" in await texto(pg, ".kitsune-card") and "atento" in await texto(pg, "[data-kitsune-msg]"))
        await ir(pg, "/habitos"); await pg.wait_for_selector("text=Avance de hoy")
        chk("RF-10-6", "En Hábitos el kitsune tiene 4 colas (racha de 4 días)", "4 colas" in await texto(pg, ".kitsune-card"))
        await ir(pg, "/tareas"); await pg.wait_for_selector(".kitsune-mini")
        chk("RF-10-8", "En Tareas el kitsune avisa de la tarea vencida", "vencida" in await texto(pg, ".kitsune-mini"))
        await ir(pg, "/eventos"); await pg.wait_for_selector(".kitsune-mini")
        chk("RF-10-9", "En Eventos comenta que no hay eventos", "No hay eventos" in await texto(pg, ".kitsune-mini"))
        await ir(pg, "/reportes/habitos"); await pg.wait_for_selector(".kitsune-mini")
        chk("RF-10-10", "En el reporte de hábitos reacciona al cumplimiento", await pg.locator(".kitsune-mini").count() == 1)
        await ir(pg, "/ajustes"); await pg.wait_for_selector("#form-ajustes")
        await pg.click("#a-kitsune"); await pg.click("button:has-text('Guardar')")
        await ir(pg, "/inicio"); await pg.wait_for_selector("text=Hola, Luis")
        chk("RF-10-7", "Con el interruptor apagado el kitsune desaparece y la app sigue igual (RF-10)", await pg.locator(".kitsune-card").count() == 0 and await pg.locator("text=Hoy y vencidas").count() == 1)
        await ctx.close()

        # ---------------------------------------------------------------- Menú, sin conexión y accesibilidad
        ctx, pg = await nuevo(b, estado())
        await ir(pg, "/tareas"); await pg.wait_for_selector("text=Nueva tarea")
        await pg.click("[data-act=menu]")
        chk("NAV-1", "El menú tiene 7 destinos más Borrar mis datos", await pg.locator(".navitem").count() == 8)
        await pg.keyboard.press("Escape")
        chk("NAV-2", "Escape cierra el menú", await pg.locator(".drawer").count() == 0)
        chk("RNF-03-1", "No hay desbordamiento horizontal en 390 px", await pg.evaluate("document.documentElement.scrollWidth - innerWidth") == 0)
        sin_nombre = await pg.evaluate("[...document.querySelectorAll('button')].filter(b => !(b.innerText.trim() || b.getAttribute('aria-label') || b.getAttribute('aria-labelledby'))).length")
        chk("RNF-05-1", "Todos los botones tienen nombre accesible", sin_nombre == 0)
        await pg.wait_for_timeout(1500)
        await ctx.set_offline(True)
        await pg.reload(); await pg.wait_for_selector("text=Nueva tarea", timeout=8000)
        chk("RNF-02-1", "La app abre sin conexión", True)
        chk("ERR-1", "Sin errores de JavaScript durante el recorrido", pg.errores == [])
        await ctx.close()
        await b.close()

    fallas = [r for r in resultados if not r[2]]
    print(f"\n{len(resultados) - len(fallas)} de {len(resultados)} comprobaciones correctas")
    sys.exit(1 if fallas else 0)

asyncio.run(main())
