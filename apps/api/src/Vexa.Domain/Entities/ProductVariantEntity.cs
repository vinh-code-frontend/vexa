namespace Vexa.Domain.Entities;

public class ProductVariantEntity : IBaseEntity, ITimestampEntity
{
    public Guid Id { get; set; }
    public Guid ProductId { get; set; }
    public ProductStatus Status { get; set; }
    public required string Sku { get; set; }
    public required int SellingPrice { get; set; }
    public required int CostPrice { get; set; }
    public string? Cpu { get; set; }
    public string? Gpu { get; set; }
    public string? CpuSpeed { get; set; }
    public string? Rom { get; set; }
    public string? ActualRom { get; set; }
    public string? Ram { get; set; }
    public string? Battery { get; set; }
    public Guid? ScreenSizeId { get; set; }
    public Guid? ScreenResolutionId { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
    public ICollection<ProductMediaEntity> ProductMediaEntities { get; set; } = [];
}
