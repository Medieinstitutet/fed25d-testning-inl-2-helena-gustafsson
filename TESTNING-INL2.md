# Testning – inlämning 2

## Så kör du testerna

Installera först: `npm install`

- **Enhets- och integrationstester:** `npm test`
- **E2E-tester med mockat API (VG):** starta appen med `npm run dev` och kör sedan i en ny terminal `npx cypress run --spec cypress/e2e/mocked-api.cy.ts`

## Testtabell

| Testfil                   | Typ         | Vad testas                                      | Vad mockas                                              |
| ------------------------- | ----------- | ----------------------------------------------- | ------------------------------------------------------- |
| `formatUtils.test.ts`     | Enhet       | capitalize: vanligt ord                         | Inget                                                   |
| `formatUtils.test.ts`     | Enhet       | capitalize: tom sträng                          | Inget                                                   |
| `formatUtils.test.ts`     | Enhet       | formatDate: giltigt datum                       | Inget                                                   |
| `formatUtils.test.ts`     | Enhet       | formatDate: saknat datum                        | Inget                                                   |
| `filterTasks.test.ts`     | Enhet       | filterTasks: en kategori                        | Inget                                                   |
| `filterTasks.test.ts`     | Enhet       | filterTasks: alla filter "All"                  | Inget                                                   |
| `filterTasks.test.ts`     | Enhet       | filterTasks: tom lista                          | Inget                                                   |
| `TaskList.test.tsx`       | Integration | Listan visar uppgifter från API:et              | fetch (`vi.spyOn`)                                      |
| `TaskList.test.tsx`       | Integration | Fel 500 visar felmeddelande                     | fetch (`vi.spyOn`, stub med status 500)                 |
| `TaskForm.test.tsx`       | Integration | Formuläret skickar rätt data                    | addTask (`vi.fn()`)                                     |
| `TaskDetailPage.test.tsx` | Integration | Detaljsidan visar en uppgift                    | fetch (`vi.spyOn`, stub)                                |
| `mocked-api.cy.ts`        | E2E (VG)    | Success: listan visar uppgifterna från fixturen | GET-anropet (`cy.intercept` med fixture)                |
| `mocked-api.cy.ts`        | E2E (VG)    | Serverfel 500 visar felmeddelande               | GET-anropet (`cy.intercept` med statusCode 500)         |
| `mocked-api.cy.ts`        | E2E (VG)    | Tomt svar visar "No tasks found."               | GET-anropet (`cy.intercept` med body [])                |
| `mocked-api.cy.ts`        | E2E (VG)    | Långsamt svar visar "Loading tasks..." först    | GET-anropet (`cy.intercept` med fixture och delay 1000) |

## Vad varje test gör

### Enhet: Gör första bokstaven stor (`formatUtils.test.ts`)

Testerna kontrollerar funktionen `capitalize`, som gör första bokstaven stor. Det första testet ger ett vanligt ord (school blir School). Det andra ger en tom sträng och kontrollerar att funktionen ger tillbaka en tom sträng i stället för att krascha.

![Skärmdump: enhetstester för capitalize](docs/screenshots/unit-format-capitalize.png)

### Enhet: Formatera datum (`formatUtils.test.ts`)

Testerna kontrollerar funktionen `formatDate`, som gör om datumet från API:et till läsbar text. Det första testet ger ett giltigt datum (`2026-10-18T10:37:57.547Z` blir 18 Oct 2026). Det andra ger inget datum alls och kontrollerar att funktionen visar "No deadline" i stället för att krascha. Testdatat har ett klockslag mitt på dagen, så att resultatet blir samma dag oavsett tidszon.

![Skärmdump: enhetstester för formatDate](docs/screenshots/unit-format-date.png)

### Enhet: Filtrera uppgifter (`filterTasks.test.ts`)

Testerna kontrollerar funktionen `filterTasks`, som bestämmer vilka uppgifter som visas i listan utifrån valt filter. Testerna använder två påhittade uppgifter, en i School och en i Cats, så att de inte beror på API:et. Det första testet filtrerar på School och kontrollerar att bara den uppgiften finns kvar. Det andra sätter alla filter till "All" och kontrollerar att båda uppgifterna visas. Det tredje ger en tom lista och kontrollerar att funktionen ger tillbaka en tom lista i stället för att krascha.

