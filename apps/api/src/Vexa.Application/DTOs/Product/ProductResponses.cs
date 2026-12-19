namespace Vexa.Application.DTOs;

public class ProductItemResponse
{
    public Guid Id { get; set; }
    public Guid BrandId { get; set; }
    public Guid CategoryId { get; set; }
    public required string Name { get; set; }
    public required string Slug { get; set; }
    public required string Code { get; set; }
    public string? Description { get; set; }
}

public class ProductDetailResponse : ProductItemResponse
{
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
}
