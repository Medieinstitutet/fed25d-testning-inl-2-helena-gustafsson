# Testning – inlämning 1

## Så kör du testerna

Installera först: `npm install`

Starta appen med `npm run dev` och kör sedan i en ny terminal:

- **Se testerna i webbläsaren:** `npm run cypress`
- **Hela testsviten på en gång:** `npx cypress run`

## Testtabell

| Testfil              | Typ | Vad testas                   | Vad mockas          |
| -------------------- | --- | ---------------------------- | ------------------- |
| `create-task.cy.ts`  | E2E | Skapa uppgift                | Inget (riktigt API) |
| `edit-task.cy.ts`    | E2E | Redigera uppgift             | Inget (riktigt API) |
| `delete-task.cy.ts`  | E2E | Ta bort uppgift              | Inget (riktigt API) |
| `filter-tasks.cy.ts` | E2E | Filtrera på kategori         | Inget (riktigt API) |
| `empty-form.cy.ts`   | E2E | Negativt fall: tomt formulär | Inget (riktigt API) |

## Vad varje test gör

### Skapa uppgift (`create-task.cy.ts`)

Testet följer appens flöde: startsidan → Create Task → fyller i titel, kategori, status, prioritet och notes → Add Task. Det kontrollerar att bekräftelsen "Task added successfully!" visas och att appen sedan går till detaljsidan med den nya uppgiften. Appen väntar 3 sekunder innan den byter sida, därför har kontrollen av detaljsidan en timeout på 10 sekunder i stället för Cypress standard på 4. Det är ingen fast paus, testet går vidare så fort rubriken syns.

![Skärmdump: E2E-test för att skapa en uppgift](docs/screenshots/e2e-create-task.png)

### Redigera uppgift (`edit-task.cy.ts`)

Testet skapar en egen uppgift direkt via API:et (`cy.createE2ETask`), öppnar den, klickar Edit, byter titel och sparar. Det kontrollerar att "Task updated successfully!" visas och att detaljsidan sedan visar den nya titeln. Uppgiften skapas via API:et eftersom formuläret redan testas i Skapa-testet. Det gör testet snabbare och oberoende av andra tester.

![Skärmdump: E2E-test för att redigera en uppgift](docs/screenshots/e2e-edit-task.png)

### Ta bort uppgift (`delete-task.cy.ts`)

Testet skapar en egen uppgift direkt via API:et (`cy.createE2ETask`), öppnar den, klickar Delete och bekräftar. Det kontrollerar att "Task deleted successfully!" visas, att appen går tillbaka till startsidan och att uppgiften är borta. Borttagningen kontrolleras först via API:et och sedan i listan, så att testet inte kan bli grönt bara för att listan inte hunnit ladda.

![Skärmdump: E2E-test för att ta bort en uppgift](docs/screenshots/e2e-delete-task.png)

### Filtrera på kategori (`filter-tasks.cy.ts`)

Testet skapar två egna uppgifter via API:et, en i School och en i Cats. Det kontrollerar först att båda syns, väljer sedan School i filtret och kontrollerar att bara School-uppgiften syns. Båda kontrolleras före filtreringen, så att testet bevisar att det är filtret som döljer Cats-uppgiften.

![Skärmdump: E2E-test för filtret på kategori](docs/screenshots/e2e-filter-tasks.png)

### Negativt fall: tomt formulär (`empty-form.cy.ts`)

Testet går till formuläret och klickar Add Task utan att fylla i något. Det kontrollerar att ett felmeddelande visas under vart och ett av de fem obligatoriska fälten, och att appen stannar på `/tasks/new`, alltså att inget sparades. Varje felmeddelande har ett eget `data-cy`, så om kontrollen av ett enda fält tas bort i valideringen blir testet rött. Bannern högst upp kontrolleras inte, eftersom den försvinner av sig själv efter 4 sekunder.

![Skärmdump: E2E-test för tomt formulär](docs/screenshots/e2e-empty-form.png)

## Buggen (inlagd): inget felmeddelande när titeln saknades

Jag skapade buggen själv genom att ändra i appens kod. Jag kommenterade bort raden som kontrollerar titeln i `TaskForm.tsx`, för att visa att testet hittar felet.

**Test som misslyckades:** `empty-form.cy.ts`. Testet blev rött, eftersom felmeddelandet under titelfältet inte visades.

![Rött test: felmeddelandet för titeln saknas](docs/screenshots/e2e-bug-title-red.png)

**Orsak:** Kontrollen av titeln var bortkommenterad. Formuläret sparades ändå inte, eftersom de andra fälten var tomma, men användaren fick inget besked om att titeln saknades.

**Åtgärd:** Jag lade tillbaka raden. Testet blev grönt och felmeddelandet syns under titelfältet igen.

![Grönt test: felmeddelandet för titeln visas](docs/screenshots/e2e-bug-title-green.png)

## Extra bugg: 404 vid omladdning på Vercel (ett riktigt fel)

