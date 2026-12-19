namespace Vexa.Application.Interfaces;

public interface ICategoryService
{
    Task<CategoryDetailResponse> AddAsync(CreateCategoryRequest request);
    Task<CategoryDetailResponse> UpdateAsync(Guid id, UpdateCategoryRequest request);
    Task DeleteAsync(Guid id);
    Task<ListResponse<CategoryResponse>> GetAsync(CategoryListRequest request);
    Task<CategoryDetailResponse?> GetDetailAsync(Guid id);
}
