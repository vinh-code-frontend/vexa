namespace Vexa.Application.Services;

public class BrandService(
    IBrandRepository brandRepository,
    IMapper mapper,
    ICurrentUserService currentUserService) : IBrandService
{
    public async Task<BrandDetailResponse> AddAsync(CreateBrandRequest request)
    {
        BrandEntity brand = mapper.Map<BrandEntity>(request);
        brand.Name = request.Name.Trim();
        brand.Slug = SlugHelper.GenerateSlug(brand.Name);

        if (await brandRepository.ExistsAsync(brand.Name, brand.Slug))
        {
            throw new ConflictException("Brand name or slug already exists!");
        }

        await brandRepository.AddAsync(brand);
        return mapper.Map<BrandDetailResponse>(brand);
    }

    public async Task<BrandDetailResponse> UpdateAsync(Guid id, UpdateBrandRequest request)
    {
        BrandEntity? brand = await brandRepository.GetByIdAsync(id);
        if (brand is null)
        {
            throw new NotFoundException("Brand not found!");
        }

        mapper.Map(request, brand);
        brand.Name = request.Name.Trim();
        // brand.Slug = SlugHelper.GenerateSlug(brand.Name);

        if (await brandRepository.ExistsAsync(brand.Name, brand.Slug, brand.Id))
        {
            throw new ConflictException("Brand name or slug already exists!");
        }

        await brandRepository.UpdateAsync(brand);

        return mapper.Map<BrandDetailResponse>(brand);
    }

    public async Task DeleteAsync(Guid id)
    {
        BrandEntity? brand = await brandRepository.GetByIdIncludingDeletedAsync(id);
        if (brand is null)
        {
            throw new NotFoundException("Brand not found!");
        }
        if (brand.DeletedAt != null)
        {
            throw new ConflictException("Brand has already been deleted!");
        }
        await brandRepository.SoftDeleteAsync(brand, currentUserService.UserId);
    }

    public async Task<BrandDetailResponse?> GetDetailAsync(Guid id)
    {
        BrandEntity? brand = await brandRepository.GetByIdAsync(id);

        return brand is null ? null : mapper.Map<BrandDetailResponse>(brand);
    }

    public async Task<PaginationResponse<BrandResponse>> GetAsync(BrandPaginationRequest request)
    {
        int page = request.Page > 0 ? request.Page : 1;
        int pageSize = request.PageSize > 0 ? request.PageSize : 10;
        (List<BrandEntity> brandItems, int totalCount) = await brandRepository.GetBrandListAsync(
            page,
            pageSize,
            request.Search,
            request.SortBy,
            request.SortDirection,
            request.IsActive);
        List<BrandResponse> items = mapper.Map<List<BrandResponse>>(brandItems);

        return new PaginationResponse<BrandResponse>
        {
            Items = items,
            Page = page,
            PageSize = pageSize,
            TotalCount = totalCount
        };
    }

    public async Task<int> UpdateStatusAsync(BrandUpdateStatusRequest request)
    {
        List<Guid> ids = request.Ids.Distinct().ToList();
        List<BrandEntity> brands = await brandRepository.GetByListIdsAsync(ids);
        if (brands.Count != ids.Count)
        {
            throw new NotFoundException("One or more brands were not found or deleted");
        }
        return await brandRepository.UpdateStatusAsync(brands, request.IsActive);
    }
}
