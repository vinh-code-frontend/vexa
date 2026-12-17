namespace Vexa.Application.DTOs;

public class ProductItemResponse
{
    public int Id { get; set; }
    public int BrandId { get; set; }
    public int CategoryId { get; set; }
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
