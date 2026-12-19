namespace Vexa.Domain.Entities;

public class ProductEntity : IBaseEntity, ITimestampEntity, ISoftDeleteEntity
{
    public Guid Id { get; set; }
    public Guid BrandId { get; set; }
    public Guid CategoryId { get; set; }
    public required string Name { get; set; }
    public required string Slug { get; set; }
    public required string Code { get; set; }
    public ProductProcess Process { get; set; }
    public ProductStatus Status { get; set; }
    public string? Description { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
    public DateTime? DeletedAt { get; set; }
    public Guid? DeletedBy { get; set; }
    public ProductDetailEntity? ProductDetailEntity { get; set; }
    public ICollection<ProductVariantEntity> ProductVariantEntities { get; set; } = [];
}
