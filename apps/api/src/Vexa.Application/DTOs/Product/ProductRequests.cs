namespace Vexa.Application.DTOs;


public class UpdateProductRequest
{
    public int Id { get; set; }
    public int BrandId { get; set; }
    public int CategoryId { get; set; }
    public string? Description { get; set; }
    public string? Code { get; set; }
}

public class ProductPaginationRequest : PaginationRequest
{
    public int? BrandId { get; set; }
    public int? CategoryId { get; set; }
}
