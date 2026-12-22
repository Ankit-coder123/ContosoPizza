using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ContosoPizza.Models;

public class Pizza
{
    public int Id { get; set; }          // primary key (identity column in the database)

    [Required]
    [StringLength(100)]
    public string? Name { get; set; }

    // Price in rupees, stored as decimal(18,2) in SQL Server
    [Range(0.01, 100000, ErrorMessage = "Price must be greater than 0.")]
    [Column(TypeName = "decimal(18, 2)")]
    public decimal Price { get; set; }

    public bool IsGlutenFree { get; set; }
}
