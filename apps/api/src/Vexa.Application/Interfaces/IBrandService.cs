namespace Vexa.Application.Interfaces;

public interface IBrandService
{
    Task<BrandDetailResponse> AddAsync(CreateBrandRequest request);
    Task<BrandDetailResponse> UpdateAsync(Guid id, UpdateBrandRequest request);
    Task DeleteAsync(Guid id);
    Task<PaginationResponse<BrandResponse>> GetAsync(BrandPaginationRequest request);
    Task<BrandDetailResponse?> GetDetailAsync(Guid id);
    Task<int> UpdateStatusAsync(BrandUpdateStatusRequest request);
}
