namespace Vexa.Domain.Entities;


public class ProductMediaEntity
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public int ProductVariantId { get; set; }
    public string? Data { get; set; } = string.Empty;
    public bool IsPrimary { get; set; }
    public int Order { get; set; }
    public MediaType Type { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
}
