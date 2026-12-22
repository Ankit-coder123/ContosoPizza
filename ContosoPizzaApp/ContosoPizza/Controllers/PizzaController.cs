using ContosoPizza.Data;
using ContosoPizza.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ContosoPizza.Controllers;

[ApiController]
[Route("api/[controller]")]            // -> /api/pizza
public class PizzaController : ControllerBase
{
    private readonly PizzaContext _context;

    // The database context is injected by ASP.NET Core
    public PizzaController(PizzaContext context)
    {
        _context = context;
    }

    // GET /api/pizza
    [HttpGet]
    public async Task<ActionResult<List<Pizza>>> GetAll()
    {
        return await _context.Pizzas.AsNoTracking().OrderBy(p => p.Id).ToListAsync();
    }

    // GET /api/pizza/1
    [HttpGet("{id}")]
    public async Task<ActionResult<Pizza>> Get(int id)
    {
        var pizza = await _context.Pizzas.FindAsync(id);

        if (pizza == null)
            return NotFound();

        return pizza;
    }

    // POST /api/pizza   (one pizza as a JSON object)
    [HttpPost]
    public async Task<IActionResult> Create(Pizza pizza)
    {
        pizza.Id = 0;   // the database generates the Id
        _context.Pizzas.Add(pizza);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(Get), new { id = pizza.Id }, pizza);
    }

    // POST /api/pizza/bulk   (a JSON array of pizzas)
    [HttpPost("bulk")]
    public async Task<IActionResult> CreateMany(List<Pizza> pizzas)
    {
        if (pizzas.Count == 0)
            return BadRequest("Send a JSON array with at least one pizza.");

        foreach (var pizza in pizzas)
            pizza.Id = 0;

        _context.Pizzas.AddRange(pizzas);
        await _context.SaveChangesAsync();

        return Created("/api/pizza", pizzas);
    }

    // PUT /api/pizza/3
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, Pizza pizza)
    {
        if (id != pizza.Id)
            return BadRequest();

        var existingPizza = await _context.Pizzas.FindAsync(id);
        if (existingPizza is null)
            return NotFound();

        existingPizza.Name = pizza.Name;
        existingPizza.Price = pizza.Price;
        existingPizza.IsGlutenFree = pizza.IsGlutenFree;
        await _context.SaveChangesAsync();

        return NoContent();
    }

    // DELETE /api/pizza/3
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var pizza = await _context.Pizzas.FindAsync(id);

        if (pizza is null)
            return NotFound();

        _context.Pizzas.Remove(pizza);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
