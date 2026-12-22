# Contoso Pizza: ASP.NET Core Web API + Angular

C# backend (Web API, Entity Framework Core, SQL Server LocalDB) and an Angular front end.
The built Angular app is already in `ContosoPizza/wwwroot`, so ONE run starts both.

## Run (no Node.js needed)
1. Extract the zip to a short path, e.g. `C:\Projects\ContosoPizzaApp` (not Downloads / OneDrive).
2. Open `ContosoPizzaApp.sln` in Visual Studio. Choose the `http` profile and press F5 (or Ctrl+F5).
   Command line alternative: double-click `run.bat`.
3. The browser opens http://localhost:5192 with the Angular app.
   The database `ContosoPizzaV2` (table `Pizzas` with a `Price` column) is created automatically in `(localdb)\mssqllocaldb`.

## What you can do in the browser
- See the menu with prices (read from the database), add, edit and delete pizzas. Price is required and must be above 0.
- Paste a JSON array and save it into the database in one request ("Import JSON").

## Project layout
    ContosoPizza/            C# backend
      Controllers/PizzaController.cs   REST API  (/api/pizza ...)
      Data/PizzaContext.cs             EF Core DbContext (+ 2 seeded pizzas)
      Models/Pizza.cs                  entity
      Program.cs                       DI, database creation, serves wwwroot
      wwwroot/                         built Angular app
    ClientApp/               Angular source (TypeScript)
      src/app/pizza.service.ts         HttpClient calls to /api/pizza
      src/app/pizza-form.component.ts  add / edit form  (input + outputs)
      src/app/pizza-list.component.ts  table of pizzas  (input + outputs)
      src/app/app.ts / app.html        page that ties them together

## API
| Verb   | URL              | Result |
|--------|------------------|--------|
| GET    | /api/pizza       | 200 list |
| GET    | /api/pizza/{id}  | 200 or 404 |
| POST   | /api/pizza       | 201 Created |
| POST   | /api/pizza/bulk  | 201, JSON array |
| PUT    | /api/pizza/{id}  | 204, 400 id mismatch, 404 |
| DELETE | /api/pizza/{id}  | 204 or 404 |

## See the data in the database
Visual Studio > View > SQL Server Object Explorer > (localdb)\MSSQLLocalDB > Databases > ContosoPizzaV2 > Tables > dbo.Pizzas > View Data.

## Change the Angular code (optional, needs Node.js 20+)
- Live development: terminal 1 `cd ContosoPizza && dotnet run --launch-profile http`,
  terminal 2 `cd ClientApp && npm install && npx ng serve` then open http://localhost:4200 (calls are proxied to the API).
- Rebuild into the backend: run `build-client.bat`, then restart the C# app.

## Troubleshooting
- "Could not find ...exe" only means the build failed. Read the first red line in View > Error List.
- NuGet errors (NU...): check internet / nuget.org source, or try another network.
- SDK errors (NETSDK1045): this project targets .NET 10 (as your movie app did). If you only have .NET 8,
  change `net10.0` to `net8.0` and `Version="10.*"` to `Version="8.*"` in `ContosoPizza/ContosoPizza.csproj`.
- Start the app with the `http` profile / `run.bat`, not by double-clicking the .exe in `bin`.

## Price feature (added after mentor feedback)
- `Models/Pizza.cs`: new `Price` property (decimal, `[Range]` validation, stored as decimal(18,2)).
- `Data/PizzaContext.cs`: the two seeded pizzas now have prices.
- `Controllers/PizzaController.cs`: PUT now also saves `Price`.
- Angular: `pizza.model.ts`, `pizza-form.component.ts` (price box), `pizza-list.component.ts` (Price column, shown with the currency pipe in rupees).
- The app now uses a NEW database name (`ContosoPizzaV2`) because `EnsureCreated()` cannot add a column to a table that already exists.
  To keep the old database instead, run `AddPriceColumn_OldDatabase.sql` and set `Database=ContosoPizza` in `appsettings.json`.
  (Real projects use EF Core migrations to change an existing database.)
