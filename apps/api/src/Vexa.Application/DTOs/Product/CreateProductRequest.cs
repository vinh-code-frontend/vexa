namespace Vexa.Application.DTOs;

public class CreateProductRequest
{
    public required string Name { get; set; }
    public Guid BrandId { get; set; }
    public Guid CategoryId { get; set; }
    public string? Description { get; set; }
    public string? Code { get; set; }
    public string? Slug { get; set; }
}