![Skärmdump: enhetstester för filterTasks](docs/screenshots/unit-filter-tasks.png)

### Integration: Listan visar uppgifter från API:et (`TaskList.test.tsx`)

Testet kontrollerar att flera delar fungerar tillsammans: `TaskList` hämtar uppgifter med `useTasks`, filtrerar dem med `filterTasks` och visar dem med `TaskItem`. Fetch mockas med `vi.spyOn`, så att testet svarar med två påhittade uppgifter och aldrig går mot det riktiga API:et. Testet kontrollerar först att "Loading tasks..." visas och sedan att texten försvinner och att båda uppgifterna syns. Testet följer lärarens UserList-exempel.

![Skärmdump: integrationstest för TaskList](docs/screenshots/integration-tasklist.png)

### Integration: Formuläret skickar rätt data (`TaskForm.test.tsx`)

Testet kontrollerar att formuläret, dropdown-listorna och valideringen fungerar tillsammans. Funktionen `addTask`, som sparar uppgiften, ersätts med en mock (`vi.fn()`), så att inget skickas till API:et. Testet fyller i titel, kategori, status, prioritet och notes, klickar Add Task och kontrollerar att `addTask` anropas en gång med exakt de värden som fylldes i. Datumet är valfritt och skickas som en tom sträng.

![Skärmdump: integrationstest för TaskForm](docs/screenshots/integration-taskform.png)

### Integration: Detaljsidan visar en uppgift (`TaskDetailPage.test.tsx`)

Testet kontrollerar att detaljsidan läser id:t från adressen, hämtar uppgiften med `useTask` och visar den. Fetch stubbas med `vi.spyOn`, så att testet svarar med en påhittad uppgift och aldrig går mot det riktiga API:et. Testet kontrollerar först att "Loading task..." visas, sedan att titel, kategori, status, prioritet och notes syns, och till sist att fetch anropades med rätt adress. Prioriteten sparas som en siffra (2) och ska visas som Medium.

![Skärmdump: integrationstest för TaskDetailPage](docs/screenshots/integration-taskdetail.png)

### E2E (VG): Success (`mocked-api.cy.ts`)

Testet fångar GET-anropet med `cy.intercept` och svarar med tre uppgifter från fixturen `tasks.json`. Det väntar på anropet med `cy.wait('@getTasks')` i stället för en fast väntetid och kontrollerar att listan visar tre uppgifter och att School-uppgiften finns med.

![Skärmdump: E2E-test med mockat API, success](docs/screenshots/e2e-mocked-success.png)

### E2E (VG): Serverfel 500 (`mocked-api.cy.ts`)

Testet låter `cy.intercept` svara med statusCode 500 och ett felmeddelande. Det kontrollerar att appen visar "Could not load tasks: Server error" och att listan är tom. Testet bekräftar även fixen med `response.ok` (se buggen nedan), nu i en riktig webbläsare.

![Skärmdump: E2E-test med mockat API, serverfel 500](docs/screenshots/e2e-mocked-server-error.png)

### E2E (VG): Tomt svar (`mocked-api.cy.ts`)

Testet låter `cy.intercept` svara med en tom lista. Det kontrollerar att appen visar "No tasks found." och att listan är tom. Ett tomt svar är inget fel: API:et svarar med status 200, men det finns inga uppgifter.

![Skärmdump: E2E-test med mockat API, tomt svar](docs/screenshots/e2e-mocked-empty.png)

### E2E (VG): Långsamt svar (`mocked-api.cy.ts`)

Testet låter `cy.intercept` svara med fixturen efter 1 sekund. Det kontrollerar att "Loading tasks..." syns först, och efter `cy.wait('@getTasks')` att laddningstexten är borta och att listan visar tre uppgifter.

![Skärmdump: E2E-test med mockat API, långsamt svar](docs/screenshots/e2e-mocked-slow.png)

## Buggen: inget felmeddelande när servern svarade med fel

**Test som misslyckades:** Jag visste sedan innan att appen inte kontrollerade om servern svarade med ett fel. Därför skrev jag ett test i `TaskList.test.tsx` som låtsas att servern svarar med fel 500. Testet blev rött, eftersom inget felmeddelande visades.

![Rött test: inget felmeddelande vid fel 500](docs/screenshots/integration-tasklist-bug-red.png)

