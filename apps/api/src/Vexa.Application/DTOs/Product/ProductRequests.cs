namespace Vexa.Application.DTOs;


public class UpdateProductRequest
{
    public Guid Id { get; set; }
    public Guid BrandId { get; set; }
    public Guid CategoryId { get; set; }
    public string? Description { get; set; }
    public string? Code { get; set; }
}

public class ProductPaginationRequest : PaginationRequest
{
    public Guid? BrandId { get; set; }
    public Guid? CategoryId { get; set; }
}
