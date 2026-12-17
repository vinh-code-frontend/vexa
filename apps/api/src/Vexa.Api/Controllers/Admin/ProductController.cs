namespace Vexa.Api.Controllers;

[Route("api/admin/products")]
[Tags("Product")]
public class AdminProductController(IProductService productService) : AdminApiControllerBase
{
    [HttpGet]
    public async Task<ActionResult<PaginationResponse<ProductItemResponse>>> GetAsync([FromQuery] ProductPaginationRequest request)
    {
        PaginationResponse<ProductItemResponse> result = await productService.GetAsync(request);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ProductDetailResponse?>> GetDetailAsync([FromRoute] int id)
    {
        ProductDetailResponse? result = await productService.GetDetailAsync(id);
        return Ok(result);
    }

    [HttpPost]
    public async Task<ActionResult<ProductDetailResponse>> AddAsync([FromBody] CreateProductRequest request)
    {
        ProductDetailResponse result = await productService.AddAsync(request);
        return Ok(result);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<ProductDetailResponse>> UpdateAsync([FromRoute] int id, [FromBody] UpdateProductRequest request)
    {
        ProductDetailResponse result = await productService.UpdateAsync(id, request);
        return Ok(result);
    }

    [HttpPost("{id:int}/detail")]
    public async Task<ActionResult> UpdateDetailAsync([FromRoute] int id, ProductDetailRequest request)
    {
        bool isUpdate = await productService.UpdateDetailAsync(id, request);
        return isUpdate ? NoContent() : Created();
    }

    [HttpPost("{id:int}/variants")]
    public async Task AddVariantAsync([FromRoute] int id)
    {

    }

    [HttpPost("{productId:int}/variants/{variantId:int}")]
    public async Task UpdateVariantAsync([FromRoute] int productId, [FromRoute] int variantId)
    {

    }

    [HttpDelete("{id:int}")]
    public async Task<ActionResult> DeleteAsync([FromRoute] int id)
    {
        await productService.DeleteAsync(id);
        return NoContent();
    }
}
