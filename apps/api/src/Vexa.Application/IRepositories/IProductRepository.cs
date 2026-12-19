namespace Vexa.Application.Interfaces;

public interface IProductRepository
{
    Task<ProductEntity?> GetByIdAsync(Guid id, bool tracking = true, bool includeDeleted = false);
    Task<bool> ExistsAsync(string name, string slug, Guid? excludedId = null);
    Task<bool> ReferencesExistAsync(Guid brandId, Guid categoryId);
    Task<(List<ProductEntity> Items, int TotalCount)> GetProductListAsync(
        int page,
        int pageSize,
        string? search,
        string? sortBy,
        SortDirection? sortDirection,
        Guid? brandId,
        Guid? categoryId);
    Task AddAsync(ProductEntity product);
    Task UpdateAsync(ProductEntity product);
    Task SoftDeleteAsync(ProductEntity product, Guid? deletedBy);
}
