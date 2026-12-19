using Microsoft.AspNetCore.Http.Metadata;

namespace Vexa.Api.Controllers;

[Route("api/admin/brands")]
[Tags("Brand")]
public class AdminBrandController(IBrandService brandService) : AdminApiControllerBase
{
    [HttpGet]
    [EndpointSummary("Admin - Get brands")]
    [EndpointDescription("Query: Page, PageSize, Search, SortBy, SortDirection, IsActive.")]
    public async Task<ActionResult<PaginationResponse<BrandResponse>>> GetAsync([FromQuery] BrandPaginationRequest request)
    {
        PaginationResponse<BrandResponse> result = await brandService.GetAsync(request);
        return Ok(result);
    }

    [HttpGet("{id:guid}")]
    [EndpointSummary("Admin - Get brand details")]
    [EndpointDescription("Route: id (brand ID).")]
    public async Task<ActionResult<BrandDetailResponse?>> GetDetailAsync([FromRoute] Guid id)
    {
        BrandDetailResponse? result = await brandService.GetDetailAsync(id);
        return Ok(result);
    }

    [HttpPost]
    [EndpointSummary("Admin - Create a brand")]
    [EndpointDescription("Body: Name (required), Description, IsActive, DisplayOrder, LogoUrl.")]
    public async Task<ActionResult<BrandDetailResponse>> AddAsync([FromBody] CreateBrandRequest request)
    {
        BrandDetailResponse result = await brandService.AddAsync(request);
        return Ok(result);
    }

    [HttpPut("{id:guid}")]
    [EndpointSummary("Admin - Update a brand")]
    [EndpointDescription("Route: id (brand ID). Body: Name (required), Description, IsActive, DisplayOrder, LogoUrl.")]
    public async Task<ActionResult<BrandDetailResponse>> UpdateAsync([FromRoute] Guid id, [FromBody] UpdateBrandRequest request)
    {
        BrandDetailResponse result = await brandService.UpdateAsync(id, request);
        return Ok(result);
    }

    [HttpDelete("{id:guid}")]
    [EndpointSummary("Admin - Delete a brand")]
    [EndpointDescription("Route: id (brand ID). No request body.")]
    public async Task<ActionResult> DeleteAsync([FromRoute] Guid id)
    {
        await brandService.DeleteAsync(id);
        return NoContent();
    }

    [HttpPost("status")]
    [EndpointSummary("Admin - Update brand status in bulk")]
    [EndpointDescription("Body: IsActive and Ids (array of brand IDs).")]
    public async Task<ActionResult<BrandUpdateStatusResponse>> UpdateStatus([FromBody] BrandUpdateStatusRequest request)
    {
        return new BrandUpdateStatusResponse
        {
            IsActive = request.IsActive,
            UpdatedCount = await brandService.UpdateStatusAsync(request)
        };
    }
}

