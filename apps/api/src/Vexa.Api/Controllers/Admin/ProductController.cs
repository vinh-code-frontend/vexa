namespace Vexa.Api.Controllers;

[Route("api/admin/products")]
[Tags("Product")]
public class AdminProductController(IProductService productService) : AdminApiControllerBase
{
    [HttpGet]
    [EndpointSummary("Admin - Get products")]
    [EndpointDescription("Query: Page, PageSize, Search, SortBy, SortDirection, BrandId, CategoryId.")]
    public async Task<ActionResult<PaginationResponse<ProductItemResponse>>> GetAsync([FromQuery] ProductPaginationRequest request)
    {
        PaginationResponse<ProductItemResponse> result = await productService.GetAsync(request);
        return Ok(result);
    }

    [HttpGet("{id:guid}")]
    [EndpointSummary("Admin - Get product details")]
    [EndpointDescription("Route: id (product ID).")]
    public async Task<ActionResult<ProductDetailResponse?>> GetDetailAsync([FromRoute] Guid id)
    {
        ProductDetailResponse? result = await productService.GetDetailAsync(id);
        return Ok(result);
    }

    [HttpPost]
    [EndpointSummary("Admin - Create a product")]
    [EndpointDescription("Body: Name, BrandId, CategoryId, Description, Code, Slug.")]
    public async Task<ActionResult<ProductDetailResponse>> AddAsync([FromBody] CreateProductRequest request)
    {
        ProductDetailResponse result = await productService.AddAsync(request);
        return Ok(result);
    }

    [HttpPut("{id:guid}")]
    [EndpointSummary("Admin - Update a product")]
    [EndpointDescription("Route: id (product ID). Body: Id, BrandId, CategoryId, Description, Code.")]
    public async Task<ActionResult<ProductDetailResponse>> UpdateAsync([FromRoute] Guid id, [FromBody] UpdateProductRequest request)
    {
        ProductDetailResponse result = await productService.UpdateAsync(id, request);
        return Ok(result);
    }

    [HttpPost("{id:guid}/detail")]
    [EndpointSummary("Admin - Update product details")]
    [EndpointDescription("Route: id (product ID). Body: AddressCount, OS, ReleaseDate, Weight, WeightUnit, Dimensions.")]
    public async Task<ActionResult> UpdateDetailAsync([FromRoute] Guid id, ProductDetailRequest request)
    {
        bool isUpdate = await productService.UpdateDetailAsync(id, request);
        return isUpdate ? NoContent() : Created();
    }

    [HttpPost("{id:guid}/variants")]
    [EndpointSummary("Admin - Add a product variant")]
    [EndpointDescription("Route: id (product ID). No request body.")]
    public async Task AddVariantAsync([FromRoute] Guid id)
    {

    }

    [HttpPost("{productId:guid}/variants/{variantId:guid}")]
    [EndpointSummary("Admin - Update a product variant")]
    [EndpointDescription("Route: productId (product ID), variantId (variant ID). No request body.")]
    public async Task UpdateVariantAsync([FromRoute] Guid productId, [FromRoute] Guid variantId)
    {

    }

    [HttpDelete("{id:guid}")]
    [EndpointSummary("Admin - Delete a product")]
    [EndpointDescription("Route: id (product ID). No request body.")]
    public async Task<ActionResult> DeleteAsync([FromRoute] Guid id)
    {
        await productService.DeleteAsync(id);
        return NoContent();
    }
}
