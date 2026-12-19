namespace Vexa.Application.Interfaces;

public interface IProductService
{
    Task<ProductDetailResponse> AddAsync(CreateProductRequest request);
    Task<ProductDetailResponse> UpdateAsync(Guid id, UpdateProductRequest request);
    Task DeleteAsync(Guid id);
    Task<PaginationResponse<ProductItemResponse>> GetAsync(ProductPaginationRequest request);
    Task<ProductDetailResponse?> GetDetailAsync(Guid id);
    Task<bool> UpdateDetailAsync(Guid id, ProductDetailRequest request);
}
