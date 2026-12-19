namespace Vexa.Application.Interfaces;

public interface ICategoryRepository
{
    Task<CategoryEntity?> GetByIdAsync(Guid id, bool includeDeleted = false);
    Task<List<CategoryEntity>> GetListAsync(
        int take,
        int skip,
        string? search,
        string? sortBy,
        SortDirection? sortDirection,
        Guid? parentId = null
    );
    Task AddAsync(CategoryEntity category);
    Task UpdateAsync(CategoryEntity category);
    Task SoftDeleteAsync(CategoryEntity category, Guid? deletedBy);
    Task<bool> ExistsAsync(string name, string slug, Guid? excludedId = null);
}