Det här var ett riktigt fel i appen, inte något som jag hade lagt in. Appen fungerade lokalt, men på live-sidan kom felet 404 när man laddade om en uppgift. Jag bekräftade felet i webbläsaren och med ett test, och sedan åtgärdade jag det.

**Test som misslyckades:** `edit-task.cy.ts`, när jag körde det mot live-sidan i stället för lokalt. Testet blev rött med felet 404.

![404 i webbläsaren efter omladdning](docs/screenshots/vercel-404-after-reload.png)

![Rött test: 404 på live-sidan](docs/screenshots/vercel-e2e-red-404-error.png)

**Orsak:** Appen har bara en riktig sida, `index.html`. När man laddade om en uppgift letade Vercel efter en fil som inte finns. Lokalt syntes felet inte, eftersom Vite svarar med `index.html` automatiskt.

**Åtgärd:** Jag lade till filen `vercel.json`, som skickar alla adresser till `index.html`. Sedan blev testet grönt.

![Grönt test på live-sidan](docs/screenshots/vercel-e2e-green.png)

## Varför Cypress?

Jag valde Cypress eftersom det var det enda E2E-verktyget som hade en egen videogenomgång i kursen (30 min). Det kändes lättast, eftersom jag inte kan några andra testverktyg. Det var också lätt att använda i både inlämning 1 och 2. Det är bra att man ser testet utföras: man ser när det klickar sig igenom appen, och man får en lista med alla steg och resultatet.

## Kvalitetstekniker

- **ESLint:** ESLint hittar slarvfel som jag själv missar. Den fanns redan i projektet, och jag ville att den skulle köras automatiskt och inte bara när jag kom ihåg det.
- **Prettier:** Jag valde Prettier eftersom jag gillar när koden är prydlig och konsekvent. Jag saknade det verkligen i min inlämning i ramverkskursen (Save My Life i React). Även om jag försökte indentera själv blev det massa fel.
- **Husky:** Ingen commit går igenom om testerna är röda, eller om det finns oformaterade filer (Prettier) eller fel i koden (ESLint). I kursens exempel körs bara testerna, och AI föreslog att även köra ESLint. Jag lade själv till Prettier i kontrollen, eftersom fyra filer hade committats oformaterade utan att något stoppade dem.

## AI i arbetet

### Vad som fungerade bra

Allt var nytt, så AI fick vara min lärare. Jag skulle nog aldrig ha kunnat göra alla dessa tester på 3 veckor utan stöttning och guidning. Vi gick igenom alla testerna: vad som skulle testas, med vilket verktyg, hur testerna skulle skrivas och syftet. Jag ställde frågor tills jag förstod, och jag behöll kontrollen genom att sätta regler i min prompt, dubbelkolla och granska. Jag körde inget test förrän jag förstod vad som skulle testas och varför.

### Vad jag fick ändra eller rätta

- **En kontroll som alltid blev grön:** I `delete-task.cy.ts` skulle kontrollen visa att uppgiften var borta, men den blev grön även om uppgiften skulle ha funnits kvar. Den letade efter en uppgift med bara ett id, men uppgifterna i API:et har även titel, kategori, m.m. Därför hittade den aldrig någon. Så jag fick ändra testet: nu granskar och jämför testet id:t från alla uppgifter och kontrollerar att den borttagna uppgiftens id inte finns med. Efter rådfrågning av AI valde jag att ändra från `should` till `expect`, eftersom det var den enklaste lösningen och låg närmast kursen. Det är också på samma sätt som i Cypress dokumentation.
- **Testdata och namn:** Jag bestämde vad testuppgifterna skulle innehålla: rubrik, notes och kategorier. Jag bytte även t.ex. namnet `success-message` till `delete-success-message`, så att det tydligt skulle synas vad meddelandet gällde.
- **Kod utan mitt godkännande:** En gång lade AI in kod (städkommandot `cy.deleteE2ETasks`) utan att jag hade godkänt den. Jag granskade den i efterhand, fick den förklarad rad för rad och valde att behålla den. Efter det bad jag att regeln om mitt godkännande skulle stå tydligt i prompten. Jag hade väldigt många regler i min prompt för chatten så AI skulle veta exakt hur jag ville jobba, och även när jag kände att AI stressade att gå vidare med nästa steg, så sa jag stopp, för jag ville inte gå vidare utan att jag hunnit ställa alla mina följdfrågor och förstått allt. Sedan fick jag byta chatt flera gånger om dagen, eftersom jag ställde så många frågor, och ju längre en chatt är igång desto större risk för fel, och vid ett flertal tillfällen hittade jag och AI små misstag i min arbetslogg som jag förde parallellt med testningskursen.

## Skärmdump: alla E2E-tester gröna

Hela sviten kördes med `npx cypress run --headed --browser chrome`. De fem första filerna är testerna i inlämning 1. `mocked-api.cy.ts` hör till inlämning 2, och `tasks.cy.ts` kontrollerar bara att startsidan laddas.

![Grönt: 10 av 10 E2E-tester](docs/screenshots/e2e-all-green.png)
