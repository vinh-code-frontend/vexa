using Microsoft.AspNetCore.Http.Metadata;

namespace Vexa.Api.Controllers;

[Route("api/admin/categories")]
[Tags("Category")]
public class AdminCategoryController(ICategoryService categoryService) : AdminApiControllerBase
{
    [HttpGet]
    [EndpointSummary("Admin - Get categories")]
    [EndpointDescription("Query: Page, PageSize, Search, SortBy, SortDirection, ParentId.")]
    public async Task<ActionResult<ListResponse<CategoryResponse>>> GetAsync([FromQuery] CategoryListRequest request)
    {
        ListResponse<CategoryResponse> result = await categoryService.GetAsync(request);
        return Ok(result);
    }

    [HttpGet("{id:guid}")]
    [EndpointSummary("Admin - Get category details")]
    [EndpointDescription("Route: id (category ID).")]
    public async Task<ActionResult<CategoryDetailResponse?>> GetDetailAsync([FromRoute] Guid id)
    {
        CategoryDetailResponse? result = await categoryService.GetDetailAsync(id);
        return Ok(result);
    }

    [HttpPost]
    [EndpointSummary("Admin - Create a category")]
    [EndpointDescription("Body: Name (required), Slug, Description, IsActive, DisplayOrder, LogoUrl, ParentId.")]
    public async Task<ActionResult<CategoryDetailResponse>> AddAsync([FromBody] CreateCategoryRequest request)
    {
        CategoryDetailResponse result = await categoryService.AddAsync(request);
        return Ok(result);
    }

    [HttpPut("{id:guid}")]
    [EndpointSummary("Admin - Update a category")]
    [EndpointDescription("Route: id (category ID). Body: Name (required), Description, IsActive, DisplayOrder, LogoUrl, ParentId.")]
    public async Task<ActionResult<CategoryDetailResponse>> UpdateAsync([FromRoute] Guid id, [FromBody] UpdateCategoryRequest request)
    {
        CategoryDetailResponse result = await categoryService.UpdateAsync(id, request);
        return Ok(result);
    }

    [HttpDelete("{id:guid}")]
    [EndpointSummary("Admin - Delete a category")]
    [EndpointDescription("Route: id (category ID). No request body.")]
    public async Task<ActionResult> DeleteAsync([FromRoute] Guid id)
    {
        await categoryService.DeleteAsync(id);
        return NoContent();
    }
}
