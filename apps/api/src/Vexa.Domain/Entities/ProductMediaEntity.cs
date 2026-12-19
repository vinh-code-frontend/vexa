namespace Vexa.Domain.Entities;


public class ProductMediaEntity : IBaseEntity, ITimestampEntity
{
    public Guid Id { get; set; }
    public Guid ProductId { get; set; }
    public Guid ProductVariantId { get; set; }
    public string? Data { get; set; } = string.Empty;
    public bool IsPrimary { get; set; }
    public int Order { get; set; }
    public MediaType Type { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }

}
