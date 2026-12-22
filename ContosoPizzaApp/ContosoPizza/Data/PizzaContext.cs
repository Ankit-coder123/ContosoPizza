using ContosoPizza.Models;
using Microsoft.EntityFrameworkCore;

namespace ContosoPizza.Data;

public class PizzaContext : DbContext
{
    public PizzaContext(DbContextOptions<PizzaContext> options)
        : base(options)
    {
    }

    public DbSet<Pizza> Pizzas { get; set; } = default!;

    // The two starting pizzas are inserted when the database is first created
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Pizza>().HasData(
            new Pizza { Id = 1, Name = "Classic Italian", Price = 349.00m, IsGlutenFree = false },
            new Pizza { Id = 2, Name = "Veggie", Price = 299.00m, IsGlutenFree = true });
    }
}
