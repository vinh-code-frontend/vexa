namespace Vexa.Domain.Entities;

public interface ISoftDeleteEntity
{
    DateTime? DeletedAt { get; set; }
    Guid? DeletedBy { get; set; }
}