**Orsak:** Appen kontrollerade aldrig om svaret från API:et var OK. Användaren såg bara en tom lista och kunde tro att alla uppgifter var borta.

**Åtgärd:** Jag lade till en kontroll av `response.ok` i `useTasksHooks.ts`. Nu visas "Could not load tasks" om något går fel. Testet blev grönt, och alla 11 tester gick igenom.

![Grönt: alla 11 tester går igenom](docs/screenshots/integration-tasklist-bug-green.png)

## Reflektion om mockning och AI

Mockning passar bra när jag behöver testa något som jag inte kan styra själv. Jag kan inte bestämma när det ska bli ett serverfel, så med en mock kan jag kontrollera att fel 500 hanteras och att rätt meddelande visas för användaren. För att testa ett tomt svar på riktigt skulle jag behöva radera all min information i API:et och sedan lägga tillbaka den, med risk att jag missar något. Då är det mycket säkrare för min data att mocka ett svar med status 200 och en tom lista, och kontrollera att "No tasks found." visas.

Mockning passar inte när jag vill veta att appen fungerar med det riktiga API:et, eftersom en mock bara är min egen kopia av svaret: om API:et ändras blir testet ändå grönt. Därför går mina E2E-tester för att skapa, redigera och ta bort uppgifter (POST, PATCH och DELETE) mot det riktiga API:et, så att jag ser att uppgifterna sparas, ändras och försvinner som de ska.

Jag har använt AI som lärare, eftersom allt var helt nytt och jag inte hade erfarenhet av den här typen av tester sedan förut, så AI har fått stötta och guida mig under processen. Jag har behållit kontrollen genom att sätta regler i min prompt, ställa frågor innan vi planerat ett test, granska syntaxen och ställa massvis med följdfrågor och kontrollfrågor, för att hela tiden se till att jag har förstått allting innan vi går vidare. Jag har startat upp ett flertal olika chattar och utmanat AI, och sett till att testerna innehåller de moment som jag ville ha, ner på detaljnivå: vilka tasks, notes, kategorier och texter som ska användas. Jag diskuterade och lade även till `npm run lint` och `npm run format:check` i filen `.husky/pre-commit`, utöver `npm test`, för att undvika för många manuella steg.

## Skärmdump: alla enhets- och integrationstester gröna

![Grönt: 11 av 11 enhets- och integrationstester](docs/screenshots/vitest-all-green.png)

## VG: varför varje fall mockas

| Fall          | Varför mock i stället för riktiga API:et                                                                                                                                                                                                                                         |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Allt fungerar | Svaret blir alltid detsamma, oavsett vad som ligger i mitt riktiga API. Testet kan därför kontrollera exakt vilka uppgifter som visas, och mina riktiga uppgifter påverkas inte.                                                                                                 |
| Serverfel 500 | Ett riktigt serverfel går inte att framkalla när man vill. Med mocken svarar API:et med 500 varje gång, så testet kan bevisa att appen visar ett felmeddelande i stället för en tom lista.                                                                                       |
| Tomt svar     | Mitt riktiga API är aldrig tomt, och att tömma det skulle radera mina riktiga uppgifter. Med mocken kan testet visa att appen säger till när det inte finns några uppgifter, utan att något raderas.                                                                             |
| Långsamt svar | Mitt API svarar nästan alltid snabbt, så laddningstexten hinner inte synas på riktigt. Med mocken svarar API:et långsamt varje gång, så testet kan bevisa att användaren ser att något laddas. Fördröjningen ligger i mocken. Testet väntar bara på anropet, aldrig en fast tid. |

## VG: stabila tester

Hela VG-sviten kördes tre gånger i rad med `npx cypress run --spec cypress/e2e/mocked-api.cy.ts`. Alla tre körningarna gav 4 av 4 gröna. Testerna har inga fasta väntetider: de väntar på anropet med `cy.wait('@getTasks')`. Två av testerna delar samma testdata i `cypress/fixtures/tasks.json`.

![Stabilitet: körning 1](docs/screenshots/e2e-mocked-stable-run1.png)

![Stabilitet: körning 2](docs/screenshots/e2e-mocked-stable-run2.png)

![Stabilitet: körning 3](docs/screenshots/e2e-mocked-stable-run3.png)
