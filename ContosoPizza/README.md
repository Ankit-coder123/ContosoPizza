# ContosoPizza Web API (ASP.NET Core controllers)

Finished version of the Microsoft Learn module "Create a web API with ASP.NET Core controllers".

## Run
- Visual Studio: open `ContosoPizza.csproj`, choose the `http` profile, press F5 (opens /pizza in the browser).
- Command line: `dotnet run --launch-profile http`, then open http://localhost:5192/pizza

## Endpoints
| Verb   | URL          | Result                               |
|--------|--------------|--------------------------------------|
| GET    | /pizza       | 200 list of all pizzas               |
| GET    | /pizza/{id}  | 200 one pizza, or 404                |
| POST   | /pizza       | 201 Created (Location header)        |
| PUT    | /pizza/{id}  | 204 No Content, 400 id mismatch, 404 |
| DELETE | /pizza/{id}  | 204 No Content, or 404               |

Test with `ContosoPizza.http` (Visual Studio: click "Send request") or curl/Postman.
