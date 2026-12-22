using ContosoPizza.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// Register the database context (SQL Server LocalDB)
builder.Services.AddDbContext<PizzaContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("PizzaContext") ??
        throw new InvalidOperationException("Connection string 'PizzaContext' not found.")));

var app = builder.Build();

// Create the database and the Pizzas table automatically on first run
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<PizzaContext>();
    db.Database.EnsureCreated();
}

// Serve the Angular app (built files in wwwroot) from the same address as the API
app.UseDefaultFiles();
app.UseStaticFiles();

app.UseAuthorization();

app.MapControllers();                    // the API lives under /api/...

app.MapFallbackToFile("index.html");     // anything else opens the Angular app

app.Run();
